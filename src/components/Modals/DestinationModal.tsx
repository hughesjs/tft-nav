import { Button, Modal, StyleSheet, View } from "react-native";
import { ThemedText } from "../ThemedText";
import { ThemedView } from "../ThemedView";

export type DestinationModalProps = {
    visible: boolean;
    onClose: () => void;
  };

export default function DestinationModal({visible, onClose}: DestinationModalProps) {
    return (  
        <Modal
        animationType="fade" // Or "fade" or "none"
        transparent={true} // Set to true to have content behind show through
        visible={visible}
        onRequestClose={onClose}
      >
        <View style={styles.centeredView}>
          <ThemedView style={styles.modalView}>
            <ThemedText style={styles.modalText}>Hello from the Modal!</ThemedText>
            <Button
              title="Close Modal"
              onPress={onClose}
            />
          </ThemedView>
        </View>
      </Modal>
      );
}

const styles = StyleSheet.create({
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
  