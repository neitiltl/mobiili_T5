import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    Button,
    StyleSheet,
    SafeAreaView,
    TextInput,
} from 'react-native';


export default function Calculator({navigation}) {

    const [results, setResults] = useState([]);
    const [number1, setNumber1] = useState("");
    const [number2, setNumber2] = useState("");
    const [tulos, setTulos] = useState(null);

    const initialFocus = useRef(null);

    const pressHandlerPlus = () => {
        const plus = Number(number1) + Number(number2);
        setTulos(plus);
        setResults(prev => [...prev, `${number1} + ${number2} = ${plus}`]);
        setNumber1("");
        setNumber2("");
        initialFocus.current?.focus();
    };

    const pressHandlerMinus = () => {
        const minus = Number(number1) - Number(number2);
        setTulos(minus);
        setResults(prev => [...prev, `${number1} - ${number2} = ${minus}`]);
        setNumber1("");
        setNumber2("");
        initialFocus.current?.focus();
    };

    return (

        <View style={styles.container}>
            <Text style={styles.header}>Calculator</Text>
            <SafeAreaView style={styles.container}>


                <View style={styles.inner}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Tulos: {tulos}</Text>

                    <TextInput
                        style={styles.input}
                        ref={initialFocus}
                        autoFocus={true}
                        keyboardType="numeric"
                        placeholder="Anna 1. luku"
                        onChangeText={text => setNumber1(text)}
                        value={number1}
                    />

                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        placeholder="Anna 2. luku"
                        onChangeText={text => setNumber2(text)}
                        value={number2}
                    />

                    <View style={styles.buttons}>
                        <Button title="+" onPress={pressHandlerPlus} />
                        <Button title="-" onPress={pressHandlerMinus} />
                    </View>

                    <View style={styles.buttons}>
                        <Button
                            onPress={() => navigation.navigate('History', { results })}
                            title="History" />
                    </View>

                </View>


            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 20,
    },
    inner: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: 20,
    },
    buttons: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: 100,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: 'grey',
        width: '50%',
        margin: 5,
        padding: 5,
    },
    header: {
        fontSize: 18,
        alignSelf: 'center',
        marginTop: 8,
    },
});
