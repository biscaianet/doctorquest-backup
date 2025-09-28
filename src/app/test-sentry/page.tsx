'use client';

import { useState } from 'react';
import * as Sentry from '@sentry/nextjs';

export default function SentryTestPage() {
    const [testResults, setTestResults] = useState([]);

    const addResult = (test, status, message) => {
        setTestResults(prev => [...prev, { test, status, message, timestamp: new Date().toLocaleTimeString() }]);
    };

    const testError = () => {
        try {
            throw new Error('🧪 Teste Sentry - DoctorQuest Error Test');
        } catch (error) {
            Sentry.captureException(error);
            addResult('Error Test', 'success', 'Erro enviado para Sentry');
        }
    };

    const testMessage = () => {
        Sentry.captureMessage('🧪 Teste Sentry - DoctorQuest Message Test', 'info');
        addResult('Message Test', 'success', 'Mensagem enviada para Sentry');
    };

    const testUserContext = () => {
        Sentry.setUser({
            id: 'test-user-123',
            email: 'test@doctorquest.com',
            username: 'TestUser'
        });
        Sentry.setTag('test', 'user-context');
        Sentry.captureMessage('🧪 Teste com contexto de usuário');
        addResult('User Context', 'success', 'Contexto de usuário definido');
    };

    const testPerformance = () => {
        const transaction = Sentry.startTransaction({
            name: 'DoctorQuest Performance Test',
            op: 'test'
        });

        Sentry.getCurrentHub().configureScope(scope => scope.setSpan(transaction));

        setTimeout(() => {
            transaction.finish();
            addResult('Performance', 'success', 'Transação de performance enviada');
        }, 1000);
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1>🛡️ Teste do Sentry - DoctorQuest</h1>

            <div style={{ marginBottom: '2rem' }}>
                <p>Use os botões abaixo para testar diferentes funcionalidades do Sentry:</p>
            </div>

            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
                <button
                    onClick={testError}
                    style={{ padding: '1rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    🚫 Testar Error
                </button>

                <button
                    onClick={testMessage}
                    style={{ padding: '1rem', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    📝 Testar Message
                </button>

                <button
                    onClick={testUserContext}
                    style={{ padding: '1rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    👤 Testar User Context
                </button>

                <button
                    onClick={testPerformance}
                    style={{ padding: '1rem', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    ⚡ Testar Performance
                </button>
            </div>

            {testResults.length > 0 && (
                <div>
                    <h2>📊 Resultados dos Testes</h2>
                    <div style={{ backgroundColor: '#f3f4f6', padding: '1rem', borderRadius: '4px' }}>
                        {testResults.map((result, index) => (
                            <div key={index} style={{ marginBottom: '0.5rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '4px' }}>
                                <strong>{result.test}</strong> -
                                <span style={{ color: result.status === 'success' ? '#10b981' : '#ef4444' }}>
                                    {result.status === 'success' ? ' ✅' : ' ❌'}
                                </span>
                                <br />
                                <small>{result.message} ({result.timestamp})</small>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '4px' }}>
                <h3>📝 Instruções</h3>
                <ol>
                    <li>Execute os testes clicando nos botões</li>
                    <li>Vá para <a href="https://sentry.io" target="_blank" rel="noopener noreferrer">sentry.io</a></li>
                    <li>Verifique se os eventos aparecem em Issues</li>
                    <li>Confirme que o contexto de usuário foi aplicado</li>
                    <li>Verifique transações em Performance</li>
                </ol>
            </div>

            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                <a
                    href="/"
                    style={{ padding: '0.5rem 1rem', backgroundColor: '#6b7280', color: 'white', textDecoration: 'none', borderRadius: '4px' }}
                >
                    ← Voltar ao Dashboard
                </a>
            </div>
        </div>
    );
}