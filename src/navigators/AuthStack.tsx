import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Auth/LoginScreen';
import SignUpScreen from '../screens/Auth/SignUpScreen';


const Stack = createNativeStackNavigator();

const AuthStack = () =>(
    <Stack.Navigator initialRouteName='Login' screenOptions={{headerShown:false}}>
        <Stack.Screen 
            name={'Login'}
            component={Login}
        />
        <Stack.Screen 
            name={'SignUp'}
            component={SignUpScreen}
        />
    </Stack.Navigator>
);

export default AuthStack;