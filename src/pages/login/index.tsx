import React from "react";

import {
    Text,
    View,
    Image,
    TextInput
} from 'react-native';

import { style } from "./style";
import Logo from "../../assets/imagem.png"



export default function Login (){
    return(
        <view style={style.container}>
            <view style={style.boxTop}>
        <Image
        source={Logo}
        style={style.logo}
        resizeMode="contain"
        />
        <Text style={style.text}>Bem vindo de volta!</Text>
            </view>
            <view style={style.boxMid}>
               <Text style={style.titleInput}>ENDEREÇO DE E-MAIL</Text>
               <view style ={style.boxBottomInput}>
                <TextInput />
                <Text></Text>
               </view>
                 <Text  style={style.titleInput}>SENHA</Text>
               <TextInput 
               style={style.BoxInput}
               />
            </view>
            <view style={style.boxBottom}>
               
            </view>
        </view>
    )
}
