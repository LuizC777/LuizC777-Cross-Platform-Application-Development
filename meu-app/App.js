import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';


export default function App() {
  const [copo, setCopos] = useState(0);
  const [meta, setMeta] = useState(false);

  useEffect(() => {
    if (copo === 8) {setMeta('🏆 Meta do dia atingida!');
      
    };
  }, [copo]);

  return (
    <View style={styles.container}>

      <Text style={styles.msg}>{meta}</Text>
      <Text style={styles.counter}>{copo}</Text>

      <TouchableOpacity style={styles.btn} onPress={() => setCopos(copo + 1)}>
        <Text style={styles.btnText}>BEBA</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => setCopos(0)} onPressIn={() => setMeta(false)}>
        <Text style={styles.btnText}>RESET</Text>
      </TouchableOpacity>

    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0f0f0f' },
  msg:       { color: '#aaa', fontSize: 16, marginBottom: 12 },
  counter:   { color: '#fff', fontSize: 72, fontWeight: 'bold' },
  btn:       { marginTop: 24, backgroundColor: '#0af', paddingHorizontal: 40, paddingVertical: 16, borderRadius: 50 },
  btnText:   { color: '#fff', fontSize: 20, fontWeight: 'bold' },
});