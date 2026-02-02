import { createAsyncThunk, createSlice, isRejected } from "@reduxjs/toolkit";
import { Option } from "../types";
import axios from "axios";

interface State {
  options: Option[];
  selectedOption: string;
  serverMessage: string;
}

enum API {
  OptionsForSelect = "http://localhost:3001/options/for/select",
  SelectedOption = "http://localhost:3001/selected/option"
}

const initialState: State = { options: [], selectedOption: '', serverMessage: '' };

export const fetchOptions = createAsyncThunk("options/for/select", async () => {
  const response = await axios.get<Option[]>(API.OptionsForSelect);
  return response.data;
});

export const sendOptionToServer = createAsyncThunk("/selected/option", async (option: string) => {
  const response = await axios.post<{ message: string }>(API.SelectedOption, { option });
  return response.data;
});

function isOption(option: Option | null): option is Option {
  return (
    typeof option === 'object' &&
    option !== null &&
    typeof option.name === 'string' &&
    typeof option.value === 'string'
  );
}

export const mySlice = createSlice({
  name: "mySlice",
  initialState,
  reducers: {
    setOptionInStore: (state, action) => {
      state.selectedOption = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchOptions.fulfilled, (state, action) => {
        if (Array.isArray(action.payload) && action.payload.every(isOption)) {
          state.options = action.payload;
        } else {
          state.options = [];
        }
    });

    builder.addCase(sendOptionToServer.fulfilled, (state, action) => {
        state.serverMessage = action.payload.message;
    })

    builder.addMatcher(
      isRejected(fetchOptions, sendOptionToServer),
      (state) => {
        state.serverMessage = 'Запрос завершился с ошибкой';
      }
    );
  },
});


export const { setOptionInStore } = mySlice.actions;

export default mySlice.reducer;