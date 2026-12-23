import { supabase } from '../supabaseClient.js';

const TABLE_NAME = 'zhansel_2027_lists';

function logAndThrow(context, error) {
  console.error(`[Supabase] ${context}:`, error);
  throw error;
}

/**
 * Сервис для работы со списками («Кино», «Цели», «Подарки», «Встреча») через Supabase.
 */
export const listsService = {
  async getItems(category) {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });

    if (error) {
      logAndThrow(`getItems(${category})`, error);
    }

    return data ?? [];
  },

  async addItem(category, title, note = null) {
    const cleanTitle = title.trim();
    const cleanNote = note ? note.trim() : null;

    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert([
        {
          category,
          title: cleanTitle,
          note: cleanNote || null,
          is_done: false,
        },
      ])
      .select()
      .single();

    if (error) {
      logAndThrow(`addItem(${category})`, error);
    }

    return data;
  },

  async updateItem(id, title, note = null) {
    const cleanTitle = title.trim();
    const cleanNote = note ? note.trim() : null;

    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update({
        title: cleanTitle,
        note: cleanNote || null,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      logAndThrow(`updateItem(${id})`, error);
    }

    return data;
  },

  async toggleItem(id, isDone) {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update({ is_done: isDone })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      logAndThrow(`toggleItem(${id})`, error);
    }

    return data;
  },

  async deleteItem(id) {
    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id);

    if (error) {
      logAndThrow(`deleteItem(${id})`, error);
    }
  },
};
