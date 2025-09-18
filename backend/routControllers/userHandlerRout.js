export const getUserBySearch = async (req, res) => {
  try {
    const search = req.query.search || "";
    const currentUserId = req.user._id;
    const user = await user
      .find({
        $and: [
          {
            $or: [
              { userName: { $regex: ".*" + search + ".*", $options: "i" } },
              { fullName: { $regex: ".*" + search + ".*", $options: "i" } },
            ],
          },
          {
            _id: { $ne: currentUserId },
          },
        ],
      })
      .select("-password")
      .select("email");
    res.status(200).send(user);
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error,
    });
    console.log(error);
  }
};

export const getCurrentChatters = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const currentChatters = await Conversation.find({
      participants: currentUserId,
    }).sort({
      updatedAt: -1,
    });
    if (!currentChatters || currentChatters.length === 0) {
      return res.status(200).send([]);
    }
    const partcipants = currentChatters.reduce((ids, conversaton) => {
      const otherParticipant = conversaton.participants.find(
        (participantId) => participantId.toString() !== currentUserId.toString()
      );
      if (otherParticipant) {
        ids.push(otherParticipant);
      }
      return ids;
    });
    const otherParticipantsIDS = participantsIDS.filter(
      (id) => id.toString() !== currentUserId.toString()
    );
    const user = await User.find({ _id: { $in: otherParticipantsIDS } })
      .select("-password")
      .select("email");
    const users = otherParticipantsIDS.map((id) =>
      user.find((user) => user._id.toString() === id.toString())
    );
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error,
    });
    console.log(error);
  }
};
