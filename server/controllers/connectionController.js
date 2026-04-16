const Connection = require('../models/Connection');
const User = require('../models/User');

exports.sendConnectionRequest = async (req, res) => {
  try {
    const { recipientId, message } = req.body;

    if (req.userId === recipientId) {
      return res.status(400).json({
        success: false,
        message: 'You cannot send a connection request to yourself',
      });
    }

    const existingConnection = await Connection.findOne({
      $or: [
        { user1: req.userId, user2: recipientId },
        { user1: recipientId, user2: req.userId },
      ],
    });

    if (existingConnection) {
      return res.status(400).json({
        success: false,
        message: 'Connection already exists or request pending',
      });
    }

    const connection = new Connection({
      user1: req.userId,
      user2: recipientId,
      initiatedBy: req.userId,
      message: message || '',
      status: 'pending',
    });

    await connection.save();

    const user = await User.findById(recipientId);
    if (user && !user.connectionRequests.includes(req.userId)) {
      user.connectionRequests.push(req.userId);
      await user.save();
    }

    res.status(201).json({
      success: true,
      message: 'Connection request sent successfully',
      connection,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending connection request',
      error: error.message,
    });
  }
};

exports.acceptConnectionRequest = async (req, res) => {
  try {
    const { requesterId } = req.body;

    const connection = await Connection.findOne({
      user1: requesterId,
      user2: req.userId,
      status: 'pending',
    });

    if (!connection) {
      return res.status(404).json({
        success: false,
        message: 'Connection request not found',
      });
    }

    connection.status = 'connected';
    await connection.save();

    const user1 = await User.findById(requesterId);
    const user2 = await User.findById(req.userId);

    if (!user1.connections.includes(req.userId)) {
      user1.connections.push(req.userId);
      await user1.save();
    }

    if (!user2.connections.includes(requesterId)) {
      user2.connections.push(requesterId);
      await user2.save();
    }

    user2.connectionRequests = user2.connectionRequests.filter(
      (id) => id.toString() !== requesterId
    );
    await user2.save();

    res.status(200).json({
      success: true,
      message: 'Connection accepted successfully',
      connection,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error accepting connection request',
      error: error.message,
    });
  }
};

exports.rejectConnectionRequest = async (req, res) => {
  try {
    const { requesterId } = req.body;

    const connection = await Connection.findOne({
      user1: requesterId,
      user2: req.userId,
      status: 'pending',
    });

    if (!connection) {
      return res.status(404).json({
        success: false,
        message: 'Connection request not found',
      });
    }

    await Connection.deleteOne({ _id: connection._id });

    const user = await User.findById(req.userId);
    user.connectionRequests = user.connectionRequests.filter(
      (id) => id.toString() !== requesterId
    );
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Connection request rejected',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error rejecting connection request',
      error: error.message,
    });
  }
};

exports.removeConnection = async (req, res) => {
  try {
    const { connectionId } = req.params;

    const connection = await Connection.findOne({
      $or: [
        { user1: req.userId, user2: connectionId },
        { user1: connectionId, user2: req.userId },
      ],
      status: 'connected',
    });

    if (!connection) {
      return res.status(404).json({
        success: false,
        message: 'Connection not found',
      });
    }

    await Connection.deleteOne({ _id: connection._id });

    const user1 = await User.findById(req.userId);
    const user2 = await User.findById(connectionId);

    user1.connections = user1.connections.filter(
      (id) => id.toString() !== connectionId
    );
    user2.connections = user2.connections.filter(
      (id) => id.toString() !== req.userId
    );

    await user1.save();
    await user2.save();

    res.status(200).json({
      success: true,
      message: 'Connection removed successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error removing connection',
      error: error.message,
    });
  }
};

exports.getConnections = async (req, res) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const connections = await Connection.find({
      $or: [{ user1: userId }, { user2: userId }],
      status: 'connected',
    })
      .populate('user1', 'firstName lastName profilePicture')
      .populate('user2', 'firstName lastName profilePicture')
      .limit(limit * 1)
      .skip(skip);

    const total = await Connection.countDocuments({
      $or: [{ user1: userId }, { user2: userId }],
      status: 'connected',
    });

    res.status(200).json({
      success: true,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
      connections,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching connections',
      error: error.message,
    });
  }
};

exports.getConnectionRequests = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate(
      'connectionRequests',
      'firstName lastName profilePicture email'
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      requests: user.connectionRequests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching connection requests',
      error: error.message,
    });
  }
};
