import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { TaskItem as TaskType } from '../utils/handle-api';
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
} from '@/components/ui/alert-dialog';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text as GText } from '@/components/ui/text';

interface TaskItemProps {
  task: TaskType;
  onUpdate: (task: TaskType) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
  const [showAlert, setShowAlert] = useState(false);
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));

  const handleConfirmDelete = () => {
    setShowAlert(false);
    onDelete(task._id);
  };

  return (
    <>
      <View className="flex-row items-center justify-between bg-white rounded-xl shadow-sm p-4 mb-3">
        <View className="flex-1 mr-2">
          <Text
            className={`text-base mr-2 ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
            numberOfLines={2}
          >
            {task.text}
          </Text>
          {task.dueDate && (
            <Text className={`text-xs mt-1 font-bold ${isOverdue ? 'text-red-600' : 'text-green-600'}`}>
              Até: {new Date(task.dueDate).toLocaleDateString()}
            </Text>
          )}
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity
            className="bg-black rounded-md px-3 py-2"
            onPress={() => onUpdate(task)}
            accessibilityRole="button"
          >
            <Text className="text-white text-sm font-bold">Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="bg-red-500 rounded-md px-3 py-2"
            onPress={() => setShowAlert(true)}
            accessibilityRole="button"
          >
            <Text className="text-white text-sm font-bold">Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>

      <AlertDialog isOpen={showAlert} onClose={() => setShowAlert(false)}>
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogHeader>
            <Heading size="md">Confirmar exclusão</Heading>
          </AlertDialogHeader>
          <AlertDialogBody>
            <GText>Tem certeza que deseja excluir esta tarefa?</GText>
          </AlertDialogBody>
          <AlertDialogFooter className="flex-row gap-2 justify-end">
            <Button variant="outline" onPress={() => setShowAlert(false)}>
              <ButtonText>Cancelar</ButtonText>
            </Button>
            <Button className="bg-red-500" onPress={handleConfirmDelete}>
              <ButtonText className="text-white">Excluir</ButtonText>
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default TaskItem;
