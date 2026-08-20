import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { LuSearch } from "react-icons/lu";
import { IoAddCircle } from "react-icons/io5";

const heroBaner = {};

export default function index() {
  return (
    <ScrollView
      style={styles.body}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.text}>Cafe</Text>

      <View style={styles.top_container}>
        <Text style={styles.heading}>Good morning</Text>
        <NotificationsIcon sx={{ fontSize: 35, color: "#230D00" }} />
      </View>

      <View style={styles.search}>
        <LuSearch size={30} />
        <TextInput style={styles.input} />
      </View>

      <View style={styles.heroContainer}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1542372147193-a7aca54189cd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          }}
          style={styles.image}
        />

        <View style={styles.heroTextContainer}>
          <Text
            style={{
              fontSize: 25,
              fontWeight: 600,
            }}
          >
            Cafe
          </Text>
        </View>
      </View>

      <Text style={styles.heading}>Daily Specials</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.daliyCartContainer}
      >
        <View style={styles.dailyCart}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
            style={styles.cardImage}
          />
          <Text style={styles.title}>Iced Latte</Text>
          <View style={styles.dailyCartText}>
            <Text style={styles.subTitle}>&#8377; 250</Text>
            <IoAddCircle size={50} />
          </View>
        </View>
        <View style={styles.dailyCart}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
            style={styles.cardImage}
          />
          <Text style={styles.title}>Iced Latte</Text>
          <View style={styles.dailyCartText}>
            <Text style={styles.subTitle}>&#8377; 250</Text>
            <IoAddCircle size={50} />
          </View>
        </View>
        <View style={styles.dailyCart}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
            style={styles.cardImage}
          />
          <Text style={styles.title}>Iced Latte</Text>
          <View style={styles.dailyCartText}>
            <Text style={styles.subTitle}>&#8377; 250</Text>
            <IoAddCircle size={50} />
          </View>
        </View>
        <View style={styles.dailyCart}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
            style={styles.cardImage}
          />
          <Text style={styles.title}>Iced Latte</Text>
          <View style={styles.dailyCartText}>
            <Text style={styles.subTitle}>&#8377; 250</Text>
            <IoAddCircle size={50} />
          </View>
        </View>
        <View style={styles.dailyCart}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
            style={styles.cardImage}
          />
          <Text style={styles.title}>Iced Latte</Text>
          <View style={styles.dailyCartText}>
            <Text style={styles.subTitle}>&#8377; 250</Text>
            <IoAddCircle size={50} />
          </View>
        </View>
      </ScrollView>

      <Text style={styles.heading}>Daily Specials</Text>

      <View
        style={{
          gap: 5,
        }}
      >
        <View style={styles.noteCart}>
          <View style={styles.noteCartContain}>
            <Image
              source={{
                uri: "https://plus.unsplash.com/premium_photo-1674327105280-b86494dfc690?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              }}
              style={styles.noteCartImage}
            />
            <View>
              <Text style={styles.title}>Cold</Text>
              <Text style={styles.subTitle}>Large</Text>
              <Text style={styles.subTitle}>&#8377; 240</Text>
            </View>
          </View>
          <IoAddCircle size={50} />
        </View>
        <View style={styles.noteCart}>
          <View style={styles.noteCartContain}>
            <Image
              source={{
                uri: "https://plus.unsplash.com/premium_photo-1674327105280-b86494dfc690?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              }}
              style={styles.noteCartImage}
            />
            <View>
              <Text style={styles.title}>Cold</Text>
              <Text style={styles.subTitle}>Large</Text>
              <Text style={styles.subTitle}>&#8377; 240</Text>
            </View>
          </View>
          <IoAddCircle size={50} />
        </View>
        <View style={styles.noteCart}>
          <View style={styles.noteCartContain}>
            <Image
              source={{
                uri: "https://plus.unsplash.com/premium_photo-1674327105280-b86494dfc690?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              }}
              style={styles.noteCartImage}
            />
            <View>
              <Text style={styles.title}>Cold</Text>
              <Text style={styles.subTitle}>Large</Text>
              <Text style={styles.subTitle}>&#8377; 240</Text>
            </View>
          </View>
          <IoAddCircle size={50} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // #230D00
  body: {
    flex: 1,
    backgroundColor: "#E6CCB1",
  },

  content: {
    paddingHorizontal: 8,
    // paddingVertical: 4,
    paddingTop: 4,
    paddingBottom: 100,
    gap: 10,
  },

  text: {
    color: "#230D00",
    fontSize: 30,
    textAlign: "center",
    fontWeight: 700,
  },

  top_container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // paddingBlock: 5,

    // backgroundColor: "red"
  },

  search: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 50,
    borderColor: "#230D00",

    paddingInline: 10,
    paddingBlock: 2,

    flexDirection: "row",
    columnGap: 5,
  },

  input: {
    width: "100%",
    borderWidth: 0,
    fontSize: 25,
  },

  image: {
    width: "100%",
    aspectRatio: 18 / 9,
    borderRadius: 10,

    resizeMode: "cover",
  },

  heroContainer: {
    // paddingBlock: 10,
    position: "relative",
  },

  heroTextContainer: {
    position: "absolute",
    top: 0,
    left: 0,

    paddingBlock: 5,
    paddingInline: 10,
  },

  heading: {
    fontSize: 20,
    fontWeight: 600,
    color: "#230D00",
    textTransform: "capitalize",
  },

  daliyCartContainer: {
    // flexDirection: "row",
    // flexShrink: 0,
    // flexWrap: "nowrap",
    // flex: 1,
    gap: 5,

    // backgroundColor: "red",
  },

  cardImage: {
    width: "100%",
    aspectRatio: 50 / 60,
    resizeMode: "cover",

    borderRadius: 15,
  },

  dailyCart: {
    width: 140,
    backgroundColor: "#F9E3CB",
    rowGap: 10,

    borderWidth: 2,
    paddingInline: 3,
    paddingBlock: 3,
    borderRadius: 20,
  },

  dailyCartText: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: 600,
    color: "#230D00",
  },

  subTitle: {
    fontSize: 18,
    fontWeight: 500,
    color: "#230D00",
  },

  noteCart: {
    width: "100%",
    backgroundColor: "#F9E3CB",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",

    paddingRight: 5,

    borderWidth: 2,
    borderColor: "#230D00",

    borderRadius: 10,
    overflow: "hidden",
  },

  noteCartContain: {
    flexDirection: "row",
    gap: 10,
    padding: 2,
  },

  noteCartImage: {
    width: 100,
    // aspectRatio: 80 / 70,
    height: 90,
    resizeMode: "cover",
    borderRadius: 10,
  },
});
