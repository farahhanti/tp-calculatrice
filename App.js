import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  StyleSheet
} from 'react-native';

export default function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [operator, setOperator] = useState(null);
  const [result, setResult] = useState('');

  const handleCalculate = () => {
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);

    if (isNaN(n1) || isNaN(n2) || !operator) {
      setResult('Veuillez saisir deux nombres et choisir une opération.');
      return;
    }

    let res;
    if (operator === '+') res = n1 + n2;
    else if (operator === '-') res = n1 - n2;
    else if (operator === '*') res = n1 * n2;

    setResult('Résultat : ' + res);
  };

  const handleClear = () => {
    setVal1('');
    setVal2('');
    setOperator(null);
    setResult('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP Calculatrice</Text>

      <TextInput
        style={styles.input}
        placeholder="Valeur 1"
        keyboardType="numeric"
        value={val1}
        onChangeText={setVal1}
      />

      <TextInput
        style={styles.input}
        placeholder="Valeur 2"
        keyboardType="numeric"
        value={val2}
        onChangeText={setVal2}
      />

      <Text style={styles.subtitle}>Choisissez une opération :</Text>

      <View style={styles.row}>
        {['+', '-', '*'].map((op) => (
          <Pressable
            key={op}
            onPress={() => setOperator(op)}
            style={[
              styles.opButton,
              operator === op && styles.opSelected
            ]}
          >
            <Text
              style={[
                styles.opText,
                operator === op && styles.opTextSelected
              ]}
            >
              {op}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <Button title="Calculer" onPress={handleCalculate} />
        <Button title="Clear" color="red" onPress={handleClear} />
      </View>

      {result !== '' && <Text style={styles.result}>{result}</Text>}
    </View>
  );
}

// -------- Styles simples & modernes --------

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#999',
    padding: 10,
    marginBottom: 12
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20
  },
  opButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#007aff'
  },
  opSelected: {
    backgroundColor: '#007aff'
  },
  opText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007aff'
  },
  opTextSelected: {
    color: 'white'
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '500'
  }
});
