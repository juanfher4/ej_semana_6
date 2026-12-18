import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CuadroTexto from './components/CuadroTexto'
import Boton from './components/Boton'
import { getNivel } from './service/NivelImcService'
import Resultado from './components/Resultado'

export default function App() {
  const [peso, setPeso] = useState<string>("")
  const [altura, setAltura] = useState<string>("")
  const [imc, setImc] = useState<number>(-1)

  function calcularImc() {
    // Valida que el texto sea un número con hasta 2 decimales 
    // (se combina con Number(...) > 0 para garantizar que sea positivo y mayor que 0) 
    const expresionRegular = /^\d+(\.\d{1,2})?$/
    
    // Mira si el peso no tiene 2 decimales o es menos o igual que 0
    if (!expresionRegular.test(peso) || Number(peso) <= 0) {
      Alert.alert("El formato del peso es incorrecto")
      return
    }
    
    // Mira si la altura no tiene 2 decimales o es menos o igual que 0
    if (!expresionRegular.test(altura) || Number(altura) <= 0) {
      Alert.alert("El formato de la altura es incorrecto")
      return
    }

    const pes = Number(peso)
    const alt = Number(altura)
    const operacion = pes / alt ** 2
    setImc(operacion)
    console.log(getNivel(operacion))
  }

  return (
    <View style={{flex:1}}>
      {imc != -1 && (
        <Pressable
          style={styles.overlay}
        />
      )}
      <View style={styles.contenedorPrincipal}>
        <Text style={styles.titulo}>Calculadora IMC</Text>
        <CuadroTexto
          icono='scale-bathroom'
          placeholder='Introduce tu peso en kilos'
          value={peso}
          onChangeText={setPeso}
        />
        <CuadroTexto
          icono='human-male-height'
          placeholder='Introduce tu altura en metros'
          value={altura}
          onChangeText={setAltura}
        />
        <Boton texto='Calcular IMC' onPress={calcularImc}/>
        { imc > -1 && 
          <Modal transparent={true} animationType='slide'>
            <Pressable style={{flex:1}} onPress={() => setImc(-1)}/>
            <View style={styles.pestania}>
              <Resultado imc={imc}/>
            </View>
          </Modal>
        }
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex:1,
    flexDirection: "column",
    alignItems: "center",
    padding: 20,
    gap: 16,
    backgroundColor: "#F0F4F8"
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    marginTop: 32,
    marginBottom: 16
  },
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 80
  },
  pestania: {
    position: "absolute",
    bottom: 0,
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "70%",
    padding: 10
  }
})