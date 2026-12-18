import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import VisorNivel from './VisorNivel'
import { NIVELES_IMC } from '../service/NivelImcService'

type CajaImcProps = {
  idDestacado: number
}

export default function CajaImc({idDestacado}: CajaImcProps) {
  return (
    <View>
      <FlatList
        data={NIVELES_IMC}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <VisorNivel nivel={item} seleccionado={item.id === idDestacado}/>
        )}
        scrollEnabled={false}
      />
    </View>
  )
}

const styles = StyleSheet.create({})