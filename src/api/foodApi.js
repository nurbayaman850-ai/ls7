import { supabase } from "../supabase"


// create POST
const insertSingleFood = async (food) => {
    const { data, error } = await supabase
        .from('food')
        .insert([food])
        .select() // .select() возвращает добавленную запись

    if (error) console.error('Ошибка:', error)
    else console.log('Добавлено:', data)
}
// read GET
const getAllFood = async () => {
    const { data, error } = await supabase
        .from('food')
        .select('*') // * означает выбрать все поля

    if (error) console.error(error)
    else console.log(data)
    return data
}
// update PUT
const updateFoodCalories = async (foodId, name) => {
    const { data, error } = await supabase
        .from('food')
        .update({ name }) // что меняем
        .eq('id', foodId)          // у какой записи меняем (ВАЖНО!)
        .select()

    if (error) console.error(error)
    else console.log('Обновлено:', data)
}
// delete DELETE
const deleteFood = async (foodId) => {
    const { data, error } = await supabase
        .from('food')
        .delete()
        .eq('id', foodId) // удалит запись с конкретным id

    if (error) console.error(error)
    else console.log('Успешно удалено')
}

export {
    insertSingleFood,
    getAllFood,
    updateFoodCalories,
    deleteFood
} 