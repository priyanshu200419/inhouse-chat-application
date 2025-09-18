export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const receiverId = req.params.id;
    const senderId = req.user._id;
    let chats = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });
    if (!chats) {
      chats = await Conversation.create({
        participants: [senderId, receiverId],
        messages: [],
      });
    }
    const newMessage = new message({
      senderId,
      receiverId,
      message,
      conversationId: chats._id,
    });
    if (newMessage) {
      await newMessage.save();
      chats.messages.push(newMessage._id);
      await chats.save();
      res
        .status(200)
        .send({
          success: true,
          message: "Message sent successfully",
          data: newMessage,
        });
    } else {
      res
        .status(500)
        .send({ success: false, message: "Failed to send message" });
    }
    //socket.io function related content is to be put here
    res.statur(201).send({ newMessage });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error,
    });
    console.log(error);
  }
};

export const getMessage = async (req, res) => {
  try {
    const { id: receiverId } = req.params;
    const senderId = req.user._id;
    const chats = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    }).populate("messages");
    if (!chats) return res.status(200).send([]);
    const message = chats.messages;
    res.status(200).send(message);
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error,
    });
    console.log(error);
  }
};
