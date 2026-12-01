export const id = 296;
export const ids = [296];
export const modules = {
  42811: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix,
      h: () => ox,
      l: () => tx,
      m: () => Xx,
      p: () => Sx,
      t: () => Jx,
      w: () => Dx
    });
    var rx = Ox(41066),
      Kx = Ox(42819);

    function hx(xx, Hx, Ox, rx) {
      switch (Hx) {
        case 5120: {
          let Hx = xx.getInt8(Ox);
          return rx && (Hx = Math.max(Hx / 127, -1)), Hx
        }
        case 5121: {
          let Hx = xx.getUint8(Ox);
          return rx && (Hx /= 255), Hx
        }
        case 5122: {
          let Hx = xx.getInt16(Ox, !0);
          return rx && (Hx = Math.max(Hx / 32767, -1)), Hx
        }
        case 5123: {
          let Hx = xx.getUint16(Ox, !0);
          return rx && (Hx /= 65535), Hx
        }
        case 5131:
          return (0, Kx.e)(xx.getUint16(Ox, !0));
        case 5124:
          return xx.getInt32(Ox, !0);
        case 5125:
          return xx.getUint32(Ox, !0);
        case 5126:
          return xx.getFloat32(Ox, !0);
        default:
          throw new Error(`Invalid component type ${Hx}`)
      }
    }

    function cx(xx, Hx, Ox, rx, hx) {
      switch (Hx) {
        case 5120:
          rx && (hx = Math.round(127 * hx)), xx.setInt8(Ox, hx);
          break;
        case 5121:
          rx && (hx = Math.round(255 * hx)), xx.setUint8(Ox, hx);
          break;
        case 5122:
          rx && (hx = Math.round(32767 * hx)), xx.setInt16(Ox, hx, !0);
          break;
        case 5123:
          rx && (hx = Math.round(65535 * hx)), xx.setUint16(Ox, hx, !0);
          break;
        case 5131:
          xx.setUint16(Ox, (0, Kx.l)(hx), !0);
          break;
        case 5124:
          xx.setInt32(Ox, hx, !0);
          break;
        case 5125:
          xx.setUint32(Ox, hx, !0);
          break;
        case 5126:
          xx.setFloat32(Ox, hx, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Hx}`)
      }
    }

    function Jx(xx) {
      switch (xx) {
        case 5120:
        case 5121:
          return 1;
        case 5122:
        case 5123:
        case 5131:
          return 2;
        case 5124:
        case 5125:
        case 5126:
          return 4;
        default:
          throw new Error(`Invalid type '${xx}'`)
      }
    }

    function tx(xx, Hx, Ox, rx, Kx, tx, Sx, Dx) {
      const ox = new Array(rx),
        ix = new Array(rx);
      if (xx instanceof Array) {
        let Kx = Hx / 4;
        const hx = Ox / 4;
        for (let Hx = 0; Hx < tx; Hx += rx) {
          for (let Hx = 0; Hx < rx; Hx++) ox[Hx] = ix[Hx] = xx[Kx + Hx];
          Dx(ix, Hx);
          for (let Hx = 0; Hx < rx; Hx++) ox[Hx] !== ix[Hx] && (xx[Kx + Hx] = ix[Hx]);
          Kx += hx
        }
      } else {
        const Xx = ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
          Ix = Jx(Kx);
        for (let xx = 0; xx < tx; xx += rx) {
          for (let xx = 0, Ox = Hx; xx < rx; xx++, Ox += Ix) ox[xx] = ix[xx] = hx(Xx, Kx, Ox, Sx);
          Dx(ix, xx);
          for (let xx = 0, Ox = Hx; xx < rx; xx++, Ox += Ix) ox[xx] !== ix[xx] && cx(Xx, Kx, Ox, Sx, ix[xx]);
          Hx += Ox
        }
      }
    }

    function Sx(xx, Hx, Ox, Kx, hx, cx, Sx, Dx) {
      const ox = Hx * Jx(Ox),
        ix = Sx * Hx;
      if (5126 !== Ox || hx !== ox) {
        const rx = new Float32Array(ix);
        return tx(xx, Kx, hx, Hx, Ox, ix, cx, ((xx, Ox) => {
          for (let Kx = 0; Kx < Hx; Kx++) rx[Ox + Kx] = xx[Kx]
        })), rx
      }
      if (!(xx instanceof Array || xx instanceof Float32Array) || 0 !== Kx || xx.length !== ix) {
        if (xx instanceof Array) {
          const Hx = Kx / 4;
          return xx.slice(Hx, Hx + ix)
        }
        if (ArrayBuffer.isView(xx)) {
          const Hx = xx.byteOffset + Kx;
          return 0 !== (3 & Hx) && (rx.d.Warn("Float array must be aligned to 4-bytes border"), Dx = !0), Dx ? new Float32Array(xx.buffer.slice(Hx, Hx + ix * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(xx.buffer, Hx, ix)
        }
        return new Float32Array(xx, Kx, ix)
      }
      return Dx ? xx.slice() : xx
    }

    function Dx(xx, Hx, Ox, Kx, hx, cx, Sx) {
      const Dx = Jx(Ox),
        ox = function(xx) {
          switch (xx) {
            case 5120:
              return Int8Array;
            case 5121:
              return Uint8Array;
            case 5122:
              return Int16Array;
            case 5123:
            case 5131:
              return Uint16Array;
            case 5124:
              return Int32Array;
            case 5125:
              return Uint32Array;
            case 5126:
              return Float32Array;
            default:
              throw new Error(`Invalid component type '${xx}'`)
          }
        }(Ox),
        ix = cx * Hx;
      if (Array.isArray(xx)) {
        if (0 !== (3 & Kx) || 0 !== (3 & hx)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const rx = Kx / 4,
          Jx = hx / 4;
        if (rx + (cx - 1) * Jx + Hx > xx.length) throw new Error("Last accessed index is out of bounds.");
        if (Jx < Hx) throw new Error("Data stride cannot be smaller than the component size.");
        if (Jx !== Hx) {
          const rx = new ox(ix);
          return tx(xx, Kx, hx, Hx, Ox, ix, !1, ((xx, Ox) => {
            for (let Kx = 0; Kx < Hx; Kx++) rx[Ox + Kx] = xx[Kx]
          })), rx
        }
        return new ox(xx.slice(rx, rx + ix))
      }
      let Xx, Ix = Kx;
      ArrayBuffer.isView(xx) ? (Xx = xx.buffer, Ix += xx.byteOffset) : Xx = xx;
      if (Ix + (cx - 1) * hx + Hx * Dx > Xx.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const jx = Hx * Dx;
      if (hx < jx) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (hx !== jx) {
        const xx = new ox(ix),
          Ox = new Uint8Array(Xx, Ix),
          rx = new Uint8Array(xx.buffer),
          Kx = Hx * Dx;
        for (let Hx = 0, Jx = 0, tx = 0; Hx < cx; Hx++, Jx += hx, tx += Kx) rx.set(Ox.subarray(Jx, Jx + Kx), tx);
        return xx
      }
      return 1 !== Dx && 0 !== (Ix & Dx - 1) && (rx.d.Warn("Array must be aligned to border of element size. Data will be copied."), Sx = !0), Sx ? new ox(Xx.slice(Ix, Ix + ix * Dx)) : new ox(Xx, Ix, ix)
    }

    function ox(xx, Hx, Ox, Kx, hx, cx, Sx, Dx) {
      const ox = Hx * Jx(Ox),
        ix = Sx * Hx;
      if (Dx.length !== ix) throw new Error("Output length is not valid");
      if (5126 === Ox && hx === ox)
        if (xx instanceof Array) {
          const Hx = Kx / 4;
          Dx.set(xx, Hx)
        } else if (ArrayBuffer.isView(xx)) {
        const Hx = xx.byteOffset + Kx;
        if (0 !== (3 & Hx)) return rx.d.Warn("Float array must be aligned to 4-bytes border"), void Dx.set(new Float32Array(xx.buffer.slice(Hx, Hx + ix * Float32Array.BYTES_PER_ELEMENT)));
        const Ox = new Float32Array(xx.buffer, Hx, ix);
        Dx.set(Ox)
      } else {
        const Hx = new Float32Array(xx, Kx, ix);
        Dx.set(Hx)
      } else tx(xx, Kx, hx, Hx, Ox, ix, cx, ((xx, Ox) => {
        for (let rx = 0; rx < Hx; rx++) Dx[Ox + rx] = xx[rx]
      }))
    }

    function ix(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(xx)) {
        for (let Kx = 0; Kx < Hx; Kx++)
          if (xx[Ox + Kx] - rx > 65535) return !0;
        return !1
      }
      return 4 === xx.BYTES_PER_ELEMENT
    }

    function Xx(xx) {
      const Hx = xx.buffer;
      if (Hx instanceof ArrayBuffer) return xx;
      const Ox = new ArrayBuffer(xx.byteLength);
      return new Uint8Array(Ox).set(new Uint8Array(Hx, xx.byteOffset, xx.byteLength)), Ox
    }
  },
  42602: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Yx,
      g: () => zx,
      j: () => Wx,
      i: () => Qx,
      l: () => mx
    });
    class rx {
      constructor() {
        this.children = []
      }
      isValid(xx) {
        return !0
      }
      process(xx, Hx, Ox) {
        let rx = "";
        if (this.line) {
          let Ox = this.line;
          const Kx = Hx.processor;
          if (Kx) {
            Kx.lineProcessor && (Ox = Kx.lineProcessor(Ox, Hx.isFragment, Hx.processingContext));
            const rx = Hx.processor?.attributeKeywordName ?? "attribute",
              hx = Hx.isFragment && Hx.processor?.varyingFragmentKeywordName ? Hx.processor?.varyingFragmentKeywordName : !Hx.isFragment && Hx.processor?.varyingVertexKeywordName ? Hx.processor?.varyingVertexKeywordName : "varying";
            if (!Hx.isFragment && Kx.attributeProcessor && this.line.startsWith(rx)) Ox = Kx.attributeProcessor(this.line, xx, Hx.processingContext);
            else if (Kx.varyingProcessor && (Kx.varyingCheck?.(this.line, Hx.isFragment) || !Kx.varyingCheck && this.line.startsWith(hx))) Ox = Kx.varyingProcessor(this.line, Hx.isFragment, xx, Hx.processingContext);
            else if (Kx.uniformProcessor && Kx.uniformRegexp && Kx.uniformRegexp.test(this.line)) Hx.lookForClosingBracketForUniformBuffer || (Ox = Kx.uniformProcessor(this.line, Hx.isFragment, xx, Hx.processingContext));
            else if (Kx.uniformBufferProcessor && Kx.uniformBufferRegexp && Kx.uniformBufferRegexp.test(this.line)) Hx.lookForClosingBracketForUniformBuffer || (Ox = Kx.uniformBufferProcessor(this.line, Hx.isFragment, Hx.processingContext), Hx.lookForClosingBracketForUniformBuffer = !0);
            else if (Kx.textureProcessor && Kx.textureRegexp && Kx.textureRegexp.test(this.line)) Ox = Kx.textureProcessor(this.line, Hx.isFragment, xx, Hx.processingContext);
            else if ((Kx.uniformProcessor || Kx.uniformBufferProcessor) && this.line.startsWith("uniform") && !Hx.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Kx.uniformProcessor && (Ox = Kx.uniformProcessor(this.line, Hx.isFragment, xx, Hx.processingContext)) : Kx.uniformBufferProcessor && (Ox = Kx.uniformBufferProcessor(this.line, Hx.isFragment, Hx.processingContext), Hx.lookForClosingBracketForUniformBuffer = !0)
            }
            Hx.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Hx.lookForClosingBracketForUniformBuffer = !1, Kx.endOfUniformBufferProcessor && (Ox = Kx.endOfUniformBufferProcessor(this.line, Hx.isFragment, Hx.processingContext)))
          }
          rx += Ox + "\n"
        }
        for (const Kx of this.children) rx += Kx.process(xx, Hx, Ox);
        return this.additionalDefineKey && (xx[this.additionalDefineKey] = this.additionalDefineValue || "true", Ox[this.additionalDefineKey] = xx[this.additionalDefineKey]), rx
      }
    }
    class Kx {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(xx) {
        this._lines.length = 0;
        for (const Hx of xx) {
          if (!Hx || "\r" === Hx) continue;
          if ("#" === Hx[0]) {
            this._lines.push(Hx);
            continue
          }
          const xx = Hx.trim();
          if (!xx) continue;
          if (xx.startsWith("//")) {
            this._lines.push(Hx);
            continue
          }
          const Ox = xx.indexOf(";");
          if (-1 === Ox) this._lines.push(xx);
          else if (Ox === xx.length - 1) xx.length > 1 && this._lines.push(xx);
          else {
            const xx = Hx.split(";");
            for (let Hx = 0; Hx < xx.length; Hx++) {
              let Ox = xx[Hx];
              Ox && (Ox = Ox.trim(), Ox && this._lines.push(Ox + (Hx !== xx.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class hx extends rx {
      process(xx, Hx, Ox) {
        for (let rx = 0; rx < this.children.length; rx++) {
          const Kx = this.children[rx];
          if (Kx.isValid(xx)) return Kx.process(xx, Hx, Ox)
        }
        return ""
      }
    }
    class cx extends rx {
      isValid(xx) {
        return this.testExpression.isTrue(xx)
      }
    }
    class Jx {
      isTrue(xx) {
        return !0
      }
      static postfixToInfix(xx) {
        const Hx = [];
        for (const Ox of xx)
          if (void 0 === Jx._OperatorPriority[Ox]) Hx.push(Ox);
          else {
            const xx = Hx[Hx.length - 1],
              rx = Hx[Hx.length - 2];
            Hx.length -= 2, Hx.push(`(${rx}${Ox}${xx})`)
          } return Hx[Hx.length - 1]
      }
      static infixToPostfix(xx) {
        const Hx = Jx._InfixToPostfixCache.get(xx);
        if (Hx) return Hx.accessTime = Date.now(), Hx.result;
        if (!xx.includes("&&") && !xx.includes("||") && !xx.includes(")") && !xx.includes("(")) return [xx];
        const Ox = [];
        let rx = -1;
        const Kx = () => {
            Dx = Dx.trim(), "" !== Dx && (Ox.push(Dx), Dx = "")
          },
          hx = xx => {
            rx < Jx._Stack.length - 1 && (Jx._Stack[++rx] = xx)
          },
          cx = () => Jx._Stack[rx],
          tx = () => -1 === rx ? "!!INVALID EXPRESSION!!" : Jx._Stack[rx--];
        let Sx = 0,
          Dx = "";
        for (; Sx < xx.length;) {
          const Hx = xx.charAt(Sx),
            ox = Sx < xx.length - 1 ? xx.substring(Sx, 2 + Sx) : "";
          if ("(" === Hx) Dx = "", hx(Hx);
          else if (")" === Hx) {
            for (Kx(); - 1 !== rx && "(" !== cx();) Ox.push(tx());
            tx()
          } else if (Jx._OperatorPriority[ox] > 1) {
            for (Kx(); - 1 !== rx && Jx._OperatorPriority[cx()] >= Jx._OperatorPriority[ox];) Ox.push(tx());
            hx(ox), Sx++
          } else Dx += Hx;
          Sx++
        }
        for (Kx(); - 1 !== rx;) "(" === cx() ? tx() : Ox.push(tx());
        return Jx._InfixToPostfixCache.size >= Jx.InfixToPostfixCacheLimitSize && Jx.ClearCache(), Jx._InfixToPostfixCache.set(xx, {
          result: Ox,
          accessTime: Date.now()
        }), Ox
      }
      static ClearCache() {
        const xx = Array.from(Jx._InfixToPostfixCache.entries()).sort(((xx, Hx) => xx[1].accessTime - Hx[1].accessTime));
        for (let Hx = 0; Hx < Jx.InfixToPostfixCacheCleanupSize; Hx++) Jx._InfixToPostfixCache.delete(xx[Hx][0])
      }
    }
    Jx.InfixToPostfixCacheLimitSize = 5e4, Jx.InfixToPostfixCacheCleanupSize = 25e3, Jx._InfixToPostfixCache = new Map, Jx._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Jx._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class tx extends Jx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = xx, this.not = Hx
      }
      isTrue(xx) {
        let Hx = void 0 !== xx[this.define];
        return this.not && (Hx = !Hx), Hx
      }
    }
    class Sx extends Jx {
      isTrue(xx) {
        return this.leftOperand.isTrue(xx) || this.rightOperand.isTrue(xx)
      }
    }
    class Dx extends Jx {
      isTrue(xx) {
        return this.leftOperand.isTrue(xx) && this.rightOperand.isTrue(xx)
      }
    }
    class ox extends Jx {
      constructor(xx, Hx, Ox) {
        super(), this.define = xx, this.operand = Hx, this.testValue = Ox
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(xx) {
        let Hx = !1;
        const Ox = parseInt(void 0 != xx[this.define] ? xx[this.define] : this.define),
          rx = parseInt(void 0 != xx[this.testValue] ? xx[this.testValue] : this.testValue);
        if (isNaN(Ox) || isNaN(rx)) return !1;
        switch (this.operand) {
          case ">":
            Hx = Ox > rx;
            break;
          case "<":
            Hx = Ox < rx;
            break;
          case "<=":
            Hx = Ox <= rx;
            break;
          case ">=":
            Hx = Ox >= rx;
            break;
          case "==":
            Hx = Ox === rx;
            break;
          case "!=":
            Hx = Ox !== rx
        }
        return Hx
      }
    }
    var ix = Ox(42595),
      Xx = Ox(42590);
    const Ix = /defined\s*?\((.+?)\)/g,
      jx = /defined\s*?\[(.+?)\]/g,
      Nx = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      Ax = /__decl__/,
      fx = /light\{X\}.(\w*)/g,
      Tx = /\{X\}/g,
      ax = [],
      Px = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function zx(xx) {
      xx.processor && xx.processor.initializeShaders && xx.processor.initializeShaders(xx.processingContext)
    }

    function Wx(xx, Hx, Ox, rx) {
      Hx.processor?.preProcessShaderCode && (xx = Hx.processor.preProcessShaderCode(xx, Hx.isFragment)), Qx(xx, Hx, (xx => {
        Hx.processCodeAfterIncludes && (xx = Hx.processCodeAfterIncludes(Hx.isFragment ? "fragment" : "vertex", xx, Hx.defines));
        const Kx = function(xx, Hx, Ox) {
          let rx = function(xx, Hx) {
            if (Hx.processor?.noPrecision) return xx;
            const Ox = Hx.shouldUseHighPrecisionShader; - 1 === xx.indexOf("precision highp float") ? xx = Ox ? "precision highp float;\n" + xx : "precision mediump float;\n" + xx : Ox || (xx = xx.replace("precision highp float", "precision mediump float"));
            return xx
          }(xx, Hx);
          if (!Hx.processor) return rx;
          if (0 === Hx.processor.shaderLanguage && -1 !== rx.indexOf("#version 3") && (rx = rx.replace("#version 300 es", ""), !Hx.processor.parseGLES3)) return rx;
          const Kx = Hx.defines,
            hx = Mx(Hx, Ox);
          Hx.processor.preProcessor && (rx = Hx.processor.preProcessor(rx, Kx, hx, Hx.isFragment, Hx.processingContext));
          const cx = {};
          rx = bx(rx, hx, Hx, cx), Hx.processor.postProcessor && (rx = Hx.processor.postProcessor(rx, Kx, Hx.isFragment, Hx.processingContext, Ox ? {
            drawBuffersExtensionDisabled: !Ox.getCaps().drawBuffersExtension
          } : {}, hx, cx));
          Ox?._features.needShaderCodeInlining && (rx = Ox.inlineShaderCode(rx));
          return rx
        }(xx, Hx, rx);
        Ox(Kx, xx)
      }))
    }

    function Yx(xx, Hx, Ox) {
      return Ox.processor && Ox.processor.finalizeShaders ? Ox.processor.finalizeShaders(xx, Hx, Ox.processingContext) : {
        vertexCode: xx,
        fragmentCode: Hx
      }
    }

    function Fx(xx) {
      const Hx = /defined\((.+)\)/.exec(xx);
      if (Hx && Hx.length) return new tx(Hx[1].trim(), "!" === xx[0]);
      const Ox = ["==", "!=", ">=", "<=", "<", ">"];
      let rx = "",
        Kx = 0;
      for (rx of Ox)
        if (Kx = xx.indexOf(rx), Kx > -1) break;
      if (-1 === Kx) return new tx(xx);
      const hx = xx.substring(0, Kx).trim(),
        cx = xx.substring(Kx + rx.length).trim();
      return new ox(hx, rx, cx)
    }

    function ux(xx, Hx) {
      const Ox = new cx,
        rx = xx.substring(0, Hx);
      let Kx = xx.substring(Hx);
      return Kx = Kx.substring(0, (Kx.indexOf("//") + 1 || Kx.length + 1) - 1).trim(), Ox.testExpression = "#ifdef" === rx ? new tx(Kx) : "#ifndef" === rx ? new tx(Kx, !0) : function(xx) {
        xx = xx.replace(Ix, "defined[$1]");
        const Hx = Jx.infixToPostfix(xx),
          Ox = [];
        for (const Kx of Hx)
          if ("||" !== Kx && "&&" !== Kx) Ox.push(Kx);
          else if (Ox.length >= 2) {
          let xx = Ox[Ox.length - 1],
            Hx = Ox[Ox.length - 2];
          Ox.length -= 2;
          const rx = "&&" == Kx ? new Dx : new Sx;
          "string" === typeof xx && (xx = xx.replace(jx, "defined($1)")), "string" === typeof Hx && (Hx = Hx.replace(jx, "defined($1)")), rx.leftOperand = "string" === typeof Hx ? Fx(Hx) : Hx, rx.rightOperand = "string" === typeof xx ? Fx(xx) : xx, Ox.push(rx)
        }
        let rx = Ox[Ox.length - 1];
        return "string" === typeof rx && (rx = rx.replace(jx, "defined($1)")), "string" === typeof rx ? Fx(rx) : rx
      }(Kx), Ox
    }

    function dx(xx, Hx, Ox, Kx) {
      let hx;
      for (; Gx(xx, Ox, Kx);) {
        hx = xx.currentLine;
        const cx = hx.substring(0, 5).toLowerCase();
        if ("#else" === cx) {
          const Ox = new rx;
          return Hx.children.push(Ox), void Gx(xx, Ox, Kx)
        }
        if ("#elif" === cx) {
          const xx = ux(hx, 5);
          Hx.children.push(xx), Ox = xx
        }
      }
    }

    function Gx(xx, Hx, Ox) {
      for (; xx.canRead;) {
        xx.lineIndex++;
        const Kx = xx.currentLine;
        if (Kx.indexOf("#") >= 0) {
          const rx = Px.exec(Kx);
          if (rx && rx.length) {
            switch (rx[0]) {
              case "#ifdef": {
                const rx = new hx;
                Hx.children.push(rx);
                const cx = ux(Kx, 6);
                rx.children.push(cx), dx(xx, rx, cx, Ox);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const rx = new hx;
                Hx.children.push(rx);
                const cx = ux(Kx, 7);
                rx.children.push(cx), dx(xx, rx, cx, Ox);
                break
              }
              case "#if": {
                const rx = new hx,
                  cx = ux(Kx, 3);
                Hx.children.push(rx), rx.children.push(cx), dx(xx, rx, cx, Ox);
                break
              }
            }
            continue
          }
        }
        const cx = new rx;
        if (cx.line = Kx, Hx.children.push(cx), "#" === Kx[0] && "d" === Kx[1]) {
          const xx = Kx.replace(";", "").split(" ");
          cx.additionalDefineKey = xx[1], 3 === xx.length && (cx.additionalDefineValue = xx[2])
        }
      }
      return !1
    }

    function bx(xx, Hx, Ox, hx) {
      const cx = new rx,
        Jx = new Kx;
      return Jx.lineIndex = -1, Jx.lines = xx.split("\n"), Gx(Jx, cx, hx), cx.process(Hx, Ox, hx)
    }

    function Mx(xx, Hx) {
      const Ox = xx.defines,
        rx = {};
      for (const Kx of Ox) {
        const xx = Kx.replace("#define", "").replace(";", "").trim().split(" ");
        rx[xx[0]] = xx.length > 1 ? xx[1] : ""
      }
      return 0 === xx.processor?.shaderLanguage && (rx.GL_ES = "true"), rx.__VERSION__ = xx.version, rx[xx.platformName] = "true", (0, Xx.k)(rx, Hx?.isNDCHalfZRange, Hx?.hhx, Hx?.useExactSrgbConversions), rx
    }

    function Qx(xx, Hx, Ox) {
      let rx;
      for (ax.length = 0; null !== (rx = Nx.exec(xx));) ax.push(rx);
      let Kx = [xx],
        hx = !1;
      for (const Jx of ax) {
        let xx = Jx[1];
        if (-1 !== xx.indexOf("__decl__") && (xx = xx.replace(Ax, ""), Hx.supportsUniformBuffers && (xx = xx.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), xx += "Declaration"), !Hx.includesShadersStore[xx]) {
          const rx = Hx.shadersRepository + "ShadersInclude/" + xx + ".fx";
          return void mx.loadFile(rx, (rx => {
            Hx.includesShadersStore[xx] = rx, Qx(Kx.join(""), Hx, Ox)
          }))
        } {
          let Ox = Hx.includesShadersStore[xx];
          if (Jx[2]) {
            const xx = Jx[3].split(",");
            for (let Hx = 0; Hx < xx.length; Hx += 2) {
              const rx = new RegExp(xx[Hx], "g"),
                Kx = xx[Hx + 1];
              Ox = Ox.replace(rx, Kx)
            }
          }
          if (Jx[4]) {
            const xx = Jx[5];
            if (-1 !== xx.indexOf("..")) {
              const rx = xx.split(".."),
                Kx = parseInt(rx[0]);
              let hx = parseInt(rx[1]),
                cx = Ox.slice(0);
              Ox = "", isNaN(hx) && (hx = Hx.indexParameters[rx[1]]);
              for (let xx = Kx; xx < hx; xx++) Hx.supportsUniformBuffers || (cx = cx.replace(fx, ((xx, Hx) => Hx + "{X}"))), Ox += cx.replace(Tx, xx.toString()) + "\n"
            } else Hx.supportsUniformBuffers || (Ox = Ox.replace(fx, ((xx, Hx) => Hx + "{X}"))), Ox = Ox.replace(Tx, xx)
          }
          const rx = [];
          for (const xx of Kx) {
            const Hx = xx.split(Jx[0]);
            for (let xx = 0; xx < Hx.length - 1; xx++) rx.push(Hx[xx]), rx.push(Ox);
            rx.push(Hx[Hx.length - 1])
          }
          Kx = rx, hx = hx || Ox.indexOf("#include<") >= 0 || Ox.indexOf("#include <") >= 0
        }
      }
      ax.length = 0;
      const cx = Kx.join("");
      hx ? Qx(cx.toString(), Hx, Ox) : Ox(cx)
    }
    const mx = {
      loadFile: (xx, Hx, Ox, rx, Kx, hx) => {
        throw (0, ix.k)("FileTools")
      }
    }
  },
  42590: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      i: () => hx,
      k: () => Jx,
      o: () => cx,
      r: () => tx
    });
    var rx = Ox(42595);
    const Kx = {};

    function hx(xx, Hx) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Hx ? Hx + "\n" : "") + xx
    }

    function cx(xx, Hx, Ox, hx, cx, Jx, tx) {
      const Sx = tx || Kx.loadFile;
      if (!Sx) throw (0, rx.k)("FileTools");
      return Sx(xx, Hx, Ox, hx, cx, Jx)
    }

    function Jx(xx, Hx, Ox, rx) {
      if (xx) return Hx ? xx.IS_NDC_HALF_ZRANGE = "" : delete xx.IS_NDC_HALF_ZRANGE, Ox ? xx.USE_REVERSE_DEPTHBUFFER = "" : delete xx.USE_REVERSE_DEPTHBUFFER, void(rx ? xx.USE_EXACT_SRGB_CONVERSIONS = "" : delete xx.USE_EXACT_SRGB_CONVERSIONS);
      {
        let xx = "";
        return Hx && (xx += "#define IS_NDC_HALF_ZRANGE"), Ox && (xx && (xx += "\n"), xx += "#define USE_REVERSE_DEPTHBUFFER"), rx && (xx && (xx += "\n"), xx += "#define USE_EXACT_SRGB_CONVERSIONS"), xx
      }
    }

    function tx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 ? arguments[3] : void 0;
      switch (xx) {
        case 3: {
          const xx = new Int8Array(Hx);
          return rx && xx.set(new Int8Array(rx)), xx
        }
        case 0: {
          const xx = new Uint8Array(Hx);
          return rx && xx.set(new Uint8Array(rx)), xx
        }
        case 4: {
          const xx = "number" !== typeof Hx ? new Int16Array(Hx) : new Int16Array(Ox ? Hx / 2 : Hx);
          return rx && xx.set(new Int16Array(rx)), xx
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const xx = "number" !== typeof Hx ? new Uint16Array(Hx) : new Uint16Array(Ox ? Hx / 2 : Hx);
          return rx && xx.set(new Uint16Array(rx)), xx
        }
        case 6: {
          const xx = "number" !== typeof Hx ? new Int32Array(Hx) : new Int32Array(Ox ? Hx / 4 : Hx);
          return rx && xx.set(new Int32Array(rx)), xx
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const xx = "number" !== typeof Hx ? new Uint32Array(Hx) : new Uint32Array(Ox ? Hx / 4 : Hx);
          return rx && xx.set(new Uint32Array(rx)), xx
        }
        case 1: {
          const xx = "number" !== typeof Hx ? new Float32Array(Hx) : new Float32Array(Ox ? Hx / 4 : Hx);
          return rx && xx.set(new Float32Array(rx)), xx
        }
      }
      const Kx = new Uint8Array(Hx);
      return rx && Kx.set(new Uint8Array(rx)), Kx
    }
  },
  42595: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      f: () => Dx,
      j: () => tx,
      k: () => Kx
    });
    const rx = {};

    function Kx(xx) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !rx[xx]) return rx[xx] = !0, `${xx} needs to be imported before as it contains a side-effect required by your code.`
    }
    const hx = {};
    let cx = !1,
      Jx = 0;

    function tx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rx = function() {
        if ((Ox || cx) && 0 === Jx) {
          const Ox = `${xx}.${Hx}`;
          hx[Ox] || (hx[Ox] = !0, console.warn(`[Babylon.js] ${Ox}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return rx.__isSideEffectStub = !0, rx
    }

    function Sx(xx) {
      return !!xx && !xx.__isSideEffectStub
    }

    function Dx(xx, Hx) {
      return {
        get() {},
        set(xx) {
          Object.defineProperty(this, Hx, {
            value: xx,
            writable: !0,
            configurable: !0,
            enumerable: !0
          })
        },
        configurable: !0,
        enumerable: !0
      }
    }
  },
  42579: (xx, Hx, Ox) => {
    function rx() {
      return "undefined" !== typeof window
    }

    function Kx() {
      return "undefined" !== typeof navigator
    }

    function hx() {
      return "undefined" !== typeof document
    }

    function cx(xx) {
      let Hx = "",
        Ox = xx.firstChild;
      for (; Ox;) 3 === Ox.nodeType && (Hx += Ox.textContent), Ox = Ox.nextSibling;
      return Hx
    }
    Ox.d(Hx, {
      c: () => cx,
      d: () => hx,
      e: () => Kx,
      g: () => rx
    })
  },
  42795: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      h: () => Kx,
      j: () => hx
    });
    class rx extends Error {}
    rx._setPrototypeOf = Object.setPrototypeOf || ((xx, Hx) => (xx.__proto__ = Hx, xx));
    const Kx = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class hx extends rx {
      constructor(xx, Hx, Ox) {
        super(xx), this.errorCode = Hx, this.innerError = Ox, this.name = "RuntimeError", rx._setPrototypeOf(this, hx.prototype)
      }
    }
  },
  42780: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Mx,
      f: () => Tx,
      h: () => ux,
      l: () => Gx,
      m: () => Yx,
      p: () => zx,
      s: () => Wx,
      u: () => lx,
      w: () => Fx,
      A: () => ax
    });
    var rx = Ox(42788),
      Kx = Ox(42579),
      hx = Ox(39463);
    class cx {}
    cx.FilesToLoad = {};
    var Jx = Ox(42795),
      tx = Ox(42804),
      Sx = Ox(39456),
      Dx = Ox(42590),
      ox = Ox(42602),
      ix = Ox(41066),
      Xx = Ox(42610),
      Ix = Ox(42811);
    const jx = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Nx extends Jx.j {
      constructor(xx, Hx) {
        super(xx, Jx.h.LoadFileError), this.name = "LoadFileError", Jx.e._setPrototypeOf(this, Nx.prototype), Hx instanceof rx.c ? this.request = Hx : this.file = Hx
      }
    }
    class Ax extends Jx.j {
      constructor(xx, Hx) {
        super(xx, Jx.h.RequestFileError), this.request = Hx, this.name = "RequestFileError", Jx.e._setPrototypeOf(this, Ax.prototype)
      }
    }
    class fx extends Jx.j {
      constructor(xx, Hx) {
        super(xx, Jx.h.ReadFileError), this.file = Hx, this.name = "ReadFileError", Jx.e._setPrototypeOf(this, fx.prototype)
      }
    }
    const Tx = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (Ox, rx, Kx) => 0 !== rx.status || Kx >= xx || -1 !== Ox.indexOf("file:") ? -1 : Math.pow(2, Kx) * Hx
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: xx => xx,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: xx => xx,
        CleanUrl: xx => xx = xx.replace(/#/gm, "%23")
      },
      ax = (xx, Hx) => {
        if ((!xx || 0 !== xx.indexOf("data:")) && Tx.CorsBehavior)
          if ("string" === typeof Tx.CorsBehavior || Tx.CorsBehavior instanceof String) Hx.crossOrigin = Tx.CorsBehavior;
          else {
            const Ox = Tx.CorsBehavior(xx);
            Ox && (Hx.crossOrigin = Ox)
          }
      },
      Px = {
        getRequiredSize: null
      },
      zx = function(xx, Hx, Ox, Kx) {
        let hx, Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          Dx = arguments.length > 5 ? arguments[5] : void 0,
          ox = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Sx.c.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !ox?._features.forceBitmapOverHTMLImageElement) return Ox("LoadImage is only supported in web or BabylonNative environments."), null;
        if (ox?._features.forceBitmapOverHTMLImageElement && "string" !== typeof xx && "undefined" !== typeof Blob) {
          let rx;
          if (xx instanceof Blob) rx = xx;
          else {
            const Hx = xx instanceof ArrayBuffer ? xx : (0, Ix.m)(xx);
            rx = new Blob([Hx], {
              type: Jx
            })
          }
          return ox.createImageBitmap(rx, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Dx
          }).then(Hx).catch((Hx => {
            Ox && Ox("Error while trying to load image: " + xx, Hx)
          })), null
        }
        let ix = !1;
        if (xx instanceof ArrayBuffer || ArrayBuffer.isView(xx))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Hx;
            Hx = xx instanceof ArrayBuffer ? xx : (0, Ix.m)(xx), hx = URL.createObjectURL(new Blob([Hx], {
              type: Jx
            })), ix = !0
          } else hx = `data:${Jx};base64,` + (0, tx.i)(xx);
        else xx instanceof Blob ? (hx = URL.createObjectURL(xx), ix = !0) : (hx = Tx.CleanUrl(xx), hx = Tx.PreprocessUrl(hx));
        const Xx = Hx => {
          if (Ox) {
            const rx = hx || xx.toString();
            Ox(`Error while trying to load image: ${0===rx.indexOf("http")||rx.length<=128?rx:rx.slice(0,128)+"..."}`, Hx)
          }
        };
        if (ox?._features.forceBitmapOverHTMLImageElement) return Yx(hx, (rx => {
          ox.createImageBitmap(new Blob([rx], {
            type: Jx
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Dx
          }).then((xx => {
            Hx(xx), ix && URL.revokeObjectURL(hx)
          })).catch((Hx => {
            Ox && Ox("Error while trying to load image: " + xx, Hx)
          }))
        }), void 0, Kx || void 0, !0, ((xx, Hx) => {
          Xx(Hx)
        })), null;
        const jx = new Image;
        if (Px.getRequiredSize) {
          const Hx = Px.getRequiredSize(xx);
          Hx.width && (jx.width = Hx.width), Hx.height && (jx.height = Hx.height)
        }
        ax(hx, jx);
        const Nx = [],
          Ax = () => {
            for (const xx of Nx) xx.target.removeEventListener(xx.name, xx.handler);
            Nx.length = 0
          };
        Nx.push({
          target: jx,
          name: "load",
          handler: () => {
            Ax(), Hx(jx), ix && jx.src && URL.revokeObjectURL(jx.src)
          }
        }), Nx.push({
          target: jx,
          name: "error",
          handler: xx => {
            Ax(), Xx(xx), ix && jx.src && URL.revokeObjectURL(jx.src)
          }
        }), Nx.push({
          target: document,
          name: "securitypolicyviolation",
          handler: xx => {
            if (xx.blockedURI !== jx.src || "bo" === xx.disposition) return;
            Ax();
            const Hx = new Error(`CSP violation of policy ${xx.effectiveDirective} ${xx.blockedURI}. Current policy is ${xx.originalPolicy}`);
            Sx.c.UseFallbackTexture = !1, Xx(Hx), ix && jx.src && URL.revokeObjectURL(jx.src), jx.src = ""
          }
        }), (() => {
          for (const xx of Nx) xx.target.addEventListener(xx.name, xx.handler)
        })();
        const fx = "blob:" === hx.substring(0, 5),
          zx = "data:" === hx.substring(0, 5),
          Wx = () => {
            fx || zx || !rx.c.IsCustomRequestAvailable ? jx.src = hx : Yx(hx, ((xx, Hx, Ox) => {
              const rx = new Blob([xx], {
                  type: !Jx && Ox ? Ox : Jx
                }),
                Kx = URL.createObjectURL(rx);
              ix = !0, jx.src = Kx
            }), void 0, Kx || void 0, !0, ((xx, Hx) => {
              Xx(Hx)
            }))
          },
          Fx = () => {
            Kx && Kx.loadImage(hx, jx)
          };
        if (!fx && !zx && Kx && Kx.enableTexturesOffline) Kx.open(Fx, Wx);
        else {
          if (-1 !== hx.indexOf("file:")) {
            const xx = decodeURIComponent(hx.substring(5).toLowerCase());
            if (cx.FilesToLoad[xx] && "undefined" !== typeof URL) {
              try {
                let Hx;
                try {
                  Hx = URL.createObjectURL(cx.FilesToLoad[xx])
                } catch (ux) {
                  Hx = URL.createObjectURL(cx.FilesToLoad[xx])
                }
                jx.src = Hx, ix = !0
              } catch (dx) {
                jx.src = ""
              }
              return jx
            }
          }
          Wx()
        }
        return jx
      },
      Wx = (xx, Hx, Ox, rx, Kx) => {
        const cx = new FileReader,
          Jx = {
            onCompleteObservable: new hx.c,
            abort: () => cx.abort()
          };
        return cx.onloadend = () => Jx.onCompleteObservable.notifyObservers(Jx), Kx && (cx.onerror = () => {
          Kx(new fx(`Unable to read ${xx.name}`, xx))
        }), cx.onload = xx => {
          Hx(xx.target.result)
        }, Ox && (cx.onprogress = Ox), rx ? cx.readAsArrayBuffer(xx) : cx.readAsText(xx), Jx
      },
      Yx = (xx, Hx, Ox, rx, Kx, tx, Sx) => {
        if (xx.name) return Wx(xx, Hx, Ox, Kx, tx ? xx => {
          tx(void 0, xx)
        } : void 0);
        const Dx = xx;
        if (-1 !== Dx.indexOf("file:")) {
          let xx = decodeURIComponent(Dx.substring(5).toLowerCase());
          0 === xx.indexOf("./") && (xx = xx.substring(2));
          const rx = cx.FilesToLoad[xx];
          if (rx) return Wx(rx, Hx, Ox, Kx, tx ? xx => tx(void 0, new Nx(xx.message, xx.file)) : void 0)
        }
        const {
          match: ox,
          type: Ix
        } = bx(Dx);
        if (ox) {
          const xx = {
            onCompleteObservable: new hx.c,
            abort: () => () => {}
          };
          try {
            const xx = Kx ? Mx(Dx) : Qx(Dx);
            Hx(xx, void 0, Ix)
          } catch (Jx) {
            tx ? tx(void 0, Jx) : ix.d.Error(Jx.message || "Failed to parse the Data URL")
          }
          return Xx.c.SetImmediate((() => {
            xx.onCompleteObservable.notifyObservers(xx)
          })), xx
        }
        return Fx(Dx, ((xx, Ox) => {
          Hx(xx, Ox?.responseURL, Ox?.getResponseHeader("content-type"))
        }), Ox, rx, Kx, tx ? xx => {
          tx(xx.request, new Nx(xx.message, xx.request))
        } : void 0, Sx)
      },
      Fx = (xx, Hx, Ox, cx, Jx, tx, Dx) => {
        null !== cx && (cx ?? (cx = Sx.c.LastCreatedScene?.offlineProvider)), xx = Tx.CleanUrl(xx), xx = Tx.PreprocessUrl(xx);
        const ox = Tx.BaseUrl + xx;
        let Xx = !1;
        const Ix = {
            onCompleteObservable: new hx.c,
            abort: () => Xx = !0
          },
          jx = () => {
            let xx, hx = new rx.c,
              cx = null;
            const Sx = () => {
              hx && (Ox && hx.removeEventListener("progress", Ox), xx && hx.removeEventListener("readystatechange", xx), hx.removeEventListener("loadend", jx))
            };
            let jx = () => {
              Sx(), Ix.onCompleteObservable.notifyObservers(Ix), Ix.onCompleteObservable.clear(), Ox = void 0, xx = null, jx = null, tx = void 0, Dx = void 0, Hx = void 0
            };
            Ix.abort = () => {
              Xx = !0, jx && jx(), hx && hx.readyState !== (XMLHttpRequest.DONE || 4) && hx.abort(), null !== cx && (clearTimeout(cx), cx = null), hx = null
            };
            const Nx = xx => {
                const Hx = xx.message || "Unknown error";
                tx && hx ? tx(new Ax(Hx, hx)) : ix.d.Error(Hx)
              },
              fx = ix => {
                if (hx) {
                  if (hx.open("GET", ox), Dx) try {
                    Dx(hx)
                  } catch (Ix) {
                    return void Nx(Ix)
                  }
                  Jx && (hx.responseType = "arraybuffer"), Ox && hx.addEventListener("progress", Ox), jx && hx.addEventListener("loadend", jx), xx = () => {
                    if (!Xx && hx && hx.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (xx && hx.removeEventListener("readystatechange", xx), hx.status >= 200 && hx.status < 300 || 0 === hx.status && (!(0, Kx.g)() || dx())) {
                        const xx = Jx ? hx.response : hx.responseText;
                        if (null !== xx) {
                          try {
                            Hx && Hx(xx, hx)
                          } catch (Ix) {
                            Nx(Ix)
                          }
                          return
                        }
                      }
                      const Ox = Tx.DefaultRetryStrategy;
                      if (Ox) {
                        const xx = Ox(ox, hx, ix);
                        if (-1 !== xx) return Sx(), hx = new rx.c, void(cx = setTimeout((() => fx(ix + 1)), xx))
                      }
                      const Dx = new Ax("Error status: " + hx.status + " " + hx.statusText + " - Unable to load " + ox, hx);
                      tx && tx(Dx)
                    }
                  }, hx.addEventListener("readystatechange", xx), hx.send()
                }
              };
            fx(0)
          };
        if (cx && cx.enableSceneOffline && !xx.startsWith("blob:")) {
          const rx = xx => {
              xx && xx.status > 400 ? tx && tx(xx) : jx()
            },
            Kx = () => {
              cx && cx.loadFile(Tx.BaseUrl + xx, (xx => {
                !Xx && Hx && Hx(xx), Ix.onCompleteObservable.notifyObservers(Ix)
              }), Ox ? xx => {
                !Xx && Ox && Ox(xx)
              } : void 0, rx, Jx)
            };
          cx.open(Kx, rx)
        } else jx();
        return Ix
      },
      ux = xx => {
        const {
          match: Hx,
          type: Ox
        } = bx(xx);
        if (Hx) return Ox || void 0;
        const rx = xx.lastIndexOf(".");
        switch (xx.substring(rx + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "zq":
            return "model/gltf+json";
          case "jpg":
          case "jpeg":
            return "image/jpeg";
          case "png":
            return "image/png";
          case "webp":
            return "image/webp";
          case "ktx":
            return "image/ktx";
          case "ktx2":
            return "image/ktx2";
          case "avif":
            return "image/avif";
          default:
            return
        }
      },
      dx = () => "undefined" !== typeof location && "file:" === location.protocol,
      Gx = xx => jx.test(xx),
      bx = xx => {
        const Hx = jx.exec(xx);
        if (null === Hx || 0 === Hx.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Hx[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function Mx(xx) {
      return (0, tx.c)(xx.split(",")[1])
    }
    const Qx = xx => (0, tx.e)(xx.split(",")[1]);
    let mx;
    const sx = (xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) => {
      mx = {
        DecodeBase64UrlToBinary: xx,
        DecodeBase64UrlToString: Hx,
        DefaultRetryStrategy: Ox.DefaultRetryStrategy,
        BaseUrl: Ox.BaseUrl,
        CorsBehavior: Ox.CorsBehavior,
        PreprocessUrl: Ox.PreprocessUrl,
        IsBase64DataUrl: rx,
        IsFileURL: Kx,
        LoadFile: hx,
        LoadImage: cx,
        ReadFile: Jx,
        RequestFile: tx,
        SetCorsBehavior: Sx
      }, Object.defineProperty(mx, "DefaultRetryStrategy", {
        get: function() {
          return Ox.DefaultRetryStrategy
        },
        set: function(xx) {
          Ox.DefaultRetryStrategy = xx
        }
      }), Object.defineProperty(mx, "BaseUrl", {
        get: function() {
          return Ox.BaseUrl
        },
        set: function(xx) {
          Ox.BaseUrl = xx
        }
      }), Object.defineProperty(mx, "PreprocessUrl", {
        get: function() {
          return Ox.PreprocessUrl
        },
        set: function(xx) {
          Ox.PreprocessUrl = xx
        }
      }), Object.defineProperty(mx, "CorsBehavior", {
        get: function() {
          return Ox.CorsBehavior
        },
        set: function(xx) {
          Ox.CorsBehavior = xx
        }
      })
    };
    let nx = !1;

    function lx() {
      nx || (nx = !0, sx(Mx, Qx, Tx, Gx, dx, Yx, zx, Wx, Fx, ax), Dx.e.loadFile = Yx, Dx.e.loadImage = zx, ox.l.loadFile = Yx)
    }
  },
  42819: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      h: () => hx,
      l: () => cx
    });
    let rx = null;

    function Kx() {
      if (rx) return rx;
      const xx = new ArrayBuffer(4),
        Hx = new Float32Array(xx),
        Ox = new Uint32Array(xx),
        Kx = new Uint32Array(512),
        hx = new Uint32Array(512);
      for (let rx = 0; rx < 256; ++rx) {
        const xx = rx - 127;
        xx < -24 ? (Kx[rx] = 0, Kx[256 | rx] = 32768, hx[rx] = 24, hx[256 | rx] = 24) : xx < -14 ? (Kx[rx] = 1024 >> -xx - 14, Kx[256 | rx] = 1024 >> -xx - 14 | 32768, hx[rx] = -xx - 1, hx[256 | rx] = -xx - 1) : xx <= 15 ? (Kx[rx] = xx + 15 << 10, Kx[256 | rx] = xx + 15 << 10 | 32768, hx[rx] = 13, hx[256 | rx] = 13) : xx < 128 ? (Kx[rx] = 31744, Kx[256 | rx] = 64512, hx[rx] = 24, hx[256 | rx] = 24) : (Kx[rx] = 31744, Kx[256 | rx] = 64512, hx[rx] = 13, hx[256 | rx] = 13)
      }
      const cx = new Uint32Array(2048),
        Jx = new Uint32Array(64),
        tx = new Uint32Array(64);
      for (let rx = 1; rx < 1024; ++rx) {
        let xx = rx << 13,
          Hx = 0;
        for (; 0 === (8388608 & xx);) xx <<= 1, Hx -= 8388608;
        xx &= -8388609, Hx += 947912704, cx[rx] = xx | Hx
      }
      for (let rx = 1024; rx < 2048; ++rx) cx[rx] = 939524096 + (rx - 1024 << 13);
      for (let rx = 1; rx < 31; ++rx) Jx[rx] = rx << 23;
      Jx[31] = 1199570944, Jx[32] = 2147483648;
      for (let rx = 33; rx < 63; ++rx) Jx[rx] = 2147483648 + (rx - 32 << 23);
      Jx[63] = 3347054592;
      for (let rx = 1; rx < 64; ++rx) 32 !== rx && (tx[rx] = 1024);
      return rx = {
        floatView: Hx,
        uint32View: Ox,
        baseTable: Kx,
        shiftTable: hx,
        mantissaTable: cx,
        exponentTable: Jx,
        offsetTable: tx
      }, rx
    }
    const hx = 65504;

    function cx(xx) {
      const Hx = Kx();
      Hx.floatView[0] = xx;
      const Ox = Hx.uint32View[0],
        rx = Ox >> 23 & 511;
      return Hx.baseTable[rx] + ((8388607 & Ox) >> Hx.shiftTable[rx])
    }

    function Jx(xx) {
      const Hx = Kx();
      return Hx.uint32View[0] = Hx.mantissaTable[Hx.offsetTable[xx >> 10] + (1023 & xx)] + Hx.exponentTable[xx >> 10], Hx.floatView[0]
    }
  },
  42804: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      e: () => Kx,
      i: () => rx
    });
    const rx = xx => {
        const Hx = ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx);
        return "function" === typeof Hx.toBase64 ? Hx.toBase64() : function(xx) {
          const Hx = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let Ox, rx, Kx, hx, cx, Jx, tx, Sx = "",
            Dx = 0;
          for (; Dx < xx.length;) Ox = xx[Dx++], rx = Dx < xx.length ? xx[Dx++] : Number.NaN, Kx = Dx < xx.length ? xx[Dx++] : Number.NaN, hx = Ox >> 2, cx = (3 & Ox) << 4 | rx >> 4, Jx = (15 & rx) << 2 | Kx >> 6, tx = 63 & Kx, isNaN(rx) ? Jx = tx = 64 : isNaN(Kx) && (tx = 64), Sx += Hx.charAt(hx) + Hx.charAt(cx) + Hx.charAt(Jx) + Hx.charAt(tx);
          return Sx
        }(Hx)
      },
      Kx = xx => atob(xx),
      hx = xx => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(xx).buffer : function(xx) {
        const Hx = Kx(xx),
          Ox = Hx.length,
          rx = new Uint8Array(new ArrayBuffer(Ox));
        for (let Kx = 0; Kx < Ox; Kx++) rx[Kx] = Hx.charCodeAt(Kx);
        return rx.buffer
      }(xx)
  },
  42610: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      e: () => cx
    });
    let rx = [];
    class Kx {
      static SetImmediate(xx) {
        0 === rx.length && setTimeout((() => {
          const xx = rx;
          rx = [];
          for (const Hx of xx) Hx()
        }), 1), rx.push(xx)
      }
    }

    function hx(xx, Hx, Ox) {
      try {
        if (xx()) return Hx(), !0
      } catch (rx) {
        return Ox?.(rx), !0
      }
      return !1
    }
    const cx = function(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        cx = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && hx(xx, Hx, Ox)) return null;
      const Jx = setInterval((() => {
        hx(xx, Hx, Ox) ? clearInterval(Jx) : (Kx -= rx, Kx < 0 && (clearInterval(Jx), Ox?.(new Error("Operation timed out after maximum retries. " + (cx || "")), !0)))
      }), rx);
      return () => clearInterval(Jx)
    }
  },
  42788: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    class rx {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(rx.CustomRequestHeaders).length > 0 || rx.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(xx) {
        return xx = (xx = xx.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(xx) {
        return rx.SkipRequestModificationForBabylonCDN && (xx.includes("preview.babylonjs.com") || xx.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(xx) {
        const Hx = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (rx._ShouldSkipRequestModifications(xx)) return {
          url: xx,
          headers: Hx
        };
        for (const Kx in rx.CustomRequestHeaders) {
          const xx = rx.CustomRequestHeaders[Kx];
          xx && (Hx[Kx] = xx)
        }
        const Ox = {
          setRequestHeader: (xx, Ox) => {
            Hx[xx] = Ox
          }
        };
        for (const Kx of rx.CustomRequestModifiers) {
          if (rx._ShouldSkipRequestModifications(xx)) break;
          const Hx = Kx(Ox, xx);
          "string" === typeof Hx && (xx = Hx)
        }
        return {
          url: xx,
          headers: Hx
        }
      }
      static async FetchAsync(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = Hx.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: Kx,
            headers: hx
          } = rx._CollectCustomizations(rx._CleanUrl(xx), Hx.headers ?? {});
          return await fetch(Kx, {
            method: Ox,
            headers: hx,
            body: Hx.body ?? void 0
          })
        }
        return await new Promise(((Kx, hx) => {
          const cx = new rx;
          cx.responseType = "arraybuffer", cx.addEventListener("readystatechange", (() => {
            if (4 === cx.readyState)
              if (cx.status >= 200 && cx.status < 300) {
                const xx = "undefined" !== typeof Headers ? new Headers : void 0,
                  Hx = cx.getResponseHeader("Content-Type");
                Hx && xx && xx.set("Content-Type", Hx), "undefined" !== typeof Response ? Kx(new Response(cx.response, {
                  status: cx.status,
                  statusText: cx.statusText,
                  headers: xx
                })) : Kx({
                  ok: !0,
                  status: cx.status,
                  statusText: cx.statusText,
                  headers: {
                    get: xx => cx.getResponseHeader(xx)
                  },
                  arrayBuffer: async () => await Promise.resolve(cx.response)
                })
              } else hx(new Error(`HTTP ${cx.status} loading '${cx.requestURL}': ${cx.statusText}`))
          })), cx.open(Ox, xx, Hx.headers), cx.send(Hx.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(xx) {
        this._xhr.onprogress = xx
      }
      get readyState() {
        return this._xhr.readyState
      }
      get status() {
        return this._xhr.status
      }
      get statusText() {
        return this._xhr.statusText
      }
      get response() {
        return this._xhr.response
      }
      get responseURL() {
        return this._xhr.responseURL
      }
      get responseText() {
        return this._xhr.responseText
      }
      get responseType() {
        return this._xhr.responseType
      }
      set responseType(xx) {
        this._xhr.responseType = xx
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(xx) {
        this._xhr.timeout = xx
      }
      addEventListener(xx, Hx, Ox) {
        this._xhr.addEventListener(xx, Hx, Ox)
      }
      removeEventListener(xx, Hx, Ox) {
        this._xhr.removeEventListener(xx, Hx, Ox)
      }
      abort() {
        this._xhr.abort()
      }
      send(xx) {
        this._xhr.send(xx)
      }
      open(xx, Hx, Ox) {
        const {
          url: Kx,
          headers: hx
        } = rx._CollectCustomizations(Hx, Ox);
        this._requestURL = rx._CleanUrl(Kx), this._xhr.open(xx, this._requestURL, !0);
        for (const rx in hx) this._xhr.setRequestHeader(rx, hx[rx])
      }
      setRequestHeader(xx, Hx) {
        this._xhr.setRequestHeader(xx, Hx)
      }
      getResponseHeader(xx) {
        return this._xhr.getResponseHeader(xx)
      }
    }
    rx.CustomRequestHeaders = {}, rx.CustomRequestModifiers = new Array, rx.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);