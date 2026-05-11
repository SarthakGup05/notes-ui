import { BlurView } from 'expo-blur';
import React, { useState, useRef, useCallback } from 'react';
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TouchableWithoutFeedback,
    useColorScheme,
    useWindowDimensions,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const NoteEditorScreen = ({ isDarkMode }: any) => {
    const colorScheme = useColorScheme();
    const { width } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    
    // States
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const bodyInputRef = useRef<TextInput>(null);

    // Theme & Layout Logic
    const isDark = colorScheme === 'dark';
    const isTablet = width >= 768;
    const theme = isDark ? THEME.dark : THEME.light;

    // Handlers
    const handleSave = useCallback(() => {
        console.log('Saving note...', { title, content });
        Keyboard.dismiss();
    }, [title, content]);

    return (
        <View style={[styles.root, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.inner}>
                        
                        {/* CUSTOM FLOATING HEADER */}
                        <View style={[styles.header, isTablet && styles.tabletPadding]}>
                            <Pressable 
                                style={({ pressed }) => [styles.backCircle, { backgroundColor: theme.surface, opacity: pressed ? 0.7 : 1 }]}
                                onPress={() => console.log('Go Back')}
                            >
                                <Feather name="arrow-left" size={22} color={theme.textPrimary} />
                            </Pressable>

                            <Pressable 
                                onPress={handleSave}
                                style={({ pressed }) => [
                                    styles.savePill, 
                                    { backgroundColor: theme.accent, opacity: pressed ? 0.9 : 1 }
                                ]}
                            >
                                <Text style={styles.saveText}>Done</Text>
                            </Pressable>
                        </View>

                        {/* EDITOR AREA */}
                        <View style={[styles.editorBody, isTablet && styles.tabletEditor]}>
                            <View style={styles.metaRow}>
                                <View style={[styles.tag, { backgroundColor: theme.surface }]}>
                                    <Text style={[styles.tagText, { color: theme.textSecondary }]}>PERSONAL</Text>
                                </View>
                                <Text style={[styles.dateText, { color: theme.textSecondary }]}>
                                    Edited 2 mins ago
                                </Text>
                            </View>

                            <TextInput
                                style={[styles.titleInput, { color: theme.textPrimary }]}
                                placeholder="Untitled Note"
                                placeholderTextColor={theme.textSecondary}
                                value={title}
                                onChangeText={setTitle}
                                returnKeyType="next"
                                onSubmitEditing={() => bodyInputRef.current?.focus()}
                                blurOnSubmit={false}
                            />

                            <TextInput
                                ref={bodyInputRef}
                                style={[styles.contentInput, { color: theme.textPrimary }]}
                                placeholder="Start typing..."
                                placeholderTextColor={theme.textSecondary}
                                value={content}
                                onChangeText={setContent}
                                multiline
                                scrollEnabled
                                textAlignVertical="top"
                            />
                        </View>

                        {/* FLOATING TOOLBAR (Appears above keyboard) */}
                        <BlurView 
                            intensity={isDark ? 20 : 40} 
                            tint={isDark ? 'dark' : 'light'} 
                            style={[
                                styles.toolbar, 
                                { 
                                    borderTopColor: theme.border,
                                    paddingBottom: Math.max(insets.bottom, 15)
                                }
                            ]}
                        >
                            <View style={styles.toolbarContent}>
                                <Feather name="image" size={20} color={theme.textSecondary} />
                                <Feather name="list" size={20} color={theme.textSecondary} />
                                <Feather name="type" size={20} color={theme.textSecondary} />
                                <Feather name="share-2" size={20} color={theme.textSecondary} />
                            </View>
                        </BlurView>

                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </View>
    );
};

const THEME = {
    dark: {
        background: '#020617',
        surface: '#1e293b',
        textPrimary: '#f8fafc',
        textSecondary: '#64748b',
        accent: '#3b82f6',
        border: 'rgba(255,255,255,0.1)',
    },
    light: {
        background: '#ffffff',
        surface: '#f1f5f9',
        textPrimary: '#0f172a',
        textSecondary: '#94a3b8',
        accent: '#2563eb',
        border: 'rgba(0,0,0,0.05)',
    }
};

const styles = StyleSheet.create({
    root: { flex: 1 },
    container: { flex: 1 },
    inner: { flex: 1 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    tabletPadding: { paddingHorizontal: 60 },
    backCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    savePill: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    saveText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
    editorBody: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 10,
    },
    tabletEditor: {
        alignSelf: 'center',
        width: '100%',
        maxWidth: 720,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 12,
    },
    tag: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    tagText: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    dateText: {
        fontSize: 12,
        fontWeight: '500',
    },
    titleInput: {
        fontSize: 34,
        fontWeight: '800',
        letterSpacing: -0.5,
        marginBottom: 12,
        paddingVertical: 0,
        paddingHorizontal: 0,
    },
    contentInput: {
        flex: 1,
        fontSize: 18,
        lineHeight: 28,
        fontWeight: '400',
        paddingVertical: 0,
        paddingHorizontal: 0,
        paddingBottom: 40,
    },
    toolbar: {
        paddingTop: 15,
        borderTopWidth: 1,
    },
    toolbarContent: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: 40,
    }
});

export default NoteEditorScreen;