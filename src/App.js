import logo from './logo.svg';
import './App.css';



//import class components
import BasicClassComponent from './components/Basic_class_component';
import BasicClassComponentProps from './components/Basic_class_component_props';
import BasicClassComponentState from './components/Basic_class_component_state';
import BasicClassComponentStateEventBinding from './components/Basic_class_component_state_setstate_eventbinding_styles';
import BasicClassComponentConditionalRendering from './components/Basic_class_component_conditional_rendering';
import BasicClassComponentALifecycle from './components/Basic_class_component_A_lifecycle_hooks';
import BasicClassComponentInlineCSS from './components/Basic_class_component_inline_CSS';
import BasicClassComponentExternalCSS from './components/Basic_class_component_external_CSS';
import BasicClassComponentParentExternalCSS from './components/Basic_class_component_parent_external_CSS';
import BasicClassComponentParentModuleCSS from './components/Basic_class_component_parent_module_CSS';


//import function components
import BasicFunctionComponent from './components/Basic_function_component';
import BasicFunctionComponentProps from './components/Basic_function_component_props';
import BasicFunctionComponentInlineCSS from './components/Basic_function_component_inline_CSS';
import BasicFunctionComponentExternalCSS from './components/Basic_function_component_external_CSS';
import BasicFunctionComponentCounterMethod from './components/Basic_function_component_counter_method';
import BasicFunctionComponentListRendering from './components/Basic_function_component_list_Rendering';
import BasicFunctionComponentChangeTitle from './components/Basic_function_component_change_title';
import BasicFunctionComponentUseRef from './components/basic_function_component_useref';
import BasicFunctionComponentLoginLogout from './components/Basic_function_component_loginlogout_method';

import FetchUsers from './components/Fetching data';
import MainMenu from './components/mainmenu';
import ProfileCard  from './components/profilecard';
import WeatherApp from './components/weather_app';
import TodoApp from './components/TodoApp';
import Cart from './components/cart';
import Countdown from './components/countdown';
import Practice from './components/practice';
import LoginLogout from './components/login_logout'

function App() {
	
	return (
	<div className="App">
	<h1>This is React App</h1>
	
	

	{/* class components */}
	{/* <BasicClassComponent></BasicClassComponent> */}
	{/* <BasicClassComponentProps name="Jyosh"></BasicClassComponentProps> */}
	{/* <BasicClassComponentState></BasicClassComponentState> */}
	{/* <BasicClassComponentStateEventBinding></BasicClassComponentStateEventBinding> */}
	{/* <BasicClassComponentConditionalRendering></BasicClassComponentConditionalRendering> */}
	{/*<BasicClassComponentALifecycle></BasicClassComponentALifecycle>*/}
	{/*<BasicClassComponentInlineCSS></BasicClassComponentInlineCSS>*/}
	{/*<BasicClassComponentExternalCSS></BasicClassComponentExternalCSS>*/}
	{/*<BasicClassComponentParentExternalCSS></BasicClassComponentParentExternalCSS>*/}
	{/*<BasicClassComponentParentModuleCSS></BasicClassComponentParentModuleCSS>*/}


    {/* function components */}
	{/* <BasicFunctionComponent></BasicFunctionComponent> */}
    {/* <BasicFunctionComponentProps name="Jyothsna" technology="React"></BasicFunctionComponentProps> */}
	{/*<BasicFunctionComponentInlineCSS></BasicFunctionComponentInlineCSS>*/}
	{/*<BasicFunctionComponentExternalCSS></BasicFunctionComponentExternalCSS>	*/}
	{/*<BasicFunctionComponentCounterMethod></BasicFunctionComponentCounterMethod>*/}
    {/*<BasicFunctionComponentListRendering></BasicFunctionComponentListRendering>*/}
    {/*<BasicFunctionComponentChangeTitle></BasicFunctionComponentChangeTitle>*/}
	{/*<BasicFunctionComponentUseRef></BasicFunctionComponentUseRef>*/}
	{/*<BasicFunctionComponentLoginLogout></BasicFunctionComponentLoginLogout>*/}

	{/*<FetchUsers></FetchUsers>*/}
    {/*<ProfileCard></ProfileCard>*/}
    {/*<TodoApp></TodoApp>*/}
	{/*<MainMenu></MainMenu>*/}
	{/*<ProfileCard></ProfileCard>*/}
	<WeatherApp></WeatherApp>
	{/*<Cart></Cart>*/}
	{/*<Countdown></Countdown>*/}
	{/*<Practice></Practice>*/}
	{/*<LoginLogout></LoginLogout>*/}
    </div> 

     );
     }

export default App; 



























/*import React from 'react';
import './App.css';
import MainPage from './pages/mainpage';

const App = () => {
  return (
    <div>
		<MainPage></MainPage>
	</div>
  )
}

export default App;*/



