import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function Home() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const fetchCharacters = async () => {
    setLoading(true);
    setApiError(null);

    try {
      const req = await fetch("https://rickandmortyapi.com/api/character");
      const json = await req.json();
      setList(json.results);
    } catch (error) {
      setApiError("Erro ao carregar dados.");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.pic} />

      <View style={styles.cardInfo}>
        <Text style={styles.title}>{item.name}</Text>
        <Text>Status: {item.status}</Text>
        <Text>Espécie: {item.species}</Text>
        <Text>ID: {item.id}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Rick & Morty Characters</Text>

      {loading && <ActivityIndicator size="large" color="green" />}

      {apiError && (
        <View style={{ alignItems: "center", marginTop: 10 }}>
          <Text style={{ color: "red" }}>{apiError}</Text>
          <TouchableOpacity style={styles.button} onPress={fetchCharacters}>
            <Text style={{ color: "white" }}>Recarregar</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && !apiError && (
        <FlatList
          data={list}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    overflow: "hidden",
  },
  pic: {
    width: 120,
    height: 120,
  },
  cardInfo: {
    padding: 10,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  button: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
  },
});
