import React from 'react';
import {
    View,
    Text,
    Button,
    StyleSheet,
    SafeAreaView,
    FlatList
} from 'react-native';

export default function History({ route, navigation }) {

    const { results } = route.params;

    return (

        <SafeAreaView style={styles.container}>
            <View style={styles.inner}>

                <Text style={styles.header}>History</Text>

                <FlatList
                    data={results}
                    renderItem={({ item }) => <Text>{item}</Text>}
                    style={{ marginTop: 10, width: "100%" }}
                    ListEmptyComponent={<Text>No history</Text>} />

                <View style={styles.buttons}>
                    <Button
                        onPress={() => navigation.navigate('Calculator')}
                        title="Calculator" />
                </View>
            </View>
        </SafeAreaView >

    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 20,
        alignItems: 'center',
    },

    inner: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: 20,
    },
    buttons: {
        marginTop: 10,
        width: "50%",
        alignSelf: 'center',
    },

    header: {
        fontSize: 18,
        alignSelf: 'center',
        marginTop: 8,
    },
});
