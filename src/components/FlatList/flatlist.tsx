import { FlatList } from 'react-native';
import { Card } from '@/components/Card/Card';
import { styles } from './styles';

export type Deputado = {
  id: number;
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto: string;
};

interface CustomFlatListProps {
  data: Deputado[];
}

export function CustomFlatList({ data }: CustomFlatListProps) {
  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.contentContainer}
      data={data}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Card
          nome={item.nome}
          siglaPartido={item.siglaPartido}
          siglaUf={item.siglaUf}
          urlFoto={item.urlFoto}
        />
      )}
    />
  );
}