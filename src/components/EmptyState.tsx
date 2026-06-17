import { View } from 'react-native';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

export default function EmptyState() {
  return (
    <View className="flex-1 items-center justify-center mt-16 px-6">
      <Heading size="xl" className="text-gray-500 mb-2 text-center">
        Nenhuma tarefa encontrada
      </Heading>
      <Text className="text-gray-400 text-center text-base">
        Adicione uma nova tarefa usando o botão acima.
      </Text>
    </View>
  );
}
