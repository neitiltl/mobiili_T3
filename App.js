import { Button, StyleSheet, TextInput, View, Text, FlatList, SafeAreaView } from 'react-native';
import { useRef, useState } from 'react';

export default function App() {

  const [results, setResults] = useState([]);

  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [tulos, setTulos] = useState(null);

  const initialFocus = useRef(null);

  const pressHandlerPlus = () => {
    const plus = Number(number1) + Number(number2)
    setTulos(plus)
    setResults([...results, `${number1} + ${number2} = ${plus}`])
    setNumber1("")
    setNumber2("")
    initialFocus.current.focus();
  };

  const pressHandlerMinus = () => {
    const minus = Number(number1) - Number(number2)
    setTulos(minus)
    setResults([...results, `${number1} - ${number2} = ${minus}`])
    setNumber1("")
    setNumber2("")
    initialFocus.current.focus();
  };

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.inner}>

        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Tulos: {tulos}</Text>

        <TextInput style={styles.input} ref={initialFocus}
          autoFocus={true}
          inputMode='numeric'
          placeholder='Anna 1. luku'
          onChangeText={text => setNumber1(text)}
          value={number1}
        />

        <TextInput style={styles.input}
          inputMode='numeric'
          placeholder='Anna 2. luku'
          onChangeText={text => setNumber2(text)}
          value={number2}
        />

        <View style={styles.buttons}>
          <Button title="+" onPress={pressHandlerPlus} />
          <Button title="-" onPress={pressHandlerMinus} />
        </View>

        <View>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 20, justifyContent: 'center' }}>Historia: </Text>
        </View>

        <View style={{ marginTop: 10, justifyContent: 'center' }}>
          <FlatList
            data={results}
            renderItem={({ item }) => <Text>{item}</Text>} />
        </View>

      </View>
    </SafeAreaView >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 20
  },

  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20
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
    padding: 5
  }
});