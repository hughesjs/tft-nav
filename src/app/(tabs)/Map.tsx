import DestinationModal from "@/components/Modals/DestinationModal";
import { useState } from "react";
import { Button, StyleSheet, View } from 'react-native';
import MapView from 'react-native-maps';

export default function Map() {
    const [modalVisible, setModalVisible] = useState(false);
    return (    
    <View style={styles.container}>
        <MapView style={styles.map}/>
        <Button title="Set Destination" onPress={() => setModalVisible(true)}/>
            <DestinationModal visible={modalVisible} onClose={() => setModalVisible(false)}></DestinationModal>
   </View>
   )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      height: '100%',
    },
    map: {
      flex: 1
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
      },
    modalView: {
        margin: 20,
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
      },
      modalText: {
        marginBottom: 15,
        textAlign: 'center',
      },
  });
  