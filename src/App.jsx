import React, { useState, useEffect } from 'react';
// Импортируем твои готовые методы из foodApi.js
// (подправь названия функций, если они называются иначе)
import { getAllFood, insertSingleFood, updateFoodCalories, deleteFood } from './api/foodApi';

function App() {
  const [foods, setFoods] = useState([]);
  
  // Состояния для формы создания
  const [name, setName] = useState('');
  const [image, setImage] = useState('');

  // Состояние для редактирования (хранит id строки, которую сейчас редактируем)
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');

  // Загрузка данных при старте
  const loadFoods = async () => {
    try {
      // Предполагаем, что getAllFood() возвращает { data, error } или напрямую данные
      const response = await getAllFood();
      // Если твоя функция возвращает { data, error }:
      if (response?.data) setFoods(response.data);
      // Если твоя функция возвращает сразу массив:
      else if (Array.isArray(response)) setFoods(response);
    } catch (err) {
      console.error("Ошибка при загрузке:", err);
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  // Хэндлер создания
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name || !image) return alert('Заполните обязательные поля');
    
    await insertSingleFood({ name, image });
    
    // Сбрасываем форму и обновляем список
    setName('');
    setImage('');
    loadFoods(); 
  };

  // Включение режима редактирования калорий для строки
  const startEdit = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
  };

  // Хэндлер сохранения изменений (Update)
  const handleUpdate = async (id) => {
await updateFoodCalories(id, editName);
    setEditingId(null); // Выходим из режима редактирования
    loadFoods();
  };

  // Хэндлер удаления (Delete)
  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот продукт?')) {
      await deleteFood(id);
      loadFoods(); // Обновляем таблицу
    }
  };

  return (
    <div style={styles.container}>
      <h2>Управление меню (Food CRUD)</h2>

      {/* ФОРМА ДОБАВЛЕНИЯ */}
      <form onSubmit={handleCreate} style={styles.form}>
        <input 
          type="text" 
          placeholder="Название еды" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          style={styles.input}
        />
        <input 
          type="text" 
          placeholder="Image" 
          value={image} 
          onChange={(e) => setImage(e.target.value)} 
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>Добавить</button>
      </form>

      {/* ТАБЛИЦА С ДАННЫМИ */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.thRow}>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Название</th>
            <th style={styles.th}>Image</th>
             <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {foods.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '15px' }}>Нет данных</td>
            </tr>
          ) : (
            foods.map((item) => (
              <tr key={item.id} style={styles.tr}>
                <td style={styles.td}>{item.id}</td>
                <td style={styles.td}><strong>{item.name}</strong></td>
                  <td style={styles.td}>
                    <img width={100} src={item.image}  alt=''/>
                  </td>
              
                
                {/* Кнопки управления */}
                <td style={styles.td}>
                  {editingId === item.id ? (
                    <>
                      <button onClick={() => handleUpdate(item.id)} style={styles.saveBtn}>Сохранить</button>
                      <button onClick={() => setEditingId(null)} style={styles.cancelBtn}>Отмена</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(item)} style={styles.editBtn}>Редактировать</button>
                      <button onClick={() => handleDelete(item.id)} style={styles.deleteBtn}>Удалить</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// Простые стили, чтобы таблица выглядела аккуратно
const styles = {
  container: { padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '900px', margin: '0 auto' },
  form: { display: 'flex', gap: '10px', marginBottom: '25px' },
  input: { padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px', flex: 1 },
  inlineInput: { padding: '4px', width: '70px', borderRadius: '4px', border: '1px solid #007bff' },
  addButton: { padding: '8px 16px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  thRow: { backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' },
  th: { padding: '12px', textAlign: 'left', fontWeight: 'bold', borderBottom: '1px solid #dee2e6' },
  tr: { borderBottom: '1px solid #dee2e6' },
  td: { padding: '12px' },
  editBtn: { marginRight: '5px', padding: '5px 10px', backgroundColor: '#ffc107', border: 'none', borderRadius: '3px', cursor: 'pointer' },
  deleteBtn: { padding: '5px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' },
  saveBtn: { marginRight: '5px', padding: '5px 10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' },
  cancelBtn: { padding: '5px 10px', backgroundColor: '#6c757d', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }
};

export default App;