import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  const usuario = {
    nome: "Luiz Claro",
    avatar: "data:image/jpeg;base64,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",
    curso: "Ciência da computação - 2° ano",
    frase: "Com grandes poderes, grandes responsabilidades",
    link1: "GitHub",
    link2: "Linkedin",
  };
  return (
    <View style={styles.container}>
      {/* Avatar */}
      <Image
        source={{ uri: usuario.avatar }}
        style={styles.avatar}
      />
      {/* Nome */}
      <Text style={styles.nome}>{usuario.nome}</Text>
      {/* curso */}
      <View style={styles.stats}>
        <Text style={styles.stat}> {usuario.curso} </Text>
      </View>
      {/* frase */}
      <View style={styles.stats}>
        <Text style={styles.stat}> {usuario.frase} </Text>
      </View>
      {/* link1 */}
      <View style={styles.stats}>
        <Text style={styles.stat}> {usuario.link1} </Text>
      </View>
      {/* link2 */}
      <View style={styles.stats}>
        <Text style={styles.stat}> {usuario.link2} </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  avatar: {
    width: 200,
    height: 200,
    borderRadius: 200,
    borderWidth: 5,
    borderColor: '#5f5',
    marginBottom: 16,
  },
  nome: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  stats: {
    backgroundColor: '#000',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#5f5',
  },
  stat: {
    color: '#fff',
    fontSize: 14,
  },
});