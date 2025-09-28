'use client'

import React, { useEffect } from 'react'

export function ContentProtection({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Desabilitar menu de contexto (clique direito)
    const handleContextMenu = (e: MouseEvent) => {
      if (process.env.NODE_ENV === 'production') {
        e.preventDefault()
        return false
      }
    }

    // Desabilitar seleção de texto em conteúdo sensível
    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement
      if (target?.classList?.contains('protected-content') && process.env.NODE_ENV === 'production') {
        e.preventDefault()
        return false
      }
    }

    // Desabilitar teclas de print screen e atalhos
    const handleKeyDown = (e: KeyboardEvent) => {
      if (process.env.NODE_ENV === 'production') {
        // PrintScreen
        if (e.key === 'PrintScreen') {
          e.preventDefault()
          return false
        }
        // Ctrl/Cmd + A (Select All)
        if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
          const activeElement = document.activeElement as HTMLElement
          if (activeElement?.classList?.contains('protected-content')) {
            e.preventDefault()
            return false
          }
        }
        // Ctrl/Cmd + C (Copy)
        if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
          const selection = window.getSelection()
          if (selection && selection.toString()) {
            const container = selection.anchorNode?.parentElement
            if (container?.classList?.contains('protected-content')) {
              e.preventDefault()
              selection.removeAllRanges()
              return false
            }
          }
        }
        // Ctrl/Cmd + S (Save)
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
          e.preventDefault()
          return false
        }
        // F12 (DevTools)
        if (e.key === 'F12') {
          e.preventDefault()
          return false
        }
        // Ctrl/Cmd + Shift + I (DevTools)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
          e.preventDefault()
          return false
        }
        // Ctrl/Cmd + Shift + C (Inspect)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
          e.preventDefault()
          return false
        }
      }
    }

    // Desabilitar drag de imagens
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'IMG' && process.env.NODE_ENV === 'production') {
        e.preventDefault()
        return false
      }
    }

    // Detectar tentativas de captura de tela (limitado)
    const handleVisibilityChange = () => {
      if (document.hidden && process.env.NODE_ENV === 'production') {
        console.warn('Document visibility changed - possible screenshot attempt')
      }
    }

    // Adicionar marca d'água em prints (CSS)
    if (process.env.NODE_ENV === 'production') {
      const style = document.createElement('style')
      style.innerHTML = `
        @media print {
          body::before {
            content: 'PROPRIEDADE DE DOCTORQUEST - NÃO AUTORIZADO';
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 72px;
            color: rgba(255, 0, 0, 0.3);
            z-index: 9999;
            pointer-events: none;
          }
          .protected-content {
            display: none !important;
          }
        }
      `
      document.head.appendChild(style)
    }

    // Adicionar event listeners
    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('selectstart', handleSelectStart)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('dragstart', handleDragStart)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Desabilitar DevTools em produção (método otimizado - sem setInterval)
    if (process.env.NODE_ENV === 'production') {
      let devToolsOpen = false

      // Usar resize event ao invés de setInterval para melhor performance
      const checkDevTools = () => {
        const threshold = 160
        const isOpen = window.outerHeight - window.innerHeight > threshold ||
                      window.outerWidth - window.innerWidth > threshold

        if (isOpen && !devToolsOpen) {
          devToolsOpen = true
          console.warn('DevTools detectado - proteção ativada')
          // Usar uma abordagem menos agressiva
          document.body.style.filter = 'blur(5px)'
          setTimeout(() => {
            document.body.style.filter = 'none'
            devToolsOpen = false
          }, 1000)
        } else if (!isOpen) {
          devToolsOpen = false
        }
      }

      // Usar eventos ao invés de polling constante
      window.addEventListener('resize', checkDevTools)

      return () => {
        window.removeEventListener('resize', checkDevTools)
        document.removeEventListener('contextmenu', handleContextMenu)
        document.removeEventListener('selectstart', handleSelectStart)
        document.removeEventListener('keydown', handleKeyDown)
        document.removeEventListener('dragstart', handleDragStart)
        document.removeEventListener('visibilitychange', handleVisibilityChange)
      }
    }

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('selectstart', handleSelectStart)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('dragstart', handleDragStart)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return (
    <>
      <style jsx global>{`
        /* Desabilitar seleção de texto globalmente em produção */
        ${process.env.NODE_ENV === 'production' ? `
          .protected-content {
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
            -webkit-touch-callout: none;
            -webkit-user-drag: none;
          }

          .protected-content img {
            -webkit-user-drag: none;
            -khtml-user-drag: none;
            -moz-user-drag: none;
            -o-user-drag: none;
            user-drag: none;
            pointer-events: none;
          }

          /* Adicionar marca d'água sutil */
          .protected-content::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: repeating-linear-gradient(
              45deg,
              transparent,
              transparent 100px,
              rgba(255, 255, 255, 0.02) 100px,
              rgba(255, 255, 255, 0.02) 200px
            );
            pointer-events: none;
            z-index: 1;
          }
        ` : ''}
      `}</style>
      {children}
    </>
  )
}

export function ProtectedContent({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`protected-content ${className}`}>
      {children}
    </div>
  )
}