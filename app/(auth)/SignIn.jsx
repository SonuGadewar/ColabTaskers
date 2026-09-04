import { router } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignIn = () => {

  const [formdataState, setFormdataState] = useState({
    email: "",
    password: ""
  })


  const handleLogin = () => {
    try{
      console.log('login')
      console.log(formdataState)

    //   if((formdataState.email === "a") && (formdataState.password=== "a")){
    //     console.log("Login Successfull")
    //     router.replace("/(root)/(tabs)/Home")
    //   }else{
    //     // alert("Invalid Email or Password")
    //     Alert.alert(
    //   "Invalid Email or Password",
    //   "",
    //   [{ text: "OK", onPress: () => console.log("OK Pressed") }]
    // );
    //   }

     router.replace("/(root)/(tabs)/Home")
      

    }catch(err){
      console.error("[-] Error in handleLogin: Error: ", err)
    }
  }
  return (
    <SafeAreaView style={{ flex: 1, 
    // justifyContent: 'center', 
    // alignItems: 'center' 
    backgroundColor: "#EEF0FF"
    }} >
      <>
      {/* logo   */}
      <View style={styles.imgWrap}>
        <Image source={require('../../assets/images/colaboration.png')}  resizeMode='contain'  style={styles.img}/>
      </View>
      {/* main title */}
      <View style={styles.appTitleWrap}>
        <Text style={styles.appTitle}>Colab Taskers</Text>
        <Text style={styles.appTitleSub}>Task Collaboration Made Easy</Text>
      </View>

      {/* form  */}
      <View style={styles.formWrap}>
        {/* email input */}
        
        <View style={styles.formTiles}>
          <Text style={styles.formTitle}>Email : </Text>
          <TextInput 
           style={styles.formInput}
           elevation={1}
           placeholder="name@example.com"
           placeholderTextColor="#737686"
           keyboardType="email-address"
           autoCapitalize="none"
           autoCorrect={false}
           value={formdataState.email}
           onChangeText={(text) => setFormdataState({...formdataState, email: text})}
           
         />
        </View>
         
         

        {/* password input */}
         <View style={styles.formTiles}>
          <Text style={styles.formTitle}>Password : </Text>
          <TextInput 
           style={styles.formInput}
           elevation={1}
           placeholder="*******"
           placeholderTextColor="#737686"
           keyboardType="default"
           autoCapitalize="none"
           autoCorrect={false}
           secureTextEntry={true}
           textContentType="password"
           autoComplete="password"  
           value={formdataState.password}
           onChangeText={(text) => setFormdataState({...formdataState, password: text})}
           
         />
        </View>


        {/* login btn  */}
       

        <TouchableOpacity
        style={styles.loginBtn}
        onPress={()=>{handleLogin()}}
        >
          <Text style={styles.loginBtnText}>Login</Text>
          
        </TouchableOpacity>


        <View style={styles.signUpWrap}>
          <Text>
            Don't have an account? 
          </Text>
          <TouchableOpacity onPress={()=>{router.replace("/(auth)/SignUp")}}
          >
            <Text style={styles.signUpBtn}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
    </SafeAreaView>
    
  )
}

export default SignIn

const styles = StyleSheet.create({
  imgWrap : {
    // borderColor:"red",
    // borderWidth:1,
    height:200,
    justifyContent: 'center',
    alignItems: 'center',
    // width:320
  },
  img:{
    height: 150,
    width:150,
    // borderColor:"red",
    // borderWidth:1,
  },
  appTitleWrap:{
    justifyContent: 'center',
    alignItems: 'center',
    // borderColor:"red",
    // borderWidth:1,
  },
  appTitle:{
    fontSize:32,
    fontWeight:'bold',
    color:'black',
  },
  appTitleSub:{
    fontSize:12,
    fontWeight:'400',
    color:'#737686',
  },

  formWrap:{
    height:300,
    // borderColor:"red",
    // borderWidth:1,
    paddingRight: 15,
    paddingLeft: 15,
    marginTop: 30,
    

  },
  formTiles:{
    marginBottom:20,
  },

  formTitle:{
    fontSize:16,
    fontWeight:'500',
    color:'black',
  },
  formInput:{
    // borderWidth:1,
    // borderColor:'gray',
    borderRadius:10,
    padding:10,
    marginTop:8,
    color:'black',
    fontSize:14,
    fontWeight:'500',
    boxShadow:'0px 0px 8px 0px rgba(0, 0, 0, 0.05)',
    backgroundColor:'#F3F4F6',
  },

  loginBtn:{
    // borderColor:"red",
    // borderWidth:1,

    height: 40,
   
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius:10,
    backgroundColor:'#2762EA',
  },
  loginBtnText:{
    color: "#FFFFFF"
  },


  signUpWrap:{
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  signUpBtn:{
    color: "#2762EA",
    fontSize: 14,
    fontWeight: '600',
  }
})