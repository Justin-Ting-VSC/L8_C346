import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import Dog from './Dog.js';  // this is to import another .js

const styles = StyleSheet.create({
    parent: {
       backgroundColor: 'lightgray',
    },
});

const AllDogs = () => {
    return (
        <ScrollView style={styles.parent}>
            <Text style={{ marginTop: 50, fontWeight: 'bold', fontSize: 30 ,textAlign:"center", color: 'white'}}>
                DOGE LAND
            </Text>

            <Dog
                name="CORGI"
                icon_name="dog"
                icon_colour="pink"
                title="Small Dog"
                location="Seoul, South Korea"
                condition="Healthy and energetic"
                poster={require('./img/corgi.jpg')}
            />

            <Dog
                name="DOG"
                icon_name="dog"
                icon_colour="black"
                title="Big Dog"
                location="Toronto, Canada"
                condition="Recovering from a leg injury"
                poster={require('./img/bigdog.jpg')}
            />

            <Dog
                name="SHIBA"
                icon_name="dog"
                icon_colour="brown"
                title="Small Dog"
                location="Kyoto, Japan"
                condition="Playful and happy"
                poster={require('./img/smalldog.jpg')}
            />
        </ScrollView>
    );
};

export default AllDogs;
