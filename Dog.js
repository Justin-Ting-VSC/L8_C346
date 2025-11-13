import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const styles = StyleSheet.create({
    parent: {
        flex: 2,
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'whitesmoke',
        marginTop: 30,
        padding: 20,
    },
    child: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },

    text: {
        marginTop: 10,
        marginBottom: 10,
        borderColor: 'white',
        borderWidth: 3,
        padding: 5,
    }
});

const Dog = ({ name, icon_name, icon_colour, title, location, condition, poster }) => {
    return (
        <View style={styles.parent}>
            <View style={styles.child}>
                <FontAwesome6 style={{marginTop:10 , marginBottom:10}} name={icon_name} size={50} color={icon_colour} />
                <Text style={styles.text}>{name} </Text>

                <Text style={styles.text} >{title}</Text>
                <Text style={styles.text} >📍 Location: {location}</Text>
                <Text style={styles.text}>❤️ Condition: {condition}</Text>
                <Image source={poster} style={{ width: 200, height: 200 }} />
            </View>
        </View>
    );
};

export default Dog;