import React from "react";
import { Image, Text, View } from "react-native";

interface PokemonCardProps {
  name: string;
  url: string;
}

export default function PokemonCard(props: PokemonCardProps) {
  //const id = props.url:method();
  const pokemonImageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${props.url.split("/")[6]}.png`;
  //slipt(), filter(), at()
  return (
    <View style={{ borderWidth: 1, padding: 10, alignItems: "center" }}>
      <Image
        source={{ uri: pokemonImageUrl }}
        style={{ width: 100, height: 100 }}
      />

      <Text>{props.name}</Text>
      <Text>{props.url}</Text>
    </View>
  );
}
