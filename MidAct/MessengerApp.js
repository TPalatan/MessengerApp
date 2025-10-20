import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// 👇 Local avatar imports
import meAvatar from "../assets/me.jpg";
import otherAvatar from "../assets/others.jpg";

export default function MessengerApp() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Hey there! 👋", sender: "other" },
    { id: "2", text: "Hi! How are you?", sender: "me" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim() === "") return;
    setMessages([
      ...messages,
      { id: Date.now().toString(), text: newMessage, sender: "me" },
    ]);
    setNewMessage("");
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageRow,
        item.sender === "me" ? styles.rowRight : styles.rowLeft,
      ]}
    >
      {item.sender === "other" && (
        <Image source={otherAvatar} style={styles.avatar} />
      )}

      <View
        style={[
          styles.messageBubble,
          item.sender === "me" ? styles.myMessage : styles.otherMessage,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            item.sender === "me"
              ? styles.myMessageText
              : styles.otherMessageText,
          ]}
        >
          {item.text}
        </Text>
      </View>

      {item.sender === "me" && <Image source={meAvatar} style={styles.avatar} />}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* 🟡 Header / Navigation Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => alert("Back pressed")}>
          <Ionicons name="arrow-back" size={26} color="#FFD700" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Image source={otherAvatar} style={styles.headerAvatar} />
          <View>
            <Text style={styles.headerName}>John Doe</Text>
            <Text style={styles.headerStatus}>Active now</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <Ionicons
            name="call-outline"
            size={22}
            color="#FFD700"
            style={styles.headerIcon}
          />
          <Ionicons name="videocam-outline" size={22} color="#FFD700" />
        </View>
      </View>

      {/* 💬 Chat Body */}
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 70}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 10, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        />

        {/* ✍️ Input Bar */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#aaa"
            value={newMessage}
            onChangeText={setNewMessage}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Ionicons name="send" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },

  // HEADER
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000000",
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: "space-between",
    shadowColor: "#FFD700",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  headerCenter: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft: 10,
  },
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: "#FFD700",
  },
  headerName: {
    color: "#FFD700",
    fontSize: 17,
    fontWeight: "700",
  },
  headerStatus: {
    color: "#b3a369",
    fontSize: 13,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    marginRight: 12,
  },

  // CHAT BODY
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 4,
  },
  rowLeft: {
    justifyContent: "flex-start",
  },
  rowRight: {
    justifyContent: "flex-end",
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    marginHorizontal: 6,
    borderWidth: 1.5,
    borderColor: "#FFD700",
  },
  messageBubble: {
    padding: 10,
    borderRadius: 18,
    maxWidth: "75%",
    shadowColor: "#FFD700",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
  myMessage: {
    backgroundColor: "#FFD700",
    borderBottomRightRadius: 2,
  },
  otherMessage: {
    backgroundColor: "#1A1A1A",
    borderBottomLeftRadius: 2,
  },
  messageText: {
    fontSize: 16,
  },
  myMessageText: {
    color: "#000",
    fontWeight: "600",
  },
  otherMessageText: {
    color: "#FFD700",
  },

  // INPUT
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: "#333",
    backgroundColor: "#0D0D0D",
    paddingBottom: Platform.OS === "android" ? 15 : 25, // keeps above nav bar
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#FFD700",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === "ios" ? 10 : 8,
    marginRight: 8,
    backgroundColor: "#1A1A1A",
    color: "#FFD700",
  },
  sendButton: {
    backgroundColor: "#FFD700",
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: "#FFD700",
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
  },
});
