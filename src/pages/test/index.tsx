import React from 'react';
import { Text, useWindowDimensions, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Test = (): React.JSX.Element => {
    const { width: windowWidth, height: windowHeight } = useWindowDimensions();
    const insets = useSafeAreaInsets();

    const availableWidth = windowWidth - insets.left - insets.right;
    const availableHeight = windowHeight - insets.top - insets.bottom;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>📱 窗口尺寸（useWindowDimensions）</Text>
            <Text style={styles.text}>宽度: {windowWidth.toFixed(2)} px</Text>
            <Text style={styles.text}>高度: {windowHeight.toFixed(2)} px</Text>
            <Text style={styles.note}>⚠️ 这是完整屏幕尺寸，未扣除安全区域</Text>

            <Text style={styles.title}>🛡️ 安全区域 Insets</Text>
            <Text style={styles.text}>顶部: {insets.top.toFixed(2)} px</Text>
            <Text style={styles.text}>底部: {insets.bottom.toFixed(2)} px</Text>
            <Text style={styles.text}>左侧: {insets.left.toFixed(2)} px</Text>
            <Text style={styles.text}>右侧: {insets.right.toFixed(2)} px</Text>

            <Text style={styles.title}>✅ SafeAreaView 内的可用尺寸</Text>
            <Text style={styles.text}>可用宽度: {availableWidth.toFixed(2)} px</Text>
            <Text style={styles.text}>可用高度: {availableHeight.toFixed(2)} px</Text>
            <Text style={styles.note}>✅ SafeAreaView 会自动应用 padding，内容被限制在安全区域内</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 16,
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
        marginBottom: 8,
    },
    text: {
        fontSize: 16,
        color: '#666',
        marginVertical: 4,
    },
    note: {
        fontSize: 14,
        color: '#999',
        fontStyle: 'italic',
        marginTop: 4,
    },
    controlSection: {
        marginVertical: 12,
        padding: 12,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
    },
    button: {
        backgroundColor: '#6200ee',
        padding: 12,
        borderRadius: 8,
        marginVertical: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
});

export default Test;