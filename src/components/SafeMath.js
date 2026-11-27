const { useEffect, useRef, Component } = React;

// KaTeX ErrorBoundary to prevent any LaTeX syntax error from crashing React
class MathErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.warn("KaTeX render error caught gracefully:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return <span className="font-mono text-amber-600 bg-amber-50 px-1 rounded text-sm">{this.props.fallbackText}</span>;
    }
    return this.props.children;
  }
}

// Safe Math Formula Renderer Component (never mixes React text children with KaTeX DOM mutations)
function MathFormulaInner({ tex, inline = true, className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!tex) {
      el.textContent = "";
      return;
    }
    if (window.katex) {
      try {
        window.katex.render(String(tex), el, {
          displayMode: !inline,
          throwOnError: false,
        });
      } catch (e) {
        el.textContent = tex;
      }
    } else {
      el.textContent = tex;
    }
  }, [tex, inline]);

  return <span ref={containerRef} className={`font-semibold inline-block ${className}`} />;
}

export function SafeMath({ tex, inline = true, className = "" }) {
  return (
    <MathErrorBoundary fallbackText={tex}>
      <MathFormulaInner tex={tex} inline={inline} className={className} />
    </MathErrorBoundary>
  );
}
