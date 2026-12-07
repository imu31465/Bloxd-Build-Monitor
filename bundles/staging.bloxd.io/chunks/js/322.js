export const id = 322;
export const ids = [322];
export const modules = {
  44181: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      e: () => sx,
      g: () => fx,
      k: () => wx,
      l: () => zx,
      n: () => Fx,
      p: () => kx
    });
    var Zx = gx(42401),
      Px = gx(44190);

    function Ux(xx, px, gx, Zx) {
      switch (px) {
        case 5120: {
          let px = xx.getInt8(gx);
          return Zx && (px = Math.max(px / 127, -1)), px
        }
        case 5121: {
          let px = xx.getUint8(gx);
          return Zx && (px /= 255), px
        }
        case 5122: {
          let px = xx.getInt16(gx, !0);
          return Zx && (px = Math.max(px / 32767, -1)), px
        }
        case 5123: {
          let px = xx.getUint16(gx, !0);
          return Zx && (px /= 65535), px
        }
        case 5131:
          return (0, Px.e)(xx.getUint16(gx, !0));
        case 5124:
          return xx.getInt32(gx, !0);
        case 5125:
          return xx.getUint32(gx, !0);
        case 5126:
          return xx.getFloat32(gx, !0);
        default:
          throw new Error(`Invalid component type ${px}`)
      }
    }

    function bx(xx, px, gx, Zx, Ux) {
      switch (px) {
        case 5120:
          Zx && (Ux = Math.round(127 * Ux)), xx.setInt8(gx, Ux);
          break;
        case 5121:
          Zx && (Ux = Math.round(255 * Ux)), xx.setUint8(gx, Ux);
          break;
        case 5122:
          Zx && (Ux = Math.round(32767 * Ux)), xx.setInt16(gx, Ux, !0);
          break;
        case 5123:
          Zx && (Ux = Math.round(65535 * Ux)), xx.setUint16(gx, Ux, !0);
          break;
        case 5131:
          xx.setUint16(gx, (0, Px.g)(Ux), !0);
          break;
        case 5124:
          xx.setInt32(gx, Ux, !0);
          break;
        case 5125:
          xx.setUint32(gx, Ux, !0);
          break;
        case 5126:
          xx.setFloat32(gx, Ux, !0);
          break;
        default:
          throw new Error(`Invalid component type ${px}`)
      }
    }

    function Fx(xx) {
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

    function fx(xx, px, gx, Zx, Px, fx, zx, kx) {
      const sx = new Array(Zx),
        ax = new Array(Zx);
      if (xx instanceof Array) {
        let Px = px / 4;
        const Ux = gx / 4;
        for (let px = 0; px < fx; px += Zx) {
          for (let px = 0; px < Zx; px++) sx[px] = ax[px] = xx[Px + px];
          kx(ax, px);
          for (let px = 0; px < Zx; px++) sx[px] !== ax[px] && (xx[Px + px] = ax[px]);
          Px += Ux
        }
      } else {
        const wx = ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
          Nx = Fx(Px);
        for (let xx = 0; xx < fx; xx += Zx) {
          for (let xx = 0, gx = px; xx < Zx; xx++, gx += Nx) sx[xx] = ax[xx] = Ux(wx, Px, gx, zx);
          kx(ax, xx);
          for (let xx = 0, gx = px; xx < Zx; xx++, gx += Nx) sx[xx] !== ax[xx] && bx(wx, Px, gx, zx, ax[xx]);
          px += gx
        }
      }
    }

    function zx(xx, px, gx, Px, Ux, bx, zx, kx) {
      const sx = px * Fx(gx),
        ax = zx * px;
      if (5126 !== gx || Ux !== sx) {
        const Zx = new Float32Array(ax);
        return fx(xx, Px, Ux, px, gx, ax, bx, ((xx, gx) => {
          for (let Px = 0; Px < px; Px++) Zx[gx + Px] = xx[Px]
        })), Zx
      }
      if (!(xx instanceof Array || xx instanceof Float32Array) || 0 !== Px || xx.length !== ax) {
        if (xx instanceof Array) {
          const px = Px / 4;
          return xx.slice(px, px + ax)
        }
        if (ArrayBuffer.isView(xx)) {
          const px = xx.byteOffset + Px;
          return 0 !== (3 & px) && (Zx.c.Warn("Float array must be aligned to 4-bytes border"), kx = !0), kx ? new Float32Array(xx.buffer.slice(px, px + ax * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(xx.buffer, px, ax)
        }
        return new Float32Array(xx, Px, ax)
      }
      return kx ? xx.slice() : xx
    }

    function kx(xx, px, gx, Px, Ux, bx, zx) {
      const kx = Fx(gx),
        sx = function(xx) {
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
        }(gx),
        ax = bx * px;
      if (Array.isArray(xx)) {
        if (0 !== (3 & Px) || 0 !== (3 & Ux)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const Zx = Px / 4,
          Fx = Ux / 4;
        if (Zx + (bx - 1) * Fx + px > xx.length) throw new Error("Last accessed index is out of bounds.");
        if (Fx < px) throw new Error("Data stride cannot be smaller than the component size.");
        if (Fx !== px) {
          const Zx = new sx(ax);
          return fx(xx, Px, Ux, px, gx, ax, !1, ((xx, gx) => {
            for (let Px = 0; Px < px; Px++) Zx[gx + Px] = xx[Px]
          })), Zx
        }
        return new sx(xx.slice(Zx, Zx + ax))
      }
      let wx, Nx = Px;
      ArrayBuffer.isView(xx) ? (wx = xx.buffer, Nx += xx.byteOffset) : wx = xx;
      if (Nx + (bx - 1) * Ux + px * kx > wx.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const lx = px * kx;
      if (Ux < lx) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Ux !== lx) {
        const xx = new sx(ax),
          gx = new Uint8Array(wx, Nx),
          Zx = new Uint8Array(xx.buffer),
          Px = px * kx;
        for (let px = 0, Fx = 0, fx = 0; px < bx; px++, Fx += Ux, fx += Px) Zx.set(gx.subarray(Fx, Fx + Px), fx);
        return xx
      }
      return 1 !== kx && 0 !== (Nx & kx - 1) && (Zx.c.Warn("Array must be aligned to border of element size. Data will be copied."), zx = !0), zx ? new sx(wx.slice(Nx, Nx + ax * kx)) : new sx(wx, Nx, ax)
    }

    function sx(xx, px, gx, Px, Ux, bx, zx, kx) {
      const sx = px * Fx(gx),
        ax = zx * px;
      if (kx.length !== ax) throw new Error("Output length is not valid");
      if (5126 === gx && Ux === sx)
        if (xx instanceof Array) {
          const px = Px / 4;
          kx.set(xx, px)
        } else if (ArrayBuffer.isView(xx)) {
        const px = xx.byteOffset + Px;
        if (0 !== (3 & px)) return Zx.c.Warn("Float array must be aligned to 4-bytes border"), void kx.set(new Float32Array(xx.buffer.slice(px, px + ax * Float32Array.BYTES_PER_ELEMENT)));
        const gx = new Float32Array(xx.buffer, px, ax);
        kx.set(gx)
      } else {
        const px = new Float32Array(xx, Px, ax);
        kx.set(px)
      } else fx(xx, Px, Ux, px, gx, ax, bx, ((xx, gx) => {
        for (let Zx = 0; Zx < px; Zx++) kx[gx + Zx] = xx[Zx]
      }))
    }

    function ax(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(xx)) {
        for (let Px = 0; Px < px; Px++)
          if (xx[gx + Px] - Zx > 65535) return !0;
        return !1
      }
      return 4 === xx.BYTES_PER_ELEMENT
    }

    function wx(xx) {
      const px = xx.buffer;
      if (px instanceof ArrayBuffer) return xx;
      const gx = new ArrayBuffer(xx.byteLength);
      return new Uint8Array(gx).set(new Uint8Array(px, xx.byteOffset, xx.byteLength)), gx
    }
  },
  44010: (xx, px, gx) => {
    gx.d(px, {
      c: () => ox,
      f: () => hx,
      j: () => nx,
      g: () => Xx,
      n: () => yx
    });
    class Zx {
      constructor() {
        this.children = []
      }
      isValid(xx) {
        return !0
      }
      process(xx, px, gx) {
        let Zx = "";
        if (this.line) {
          let gx = this.line;
          const Px = px.processor;
          if (Px) {
            Px.lineProcessor && (gx = Px.lineProcessor(gx, px.isFragment, px.processingContext));
            const Zx = px.processor?.attributeKeywordName ?? "attribute",
              Ux = px.isFragment && px.processor?.varyingFragmentKeywordName ? px.processor?.varyingFragmentKeywordName : !px.isFragment && px.processor?.varyingVertexKeywordName ? px.processor?.varyingVertexKeywordName : "varying";
            if (!px.isFragment && Px.attributeProcessor && this.line.startsWith(Zx)) gx = Px.attributeProcessor(this.line, xx, px.processingContext);
            else if (Px.varyingProcessor && (Px.varyingCheck?.(this.line, px.isFragment) || !Px.varyingCheck && this.line.startsWith(Ux))) gx = Px.varyingProcessor(this.line, px.isFragment, xx, px.processingContext);
            else if (Px.uniformProcessor && Px.uniformRegexp && Px.uniformRegexp.test(this.line)) px.lookForClosingBracketForUniformBuffer || (gx = Px.uniformProcessor(this.line, px.isFragment, xx, px.processingContext));
            else if (Px.uniformBufferProcessor && Px.uniformBufferRegexp && Px.uniformBufferRegexp.test(this.line)) px.lookForClosingBracketForUniformBuffer || (gx = Px.uniformBufferProcessor(this.line, px.isFragment, px.processingContext), px.lookForClosingBracketForUniformBuffer = !0);
            else if (Px.textureProcessor && Px.textureRegexp && Px.textureRegexp.test(this.line)) gx = Px.textureProcessor(this.line, px.isFragment, xx, px.processingContext);
            else if ((Px.uniformProcessor || Px.uniformBufferProcessor) && this.line.startsWith("uniform") && !px.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Px.uniformProcessor && (gx = Px.uniformProcessor(this.line, px.isFragment, xx, px.processingContext)) : Px.uniformBufferProcessor && (gx = Px.uniformBufferProcessor(this.line, px.isFragment, px.processingContext), px.lookForClosingBracketForUniformBuffer = !0)
            }
            px.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (px.lookForClosingBracketForUniformBuffer = !1, Px.endOfUniformBufferProcessor && (gx = Px.endOfUniformBufferProcessor(this.line, px.isFragment, px.processingContext)))
          }
          Zx += gx + "\n"
        }
        for (const Px of this.children) Zx += Px.process(xx, px, gx);
        return this.additionalDefineKey && (xx[this.additionalDefineKey] = this.additionalDefineValue || "true", gx[this.additionalDefineKey] = xx[this.additionalDefineKey]), Zx
      }
    }
    class Px {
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
        for (const px of xx) {
          if (!px || "\r" === px) continue;
          if ("#" === px[0]) {
            this._lines.push(px);
            continue
          }
          const xx = px.trim();
          if (!xx) continue;
          if (xx.startsWith("//")) {
            this._lines.push(px);
            continue
          }
          const gx = xx.indexOf(";");
          if (-1 === gx) this._lines.push(xx);
          else if (gx === xx.length - 1) xx.length > 1 && this._lines.push(xx);
          else {
            const xx = px.split(";");
            for (let px = 0; px < xx.length; px++) {
              let gx = xx[px];
              gx && (gx = gx.trim(), gx && this._lines.push(gx + (px !== xx.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Ux extends Zx {
      process(xx, px, gx) {
        for (let Zx = 0; Zx < this.children.length; Zx++) {
          const Px = this.children[Zx];
          if (Px.isValid(xx)) return Px.process(xx, px, gx)
        }
        return ""
      }
    }
    class bx extends Zx {
      isValid(xx) {
        return this.testExpression.isTrue(xx)
      }
    }
    class Fx {
      isTrue(xx) {
        return !0
      }
      static postfixToInfix(xx) {
        const px = [];
        for (const gx of xx)
          if (void 0 === Fx._OperatorPriority[gx]) px.push(gx);
          else {
            const xx = px[px.length - 1],
              Zx = px[px.length - 2];
            px.length -= 2, px.push(`(${Zx}${gx}${xx})`)
          } return px[px.length - 1]
      }
      static infixToPostfix(xx) {
        const px = Fx._InfixToPostfixCache.get(xx);
        if (px) return px.accessTime = Date.now(), px.result;
        if (!xx.includes("&&") && !xx.includes("||") && !xx.includes(")") && !xx.includes("(")) return [xx];
        const gx = [];
        let Zx = -1;
        const Px = () => {
            kx = kx.trim(), "" !== kx && (gx.push(kx), kx = "")
          },
          Ux = xx => {
            Zx < Fx._Stack.length - 1 && (Fx._Stack[++Zx] = xx)
          },
          bx = () => Fx._Stack[Zx],
          fx = () => -1 === Zx ? "!!INVALID EXPRESSION!!" : Fx._Stack[Zx--];
        let zx = 0,
          kx = "";
        for (; zx < xx.length;) {
          const px = xx.charAt(zx),
            sx = zx < xx.length - 1 ? xx.substring(zx, 2 + zx) : "";
          if ("(" === px) kx = "", Ux(px);
          else if (")" === px) {
            for (Px(); - 1 !== Zx && "(" !== bx();) gx.push(fx());
            fx()
          } else if (Fx._OperatorPriority[sx] > 1) {
            for (Px(); - 1 !== Zx && Fx._OperatorPriority[bx()] >= Fx._OperatorPriority[sx];) gx.push(fx());
            Ux(sx), zx++
          } else kx += px;
          zx++
        }
        for (Px(); - 1 !== Zx;) "(" === bx() ? fx() : gx.push(fx());
        return Fx._InfixToPostfixCache.size >= Fx.InfixToPostfixCacheLimitSize && Fx.ClearCache(), Fx._InfixToPostfixCache.set(xx, {
          result: gx,
          accessTime: Date.now()
        }), gx
      }
      static ClearCache() {
        const xx = Array.from(Fx._InfixToPostfixCache.entries()).sort(((xx, px) => xx[1].accessTime - px[1].accessTime));
        for (let px = 0; px < Fx.InfixToPostfixCacheCleanupSize; px++) Fx._InfixToPostfixCache.delete(xx[px][0])
      }
    }
    Fx.InfixToPostfixCacheLimitSize = 5e4, Fx.InfixToPostfixCacheCleanupSize = 25e3, Fx._InfixToPostfixCache = new Map, Fx._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Fx._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class fx extends Fx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = xx, this.not = px
      }
      isTrue(xx) {
        let px = void 0 !== xx[this.define];
        return this.not && (px = !px), px
      }
    }
    class zx extends Fx {
      isTrue(xx) {
        return this.leftOperand.isTrue(xx) || this.rightOperand.isTrue(xx)
      }
    }
    class kx extends Fx {
      isTrue(xx) {
        return this.leftOperand.isTrue(xx) && this.rightOperand.isTrue(xx)
      }
    }
    class sx extends Fx {
      constructor(xx, px, gx) {
        super(), this.define = xx, this.operand = px, this.testValue = gx
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(xx) {
        let px = !1;
        const gx = parseInt(void 0 != xx[this.define] ? xx[this.define] : this.define),
          Zx = parseInt(void 0 != xx[this.testValue] ? xx[this.testValue] : this.testValue);
        if (isNaN(gx) || isNaN(Zx)) return !1;
        switch (this.operand) {
          case ">":
            px = gx > Zx;
            break;
          case "<":
            px = gx < Zx;
            break;
          case "<=":
            px = gx <= Zx;
            break;
          case ">=":
            px = gx >= Zx;
            break;
          case "==":
            px = gx === Zx;
            break;
          case "!=":
            px = gx !== Zx
        }
        return px
      }
    }
    var ax = gx(44002),
      wx = gx(43995);
    const Nx = /defined\s*?\((.+?)\)/g,
      lx = /defined\s*?\[(.+?)\]/g,
      Ix = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      cx = /__decl__/,
      vx = /light\{X\}.(\w*)/g,
      dx = /\{X\}/g,
      Yx = [],
      qx = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function hx(xx) {
      xx.processor && xx.processor.initializeShaders && xx.processor.initializeShaders(xx.processingContext)
    }

    function nx(xx, px, gx, Zx) {
      px.processor?.preProcessShaderCode && (xx = px.processor.preProcessShaderCode(xx, px.isFragment)), Xx(xx, px, (xx => {
        px.processCodeAfterIncludes && (xx = px.processCodeAfterIncludes(px.isFragment ? "fragment" : "vertex", xx, px.defines));
        const Px = function(xx, px, gx) {
          let Zx = function(xx, px) {
            if (px.processor?.noPrecision) return xx;
            const gx = px.shouldUseHighPrecisionShader; - 1 === xx.indexOf("precision highp float") ? xx = gx ? "precision highp float;\n" + xx : "precision mediump float;\n" + xx : gx || (xx = xx.replace("precision highp float", "precision mediump float"));
            return xx
          }(xx, px);
          if (!px.processor) return Zx;
          if (0 === px.processor.shaderLanguage && -1 !== Zx.indexOf("#version 3") && (Zx = Zx.replace("#version 300 es", ""), !px.processor.parseGLES3)) return Zx;
          const Px = px.defines,
            Ux = ex(px, gx);
          px.processor.preProcessor && (Zx = px.processor.preProcessor(Zx, Px, Ux, px.isFragment, px.processingContext));
          const bx = {};
          Zx = Bx(Zx, Ux, px, bx), px.processor.postProcessor && (Zx = px.processor.postProcessor(Zx, Px, px.isFragment, px.processingContext, gx ? {
            drawBuffersExtensionDisabled: !gx.getCaps().drawBuffersExtension
          } : {}, Ux, bx));
          gx?._features.needShaderCodeInlining && (Zx = gx.inlineShaderCode(Zx));
          return Zx
        }(xx, px, Zx);
        gx(Px, xx)
      }))
    }

    function ox(xx, px, gx) {
      return gx.processor && gx.processor.finalizeShaders ? gx.processor.finalizeShaders(xx, px, gx.processingContext) : {
        vertexCode: xx,
        fragmentCode: px
      }
    }

    function Lx(xx) {
      const px = /defined\((.+)\)/.exec(xx);
      if (px && px.length) return new fx(px[1].trim(), "!" === xx[0]);
      const gx = ["==", "!=", ">=", "<=", "<", ">"];
      let Zx = "",
        Px = 0;
      for (Zx of gx)
        if (Px = xx.indexOf(Zx), Px > -1) break;
      if (-1 === Px) return new fx(xx);
      const Ux = xx.substring(0, Px).trim(),
        bx = xx.substring(Px + Zx.length).trim();
      return new sx(Ux, Zx, bx)
    }

    function Tx(xx, px) {
      const gx = new bx,
        Zx = xx.substring(0, px);
      let Px = xx.substring(px);
      return Px = Px.substring(0, (Px.indexOf("//") + 1 || Px.length + 1) - 1).trim(), gx.testExpression = "#ifdef" === Zx ? new fx(Px) : "#ifndef" === Zx ? new fx(Px, !0) : function(xx) {
        xx = xx.replace(Nx, "defined[$1]");
        const px = Fx.infixToPostfix(xx),
          gx = [];
        for (const Px of px)
          if ("||" !== Px && "&&" !== Px) gx.push(Px);
          else if (gx.length >= 2) {
          let xx = gx[gx.length - 1],
            px = gx[gx.length - 2];
          gx.length -= 2;
          const Zx = "&&" == Px ? new kx : new zx;
          "string" === typeof xx && (xx = xx.replace(lx, "defined($1)")), "string" === typeof px && (px = px.replace(lx, "defined($1)")), Zx.leftOperand = "string" === typeof px ? Lx(px) : px, Zx.rightOperand = "string" === typeof xx ? Lx(xx) : xx, gx.push(Zx)
        }
        let Zx = gx[gx.length - 1];
        return "string" === typeof Zx && (Zx = Zx.replace(lx, "defined($1)")), "string" === typeof Zx ? Lx(Zx) : Zx
      }(Px), gx
    }

    function Cx(xx, px, gx, Px) {
      let Ux;
      for (; Hx(xx, gx, Px);) {
        Ux = xx.currentLine;
        const bx = Ux.substring(0, 5).toLowerCase();
        if ("#else" === bx) {
          const gx = new Zx;
          return px.children.push(gx), void Hx(xx, gx, Px)
        }
        if ("#elif" === bx) {
          const xx = Tx(Ux, 5);
          px.children.push(xx), gx = xx
        }
      }
    }

    function Hx(xx, px, gx) {
      for (; xx.canRead;) {
        xx.lineIndex++;
        const Px = xx.currentLine;
        if (Px.indexOf("#") >= 0) {
          const Zx = qx.exec(Px);
          if (Zx && Zx.length) {
            switch (Zx[0]) {
              case "#ifdef": {
                const Zx = new Ux;
                px.children.push(Zx);
                const bx = Tx(Px, 6);
                Zx.children.push(bx), Cx(xx, Zx, bx, gx);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const Zx = new Ux;
                px.children.push(Zx);
                const bx = Tx(Px, 7);
                Zx.children.push(bx), Cx(xx, Zx, bx, gx);
                break
              }
              case "#if": {
                const Zx = new Ux,
                  bx = Tx(Px, 3);
                px.children.push(Zx), Zx.children.push(bx), Cx(xx, Zx, bx, gx);
                break
              }
            }
            continue
          }
        }
        const bx = new Zx;
        if (bx.line = Px, px.children.push(bx), "#" === Px[0] && "d" === Px[1]) {
          const xx = Px.replace(";", "").split(" ");
          bx.additionalDefineKey = xx[1], 3 === xx.length && (bx.additionalDefineValue = xx[2])
        }
      }
      return !1
    }

    function Bx(xx, px, gx, Ux) {
      const bx = new Zx,
        Fx = new Px;
      return Fx.lineIndex = -1, Fx.lines = xx.split("\n"), Hx(Fx, bx, Ux), bx.process(px, gx, Ux)
    }

    function ex(xx, px) {
      const gx = xx.defines,
        Zx = {};
      for (const Px of gx) {
        const xx = Px.replace("#define", "").replace(";", "").trim().split(" ");
        Zx[xx[0]] = xx.length > 1 ? xx[1] : ""
      }
      return 0 === xx.processor?.shaderLanguage && (Zx.GL_ES = "true"), Zx.__VERSION__ = xx.version, Zx[xx.platformName] = "true", (0, wx.i)(Zx, px?.isNDCHalfZRange, px?.cbx, px?.useExactSrgbConversions), Zx
    }

    function Xx(xx, px, gx) {
      let Zx;
      for (Yx.length = 0; null !== (Zx = Ix.exec(xx));) Yx.push(Zx);
      let Px = [xx],
        Ux = !1;
      for (const Fx of Yx) {
        let xx = Fx[1];
        if (-1 !== xx.indexOf("__decl__") && (xx = xx.replace(cx, ""), px.supportsUniformBuffers && (xx = xx.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), xx += "Declaration"), !px.includesShadersStore[xx]) {
          const Zx = px.shadersRepository + "ShadersInclude/" + xx + ".fx";
          return void yx.loadFile(Zx, (Zx => {
            px.includesShadersStore[xx] = Zx, Xx(Px.join(""), px, gx)
          }))
        } {
          let gx = px.includesShadersStore[xx];
          if (Fx[2]) {
            const xx = Fx[3].split(",");
            for (let px = 0; px < xx.length; px += 2) {
              const Zx = new RegExp(xx[px], "g"),
                Px = xx[px + 1];
              gx = gx.replace(Zx, Px)
            }
          }
          if (Fx[4]) {
            const xx = Fx[5];
            if (-1 !== xx.indexOf("..")) {
              const Zx = xx.split(".."),
                Px = parseInt(Zx[0]);
              let Ux = parseInt(Zx[1]),
                bx = gx.slice(0);
              gx = "", isNaN(Ux) && (Ux = px.indexParameters[Zx[1]]);
              for (let xx = Px; xx < Ux; xx++) px.supportsUniformBuffers || (bx = bx.replace(vx, ((xx, px) => px + "{X}"))), gx += bx.replace(dx, xx.toString()) + "\n"
            } else px.supportsUniformBuffers || (gx = gx.replace(vx, ((xx, px) => px + "{X}"))), gx = gx.replace(dx, xx)
          }
          const Zx = [];
          for (const xx of Px) {
            const px = xx.split(Fx[0]);
            for (let xx = 0; xx < px.length - 1; xx++) Zx.push(px[xx]), Zx.push(gx);
            Zx.push(px[px.length - 1])
          }
          Px = Zx, Ux = Ux || gx.indexOf("#include<") >= 0 || gx.indexOf("#include <") >= 0
        }
      }
      Yx.length = 0;
      const bx = Px.join("");
      Ux ? Xx(bx.toString(), px, gx) : gx(bx)
    }
    const yx = {
      loadFile: (xx, px, gx, Zx, Px, Ux) => {
        throw (0, ax.m)("FileTools")
      }
    }
  },
  43995: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      f: () => Ux,
      i: () => Fx,
      l: () => bx,
      p: () => fx
    });
    var Zx = gx(44002);
    const Px = {};

    function Ux(xx, px) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (px ? px + "\n" : "") + xx
    }

    function bx(xx, px, gx, Ux, bx, Fx, fx) {
      const zx = fx || Px.loadFile;
      if (!zx) throw (0, Zx.m)("FileTools");
      return zx(xx, px, gx, Ux, bx, Fx)
    }

    function Fx(xx, px, gx, Zx) {
      if (xx) return px ? xx.IS_NDC_HALF_ZRANGE = "" : delete xx.IS_NDC_HALF_ZRANGE, gx ? xx.USE_REVERSE_DEPTHBUFFER = "" : delete xx.USE_REVERSE_DEPTHBUFFER, void(Zx ? xx.USE_EXACT_SRGB_CONVERSIONS = "" : delete xx.USE_EXACT_SRGB_CONVERSIONS);
      {
        let xx = "";
        return px && (xx += "#define IS_NDC_HALF_ZRANGE"), gx && (xx && (xx += "\n"), xx += "#define USE_REVERSE_DEPTHBUFFER"), Zx && (xx && (xx += "\n"), xx += "#define USE_EXACT_SRGB_CONVERSIONS"), xx
      }
    }

    function fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Zx = arguments.length > 3 ? arguments[3] : void 0;
      switch (xx) {
        case 3: {
          const xx = new Int8Array(px);
          return Zx && xx.set(new Int8Array(Zx)), xx
        }
        case 0: {
          const xx = new Uint8Array(px);
          return Zx && xx.set(new Uint8Array(Zx)), xx
        }
        case 4: {
          const xx = "number" !== typeof px ? new Int16Array(px) : new Int16Array(gx ? px / 2 : px);
          return Zx && xx.set(new Int16Array(Zx)), xx
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const xx = "number" !== typeof px ? new Uint16Array(px) : new Uint16Array(gx ? px / 2 : px);
          return Zx && xx.set(new Uint16Array(Zx)), xx
        }
        case 6: {
          const xx = "number" !== typeof px ? new Int32Array(px) : new Int32Array(gx ? px / 4 : px);
          return Zx && xx.set(new Int32Array(Zx)), xx
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const xx = "number" !== typeof px ? new Uint32Array(px) : new Uint32Array(gx ? px / 4 : px);
          return Zx && xx.set(new Uint32Array(Zx)), xx
        }
        case 1: {
          const xx = "number" !== typeof px ? new Float32Array(px) : new Float32Array(gx ? px / 4 : px);
          return Zx && xx.set(new Float32Array(Zx)), xx
        }
      }
      const Px = new Uint8Array(px);
      return Zx && Px.set(new Uint8Array(Zx)), Px
    }
  },
  44002: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx,
      h: () => kx,
      l: () => fx,
      m: () => Px
    });
    const Zx = {};

    function Px(xx) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Zx[xx]) return Zx[xx] = !0, `${xx} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Ux = {};
    let bx = !1,
      Fx = 0;

    function fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Zx = function() {
        if ((gx || bx) && 0 === Fx) {
          const gx = `${xx}.${px}`;
          Ux[gx] || (Ux[gx] = !0, console.warn(`[Babylon.js] ${gx}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return Zx.__isSideEffectStub = !0, Zx
    }

    function zx(xx) {
      return !!xx && !xx.__isSideEffectStub
    }

    function kx(xx, px) {
      return {
        get() {},
        set(xx) {
          Object.defineProperty(this, px, {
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
  43985: (xx, px, gx) => {
    function Zx() {
      return "undefined" !== typeof window
    }

    function Px() {
      return "undefined" !== typeof navigator
    }

    function Ux() {
      return "undefined" !== typeof document
    }

    function bx(xx) {
      let px = "",
        gx = xx.firstChild;
      for (; gx;) 3 === gx.nodeType && (px += gx.textContent), gx = gx.nextSibling;
      return px
    }
    gx.d(px, {
      e: () => bx,
      h: () => Ux,
      k: () => Px,
      o: () => Zx
    })
  },
  44175: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx,
      f: () => Px,
      g: () => Ux
    });
    class Zx extends Error {}
    Zx._setPrototypeOf = Object.setPrototypeOf || ((xx, px) => (xx.__proto__ = px, xx));
    const Px = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Ux extends Zx {
      constructor(xx, px, gx) {
        super(xx), this.errorCode = px, this.innerError = gx, this.name = "RuntimeError", Zx._setPrototypeOf(this, Ux.prototype)
      }
    }
  },
  44160: (xx, px, gx) => {
    gx.d(px, {
      d: () => ex,
      f: () => dx,
      i: () => Tx,
      l: () => Hx,
      p: () => ox,
      q: () => hx,
      s: () => nx,
      u: () => Qx,
      v: () => Lx,
      z: () => Yx
    });
    var Zx = gx(44167),
      Px = gx(43985),
      Ux = gx(40693);
    class bx {}
    bx.FilesToLoad = {};
    var Fx = gx(44175),
      fx = gx(44177),
      zx = gx(40687),
      kx = gx(43995),
      sx = gx(44010),
      ax = gx(42401),
      wx = gx(44018),
      Nx = gx(44181);
    const lx = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Ix extends Fx.g {
      constructor(xx, px) {
        super(xx, Fx.f.LoadFileError), this.name = "LoadFileError", Fx.d._setPrototypeOf(this, Ix.prototype), px instanceof Zx.d ? this.request = px : this.file = px
      }
    }
    class cx extends Fx.g {
      constructor(xx, px) {
        super(xx, Fx.f.RequestFileError), this.request = px, this.name = "RequestFileError", Fx.d._setPrototypeOf(this, cx.prototype)
      }
    }
    class vx extends Fx.g {
      constructor(xx, px) {
        super(xx, Fx.f.ReadFileError), this.file = px, this.name = "ReadFileError", Fx.d._setPrototypeOf(this, vx.prototype)
      }
    }
    const dx = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (gx, Zx, Px) => 0 !== Zx.status || Px >= xx || -1 !== gx.indexOf("file:") ? -1 : Math.pow(2, Px) * px
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: xx => xx,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: xx => xx,
        CleanUrl: xx => xx = xx.replace(/#/gm, "%23")
      },
      Yx = (xx, px) => {
        if ((!xx || 0 !== xx.indexOf("data:")) && dx.CorsBehavior)
          if ("string" === typeof dx.CorsBehavior || dx.CorsBehavior instanceof String) px.crossOrigin = dx.CorsBehavior;
          else {
            const gx = dx.CorsBehavior(xx);
            gx && (px.crossOrigin = gx)
          }
      },
      qx = {
        getRequiredSize: null
      },
      hx = function(xx, px, gx, Px) {
        let Ux, Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          kx = arguments.length > 5 ? arguments[5] : void 0,
          sx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : zx.b.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !sx?._features.forceBitmapOverHTMLImageElement) return gx("LoadImage is only supported in web or BabylonNative environments."), null;
        if (sx?._features.forceBitmapOverHTMLImageElement && "string" !== typeof xx && "undefined" !== typeof Blob) {
          let Zx;
          if (xx instanceof Blob) Zx = xx;
          else {
            const px = xx instanceof ArrayBuffer ? xx : (0, Nx.k)(xx);
            Zx = new Blob([px], {
              type: Fx
            })
          }
          return sx.createImageBitmap(Zx, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...kx
          }).then(px).catch((px => {
            gx && gx("Error while trying to load image: " + xx, px)
          })), null
        }
        let ax = !1;
        if (xx instanceof ArrayBuffer || ArrayBuffer.isView(xx))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let px;
            px = xx instanceof ArrayBuffer ? xx : (0, Nx.k)(xx), Ux = URL.createObjectURL(new Blob([px], {
              type: Fx
            })), ax = !0
          } else Ux = `data:${Fx};base64,` + (0, fx.i)(xx);
        else xx instanceof Blob ? (Ux = URL.createObjectURL(xx), ax = !0) : (Ux = dx.CleanUrl(xx), Ux = dx.PreprocessUrl(Ux));
        const wx = px => {
          if (gx) {
            const Zx = Ux || xx.toString();
            gx(`Error while trying to load image: ${0===Zx.indexOf("http")||Zx.length<=128?Zx:Zx.slice(0,128)+"..."}`, px)
          }
        };
        if (sx?._features.forceBitmapOverHTMLImageElement) return ox(Ux, (Zx => {
          sx.createImageBitmap(new Blob([Zx], {
            type: Fx
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...kx
          }).then((xx => {
            px(xx), ax && URL.revokeObjectURL(Ux)
          })).catch((px => {
            gx && gx("Error while trying to load image: " + xx, px)
          }))
        }), void 0, Px || void 0, !0, ((xx, px) => {
          wx(px)
        })), null;
        const lx = new Image;
        if (qx.getRequiredSize) {
          const px = qx.getRequiredSize(xx);
          px.width && (lx.width = px.width), px.height && (lx.height = px.height)
        }
        Yx(Ux, lx);
        const Ix = [],
          cx = () => {
            for (const xx of Ix) xx.target.removeEventListener(xx.name, xx.handler);
            Ix.length = 0
          };
        Ix.push({
          target: lx,
          name: "load",
          handler: () => {
            cx(), px(lx), ax && lx.src && URL.revokeObjectURL(lx.src)
          }
        }), Ix.push({
          target: lx,
          name: "error",
          handler: xx => {
            cx(), wx(xx), ax && lx.src && URL.revokeObjectURL(lx.src)
          }
        }), Ix.push({
          target: document,
          name: "securitypolicyviolation",
          handler: xx => {
            if (xx.blockedURI !== lx.src || "Fs" === xx.disposition) return;
            cx();
            const px = new Error(`CSP violation of policy ${xx.effectiveDirective} ${xx.blockedURI}. Current policy is ${xx.originalPolicy}`);
            zx.b.UseFallbackTexture = !1, wx(px), ax && lx.src && URL.revokeObjectURL(lx.src), lx.src = ""
          }
        }), (() => {
          for (const xx of Ix) xx.target.addEventListener(xx.name, xx.handler)
        })();
        const vx = "blob:" === Ux.substring(0, 5),
          hx = "data:" === Ux.substring(0, 5),
          nx = () => {
            vx || hx || !Zx.d.IsCustomRequestAvailable ? lx.src = Ux : ox(Ux, ((xx, px, gx) => {
              const Zx = new Blob([xx], {
                  type: !Fx && gx ? gx : Fx
                }),
                Px = URL.createObjectURL(Zx);
              ax = !0, lx.src = Px
            }), void 0, Px || void 0, !0, ((xx, px) => {
              wx(px)
            }))
          },
          Lx = () => {
            Px && Px.loadImage(Ux, lx)
          };
        if (!vx && !hx && Px && Px.enableTexturesOffline) Px.open(Lx, nx);
        else {
          if (-1 !== Ux.indexOf("file:")) {
            const xx = decodeURIComponent(Ux.substring(5).toLowerCase());
            if (bx.FilesToLoad[xx] && "undefined" !== typeof URL) {
              try {
                let px;
                try {
                  px = URL.createObjectURL(bx.FilesToLoad[xx])
                } catch (Tx) {
                  px = URL.createObjectURL(bx.FilesToLoad[xx])
                }
                lx.src = px, ax = !0
              } catch (Cx) {
                lx.src = ""
              }
              return lx
            }
          }
          nx()
        }
        return lx
      },
      nx = (xx, px, gx, Zx, Px) => {
        const bx = new FileReader,
          Fx = {
            onCompleteObservable: new Ux.d,
            abort: () => bx.abort()
          };
        return bx.onloadend = () => Fx.onCompleteObservable.notifyObservers(Fx), Px && (bx.onerror = () => {
          Px(new vx(`Unable to read ${xx.name}`, xx))
        }), bx.onload = xx => {
          px(xx.target.result)
        }, gx && (bx.onprogress = gx), Zx ? bx.readAsArrayBuffer(xx) : bx.readAsText(xx), Fx
      },
      ox = (xx, px, gx, Zx, Px, fx, zx) => {
        if (xx.name) return nx(xx, px, gx, Px, fx ? xx => {
          fx(void 0, xx)
        } : void 0);
        const kx = xx;
        if (-1 !== kx.indexOf("file:")) {
          let xx = decodeURIComponent(kx.substring(5).toLowerCase());
          0 === xx.indexOf("./") && (xx = xx.substring(2));
          const Zx = bx.FilesToLoad[xx];
          if (Zx) return nx(Zx, px, gx, Px, fx ? xx => fx(void 0, new Ix(xx.message, xx.file)) : void 0)
        }
        const {
          match: sx,
          type: Nx
        } = Bx(kx);
        if (sx) {
          const xx = {
            onCompleteObservable: new Ux.d,
            abort: () => () => {}
          };
          try {
            const xx = Px ? ex(kx) : Xx(kx);
            px(xx, void 0, Nx)
          } catch (Fx) {
            fx ? fx(void 0, Fx) : ax.c.Error(Fx.message || "Failed to parse the Data URL")
          }
          return wx.b.SetImmediate((() => {
            xx.onCompleteObservable.notifyObservers(xx)
          })), xx
        }
        return Lx(kx, ((xx, gx) => {
          px(xx, gx?.responseURL, gx?.getResponseHeader("content-type"))
        }), gx, Zx, Px, fx ? xx => {
          fx(xx.request, new Ix(xx.message, xx.request))
        } : void 0, zx)
      },
      Lx = (xx, px, gx, bx, Fx, fx, kx) => {
        null !== bx && (bx ?? (bx = zx.b.LastCreatedScene?.offlineProvider)), xx = dx.CleanUrl(xx), xx = dx.PreprocessUrl(xx);
        const sx = dx.BaseUrl + xx;
        let wx = !1;
        const Nx = {
            onCompleteObservable: new Ux.d,
            abort: () => wx = !0
          },
          lx = () => {
            let xx, Ux = new Zx.d,
              bx = null;
            const zx = () => {
              Ux && (gx && Ux.removeEventListener("progress", gx), xx && Ux.removeEventListener("readystatechange", xx), Ux.removeEventListener("loadend", lx))
            };
            let lx = () => {
              zx(), Nx.onCompleteObservable.notifyObservers(Nx), Nx.onCompleteObservable.clear(), gx = void 0, xx = null, lx = null, fx = void 0, kx = void 0, px = void 0
            };
            Nx.abort = () => {
              wx = !0, lx && lx(), Ux && Ux.readyState !== (XMLHttpRequest.DONE || 4) && Ux.abort(), null !== bx && (clearTimeout(bx), bx = null), Ux = null
            };
            const Ix = xx => {
                const px = xx.message || "Unknown error";
                fx && Ux ? fx(new cx(px, Ux)) : ax.c.Error(px)
              },
              vx = ax => {
                if (Ux) {
                  if (Ux.open("GET", sx), kx) try {
                    kx(Ux)
                  } catch (Nx) {
                    return void Ix(Nx)
                  }
                  Fx && (Ux.responseType = "arraybuffer"), gx && Ux.addEventListener("progress", gx), lx && Ux.addEventListener("loadend", lx), xx = () => {
                    if (!wx && Ux && Ux.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (xx && Ux.removeEventListener("readystatechange", xx), Ux.status >= 200 && Ux.status < 300 || 0 === Ux.status && (!(0, Px.o)() || Cx())) {
                        const xx = Fx ? Ux.response : Ux.responseText;
                        if (null !== xx) {
                          try {
                            px && px(xx, Ux)
                          } catch (Nx) {
                            Ix(Nx)
                          }
                          return
                        }
                      }
                      const gx = dx.DefaultRetryStrategy;
                      if (gx) {
                        const xx = gx(sx, Ux, ax);
                        if (-1 !== xx) return zx(), Ux = new Zx.d, void(bx = setTimeout((() => vx(ax + 1)), xx))
                      }
                      const kx = new cx("Error status: " + Ux.status + " " + Ux.statusText + " - Unable to load " + sx, Ux);
                      fx && fx(kx)
                    }
                  }, Ux.addEventListener("readystatechange", xx), Ux.send()
                }
              };
            vx(0)
          };
        if (bx && bx.enableSceneOffline && !xx.startsWith("blob:")) {
          const Zx = xx => {
              xx && xx.status > 400 ? fx && fx(xx) : lx()
            },
            Px = () => {
              bx && bx.loadFile(dx.BaseUrl + xx, (xx => {
                !wx && px && px(xx), Nx.onCompleteObservable.notifyObservers(Nx)
              }), gx ? xx => {
                !wx && gx && gx(xx)
              } : void 0, Zx, Fx)
            };
          bx.open(Px, Zx)
        } else lx();
        return Nx
      },
      Tx = xx => {
        const {
          match: px,
          type: gx
        } = Bx(xx);
        if (px) return gx || void 0;
        const Zx = xx.lastIndexOf(".");
        switch (xx.substring(Zx + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "lV":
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
      Cx = () => "undefined" !== typeof location && "file:" === location.protocol,
      Hx = xx => lx.test(xx),
      Bx = xx => {
        const px = lx.exec(xx);
        if (null === px || 0 === px.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: px[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function ex(xx) {
      return (0, fx.e)(xx.split(",")[1])
    }
    const Xx = xx => (0, fx.h)(xx.split(",")[1]);
    let yx;
    const Dx = (xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) => {
      yx = {
        DecodeBase64UrlToBinary: xx,
        DecodeBase64UrlToString: px,
        DefaultRetryStrategy: gx.DefaultRetryStrategy,
        BaseUrl: gx.BaseUrl,
        CorsBehavior: gx.CorsBehavior,
        PreprocessUrl: gx.PreprocessUrl,
        IsBase64DataUrl: Zx,
        IsFileURL: Px,
        LoadFile: Ux,
        LoadImage: bx,
        ReadFile: Fx,
        RequestFile: fx,
        SetCorsBehavior: zx
      }, Object.defineProperty(yx, "DefaultRetryStrategy", {
        get: function() {
          return gx.DefaultRetryStrategy
        },
        set: function(xx) {
          gx.DefaultRetryStrategy = xx
        }
      }), Object.defineProperty(yx, "BaseUrl", {
        get: function() {
          return gx.BaseUrl
        },
        set: function(xx) {
          gx.BaseUrl = xx
        }
      }), Object.defineProperty(yx, "PreprocessUrl", {
        get: function() {
          return gx.PreprocessUrl
        },
        set: function(xx) {
          gx.PreprocessUrl = xx
        }
      }), Object.defineProperty(yx, "CorsBehavior", {
        get: function() {
          return gx.CorsBehavior
        },
        set: function(xx) {
          gx.CorsBehavior = xx
        }
      })
    };
    let Jx = !1;

    function Qx() {
      Jx || (Jx = !0, Dx(ex, Xx, dx, Hx, Cx, ox, hx, nx, Lx, Yx), kx.e.loadFile = ox, kx.e.loadImage = hx, sx.n.loadFile = ox)
    }
  },
  44190: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      f: () => Ux,
      g: () => bx
    });
    let Zx = null;

    function Px() {
      if (Zx) return Zx;
      const xx = new ArrayBuffer(4),
        px = new Float32Array(xx),
        gx = new Uint32Array(xx),
        Px = new Uint32Array(512),
        Ux = new Uint32Array(512);
      for (let Zx = 0; Zx < 256; ++Zx) {
        const xx = Zx - 127;
        xx < -24 ? (Px[Zx] = 0, Px[256 | Zx] = 32768, Ux[Zx] = 24, Ux[256 | Zx] = 24) : xx < -14 ? (Px[Zx] = 1024 >> -xx - 14, Px[256 | Zx] = 1024 >> -xx - 14 | 32768, Ux[Zx] = -xx - 1, Ux[256 | Zx] = -xx - 1) : xx <= 15 ? (Px[Zx] = xx + 15 << 10, Px[256 | Zx] = xx + 15 << 10 | 32768, Ux[Zx] = 13, Ux[256 | Zx] = 13) : xx < 128 ? (Px[Zx] = 31744, Px[256 | Zx] = 64512, Ux[Zx] = 24, Ux[256 | Zx] = 24) : (Px[Zx] = 31744, Px[256 | Zx] = 64512, Ux[Zx] = 13, Ux[256 | Zx] = 13)
      }
      const bx = new Uint32Array(2048),
        Fx = new Uint32Array(64),
        fx = new Uint32Array(64);
      for (let Zx = 1; Zx < 1024; ++Zx) {
        let xx = Zx << 13,
          px = 0;
        for (; 0 === (8388608 & xx);) xx <<= 1, px -= 8388608;
        xx &= -8388609, px += 947912704, bx[Zx] = xx | px
      }
      for (let Zx = 1024; Zx < 2048; ++Zx) bx[Zx] = 939524096 + (Zx - 1024 << 13);
      for (let Zx = 1; Zx < 31; ++Zx) Fx[Zx] = Zx << 23;
      Fx[31] = 1199570944, Fx[32] = 2147483648;
      for (let Zx = 33; Zx < 63; ++Zx) Fx[Zx] = 2147483648 + (Zx - 32 << 23);
      Fx[63] = 3347054592;
      for (let Zx = 1; Zx < 64; ++Zx) 32 !== Zx && (fx[Zx] = 1024);
      return Zx = {
        floatView: px,
        uint32View: gx,
        baseTable: Px,
        shiftTable: Ux,
        mantissaTable: bx,
        exponentTable: Fx,
        offsetTable: fx
      }, Zx
    }
    const Ux = 65504;

    function bx(xx) {
      const px = Px();
      px.floatView[0] = xx;
      const gx = px.uint32View[0],
        Zx = gx >> 23 & 511;
      return px.baseTable[Zx] + ((8388607 & gx) >> px.shiftTable[Zx])
    }

    function Fx(xx) {
      const px = Px();
      return px.uint32View[0] = px.mantissaTable[px.offsetTable[xx >> 10] + (1023 & xx)] + px.exponentTable[xx >> 10], px.floatView[0]
    }
  },
  44177: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => Px,
      i: () => Zx
    });
    const Zx = xx => {
        const px = ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx);
        return "function" === typeof px.toBase64 ? px.toBase64() : function(xx) {
          const px = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let gx, Zx, Px, Ux, bx, Fx, fx, zx = "",
            kx = 0;
          for (; kx < xx.length;) gx = xx[kx++], Zx = kx < xx.length ? xx[kx++] : Number.NaN, Px = kx < xx.length ? xx[kx++] : Number.NaN, Ux = gx >> 2, bx = (3 & gx) << 4 | Zx >> 4, Fx = (15 & Zx) << 2 | Px >> 6, fx = 63 & Px, isNaN(Zx) ? Fx = fx = 64 : isNaN(Px) && (fx = 64), zx += px.charAt(Ux) + px.charAt(bx) + px.charAt(Fx) + px.charAt(fx);
          return zx
        }(px)
      },
      Px = xx => atob(xx),
      Ux = xx => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(xx).buffer : function(xx) {
        const px = Px(xx),
          gx = px.length,
          Zx = new Uint8Array(new ArrayBuffer(gx));
        for (let Px = 0; Px < gx; Px++) Zx[Px] = px.charCodeAt(Px);
        return Zx.buffer
      }(xx)
  },
  44018: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      c: () => bx
    });
    let Zx = [];
    class Px {
      static SetImmediate(xx) {
        0 === Zx.length && setTimeout((() => {
          const xx = Zx;
          Zx = [];
          for (const px of xx) px()
        }), 1), Zx.push(xx)
      }
    }

    function Ux(xx, px, gx) {
      try {
        if (xx()) return px(), !0
      } catch (Zx) {
        return gx?.(Zx), !0
      }
      return !1
    }
    const bx = function(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        bx = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Ux(xx, px, gx)) return null;
      const Fx = setInterval((() => {
        Ux(xx, px, gx) ? clearInterval(Fx) : (Px -= Zx, Px < 0 && (clearInterval(Fx), gx?.(new Error("Operation timed out after maximum retries. " + (bx || "")), !0)))
      }), Zx);
      return () => clearInterval(Fx)
    }
  },
  44167: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(Zx.CustomRequestHeaders).length > 0 || Zx.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(xx) {
        return xx = (xx = xx.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(xx) {
        return Zx.SkipRequestModificationForBabylonCDN && (xx.includes("preview.babylonjs.com") || xx.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(xx) {
        const px = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (Zx._ShouldSkipRequestModifications(xx)) return {
          url: xx,
          headers: px
        };
        for (const Px in Zx.CustomRequestHeaders) {
          const xx = Zx.CustomRequestHeaders[Px];
          xx && (px[Px] = xx)
        }
        const gx = {
          setRequestHeader: (xx, gx) => {
            px[xx] = gx
          }
        };
        for (const Px of Zx.CustomRequestModifiers) {
          if (Zx._ShouldSkipRequestModifications(xx)) break;
          const px = Px(gx, xx);
          "string" === typeof px && (xx = px)
        }
        return {
          url: xx,
          headers: px
        }
      }
      static async FetchAsync(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gx = px.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: Px,
            headers: Ux
          } = Zx._CollectCustomizations(Zx._CleanUrl(xx), px.headers ?? {});
          return await fetch(Px, {
            method: gx,
            headers: Ux,
            body: px.body ?? void 0
          })
        }
        return await new Promise(((Px, Ux) => {
          const bx = new Zx;
          bx.responseType = "arraybuffer", bx.addEventListener("readystatechange", (() => {
            if (4 === bx.readyState)
              if (bx.status >= 200 && bx.status < 300) {
                const xx = "undefined" !== typeof Headers ? new Headers : void 0,
                  px = bx.getResponseHeader("Content-Type");
                px && xx && xx.set("Content-Type", px), "undefined" !== typeof Response ? Px(new Response(bx.response, {
                  status: bx.status,
                  statusText: bx.statusText,
                  headers: xx
                })) : Px({
                  ok: !0,
                  status: bx.status,
                  statusText: bx.statusText,
                  headers: {
                    get: xx => bx.getResponseHeader(xx)
                  },
                  arrayBuffer: async () => await Promise.resolve(bx.response)
                })
              } else Ux(new Error(`HTTP ${bx.status} loading '${bx.requestURL}': ${bx.statusText}`))
          })), bx.open(gx, xx, px.headers), bx.send(px.body ?? null)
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
      addEventListener(xx, px, gx) {
        this._xhr.addEventListener(xx, px, gx)
      }
      removeEventListener(xx, px, gx) {
        this._xhr.removeEventListener(xx, px, gx)
      }
      abort() {
        this._xhr.abort()
      }
      send(xx) {
        this._xhr.send(xx)
      }
      open(xx, px, gx) {
        const {
          url: Px,
          headers: Ux
        } = Zx._CollectCustomizations(px, gx);
        this._requestURL = Zx._CleanUrl(Px), this._xhr.open(xx, this._requestURL, !0);
        for (const Zx in Ux) this._xhr.setRequestHeader(Zx, Ux[Zx])
      }
      setRequestHeader(xx, px) {
        this._xhr.setRequestHeader(xx, px)
      }
      getResponseHeader(xx) {
        return this._xhr.getResponseHeader(xx)
      }
    }
    Zx.CustomRequestHeaders = {}, Zx.CustomRequestModifiers = new Array, Zx.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);