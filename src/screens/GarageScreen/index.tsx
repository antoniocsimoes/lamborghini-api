import { Text, View } from "react-native";
import { styles } from "./style";
import CardView from "../../components/CardView";

const GarageScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.cameraBox}>
        <View style={styles.triagleCorner}></View>
        <View style={[styles.triagleCorner, styles.topRight]}></View>        
        <View style={[styles.triagleCorner, styles.bottomLeft]}></View>
        <View style={[styles.triagleCorner, styles.bottomRight]}></View>        
        <CardView />
      </View>      
    </View>
  );
};

export default GarageScreen;