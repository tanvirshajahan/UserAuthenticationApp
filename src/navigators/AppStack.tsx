import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Auth/LoginScreen';
import Home from '../screens/HomeScreen';


const Stack = createNativeStackNavigator();

const AppStack = () =>(
    <Stack.Navigator initialRouteName='Home' screenOptions={{headerShown:false}}>
        <Stack.Screen 
            name={'Home'}
            component={Home}

            
        />
    </Stack.Navigator>
);

export default AppStack