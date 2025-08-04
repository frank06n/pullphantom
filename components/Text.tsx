import { StyleSheet, Text, TextProps, TextStyle } from "react-native";
import {
    useFonts,
    Inter_400Regular,
    Inter_400Regular_Italic,
    Inter_500Medium,
    Inter_500Medium_Italic,
    Inter_600SemiBold,
    Inter_600SemiBold_Italic,
    Inter_700Bold,
    Inter_700Bold_Italic,
} from '@expo-google-fonts/inter';
import { useMemo } from "react";

const getFontFamily = (fontWeight: TextStyle['fontWeight'], fontStyle: TextStyle['fontStyle']) => {
    fontWeight ??= '400';
    fontStyle ??= 'normal';
    if (fontStyle === 'normal') {
        switch (fontWeight) {
            case '400': return 'Inter_400Regular';
            case '500': return 'Inter_500Medium';
            case '600': return 'Inter_600SemiBold';
            case '700': return 'Inter_700Bold';
            case 'bold': return 'Inter_700Bold';
        }
    } else {
        switch (fontWeight) {
            case '400': return 'Inter_400Regular_Italic';
            case '500': return 'Inter_500Medium_Italic';
            case '600': return 'Inter_600SemiBold_Italic';
            case '700': return 'Inter_700Bold_Italic';
            case 'bold': return 'Inter_700Bold_Italic';
        }
    }
};

type TxtProps = TextProps & {
    _fontWeight?: TextStyle['fontWeight'];
    _fontStyle?: TextStyle['fontStyle'];
}

const Txt: React.FC<TxtProps> = ({ _fontWeight, _fontStyle, ...props }) => {
    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_400Regular_Italic,
        Inter_500Medium,
        Inter_500Medium_Italic,
        Inter_600SemiBold,
        Inter_600SemiBold_Italic,
        Inter_700Bold,
        Inter_700Bold_Italic,
    });

    const otherStyles = useMemo(() => StyleSheet.flatten(props.style), [props.style]);

    if (!fontsLoaded) {
        return <Text {...props} />;
    }
    return (
        <Text
            {...props}
            style={{
                ...otherStyles,
                fontFamily: getFontFamily(_fontWeight ?? '400', _fontStyle ?? 'normal'),
            }}
        />
    );
};

export default Txt;