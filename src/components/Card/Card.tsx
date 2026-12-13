import { Image, Text, View } from 'react-native';
import { styles } from './styles';

export interface CardProps {
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto: string;
}

export function Card({ nome, siglaPartido, siglaUf, urlFoto }: CardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: urlFoto }}
        style={styles.foto}
        resizeMode="cover"
      />

      <View style={styles.infoContainer}>
        <Text style={styles.nome} numberOfLines={2}>
          {nome}
        </Text>

        <View style={styles.tagsContainer}>
          <View style={styles.badgePartido}>
            <Text style={styles.textoPartido}>{siglaPartido}</Text>
          </View>

          <View style={styles.badgeUf}>
            <Text style={styles.textoUf}>{siglaUf}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}