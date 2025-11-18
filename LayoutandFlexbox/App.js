import React from "react";
import { Stylesheet, Text, View } from "react-native";
import AlignContentLayout from "./AlignContent";
import AlignItemsLayout from "./AlignItems";
import AlignSelfLayout from "./AlignSelf";
import DirectionLayout from "./direction";
import Flex from "./flex";
import FlexDirectionBasics from "./flexDirection";
import FlexBasisGrowShrink from "./flexBasisGrowShrink";
import FlexWrapLayout from "./flexWrap";
import RowGapAndColumnGap from "./Gap";
import JustifyContentBasics from "./JustifyContent";
import PositionLayout from "./Position";
import WidthHeightBasics from "./WidthHeight";


export default function App() {
return(
  <>
     <Flex /> 

      <FlexDirectionBasics />

     <DirectionLayout />

     <JustifyContentBasics />

     <AlignItemsLayout />

     <AlignSelfLayout />

     <AlignContentLayout />

     <FlexWrapLayout />

     <FlexBasisGrowShrink />

     <RowGapAndColumnGap />

     <WidthHeightBasics />

     <PositionLayout />
  </>
);
}