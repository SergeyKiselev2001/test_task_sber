import React, { useLayoutEffect } from 'react';
import { Button, Select, Text } from './components';
import classes from './App.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from './app/store';
import { fetchOptions, sendOptionToServer, setOptionInStore } from './app/mySlice';

const App: React.FC = () => {
  const options = useSelector((state: RootState) => state.mySlice.options);
  const selectedOption = useSelector((state: RootState) => state.mySlice.selectedOption);
  const serverMessage = useSelector((state: RootState) => state.mySlice.serverMessage);
  const dispatch = useDispatch<AppDispatch>();

  const sendOption = () => {
    dispatch(sendOptionToServer(selectedOption));
  }

  useLayoutEffect(() => {
    dispatch(fetchOptions());
  }, []);

  const selectOption = (value: string) => {
    dispatch(setOptionInStore(value))
  }

  return (
    <div className={classes.root}>
      <div className={classes.controls}>
        <Select items={options} onSelect={selectOption} />
        <Button name='Отправить' onClick={sendOption} />
      </div>
     
      <Text>{serverMessage}</Text>
    </div>
  );
};

export default App;