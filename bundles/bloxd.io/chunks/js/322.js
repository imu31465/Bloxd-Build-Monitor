export const id = 322;
export const ids = [322];
export const modules = {
  44258: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      g: () => Fb,
      j: () => fb,
      l: () => Xb,
      n: () => mb,
      r: () => rb,
      u: () => Ab
    });
    var Yb = Qb(42366),
      Vb = Qb(44260);

    function Hb(bb, Lb, Qb, Yb) {
      switch (Lb) {
        case 5120: {
          let Lb = bb.getInt8(Qb);
          return Yb && (Lb = Math.max(Lb / 127, -1)), Lb
        }
        case 5121: {
          let Lb = bb.getUint8(Qb);
          return Yb && (Lb /= 255), Lb
        }
        case 5122: {
          let Lb = bb.getInt16(Qb, !0);
          return Yb && (Lb = Math.max(Lb / 32767, -1)), Lb
        }
        case 5123: {
          let Lb = bb.getUint16(Qb, !0);
          return Yb && (Lb /= 65535), Lb
        }
        case 5131:
          return (0, Vb.c)(bb.getUint16(Qb, !0));
        case 5124:
          return bb.getInt32(Qb, !0);
        case 5125:
          return bb.getUint32(Qb, !0);
        case 5126:
          return bb.getFloat32(Qb, !0);
        default:
          throw new Error(`Invalid component type ${Lb}`)
      }
    }

    function Sb(bb, Lb, Qb, Yb, Hb) {
      switch (Lb) {
        case 5120:
          Yb && (Hb = Math.round(127 * Hb)), bb.setInt8(Qb, Hb);
          break;
        case 5121:
          Yb && (Hb = Math.round(255 * Hb)), bb.setUint8(Qb, Hb);
          break;
        case 5122:
          Yb && (Hb = Math.round(32767 * Hb)), bb.setInt16(Qb, Hb, !0);
          break;
        case 5123:
          Yb && (Hb = Math.round(65535 * Hb)), bb.setUint16(Qb, Hb, !0);
          break;
        case 5131:
          bb.setUint16(Qb, (0, Vb.j)(Hb), !0);
          break;
        case 5124:
          bb.setInt32(Qb, Hb, !0);
          break;
        case 5125:
          bb.setUint32(Qb, Hb, !0);
          break;
        case 5126:
          bb.setFloat32(Qb, Hb, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Lb}`)
      }
    }

    function rb(bb) {
      switch (bb) {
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
          throw new Error(`Invalid type '${bb}'`)
      }
    }

    function fb(bb, Lb, Qb, Yb, Vb, fb, mb, Ab) {
      const Fb = new Array(Yb),
        wb = new Array(Yb);
      if (bb instanceof Array) {
        let Vb = Lb / 4;
        const Hb = Qb / 4;
        for (let Lb = 0; Lb < fb; Lb += Yb) {
          for (let Lb = 0; Lb < Yb; Lb++) Fb[Lb] = wb[Lb] = bb[Vb + Lb];
          Ab(wb, Lb);
          for (let Lb = 0; Lb < Yb; Lb++) Fb[Lb] !== wb[Lb] && (bb[Vb + Lb] = wb[Lb]);
          Vb += Hb
        }
      } else {
        const Xb = ArrayBuffer.isView(bb) ? new DataView(bb.buffer, bb.byteOffset, bb.byteLength) : new DataView(bb),
          Gb = rb(Vb);
        for (let bb = 0; bb < fb; bb += Yb) {
          for (let bb = 0, Qb = Lb; bb < Yb; bb++, Qb += Gb) Fb[bb] = wb[bb] = Hb(Xb, Vb, Qb, mb);
          Ab(wb, bb);
          for (let bb = 0, Qb = Lb; bb < Yb; bb++, Qb += Gb) Fb[bb] !== wb[bb] && Sb(Xb, Vb, Qb, mb, wb[bb]);
          Lb += Qb
        }
      }
    }

    function mb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
      const Fb = Lb * rb(Qb),
        wb = mb * Lb;
      if (5126 !== Qb || Hb !== Fb) {
        const Yb = new Float32Array(wb);
        return fb(bb, Vb, Hb, Lb, Qb, wb, Sb, ((bb, Qb) => {
          for (let Vb = 0; Vb < Lb; Vb++) Yb[Qb + Vb] = bb[Vb]
        })), Yb
      }
      if (!(bb instanceof Array || bb instanceof Float32Array) || 0 !== Vb || bb.length !== wb) {
        if (bb instanceof Array) {
          const Lb = Vb / 4;
          return bb.slice(Lb, Lb + wb)
        }
        if (ArrayBuffer.isView(bb)) {
          const Lb = bb.byteOffset + Vb;
          return 0 !== (3 & Lb) && (Yb.d.Warn("Float array must be aligned to 4-bytes border"), Ab = !0), Ab ? new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(bb.buffer, Lb, wb)
        }
        return new Float32Array(bb, Vb, wb)
      }
      return Ab ? bb.slice() : bb
    }

    function Ab(bb, Lb, Qb, Vb, Hb, Sb, mb) {
      const Ab = rb(Qb),
        Fb = function(bb) {
          switch (bb) {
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
              throw new Error(`Invalid component type '${bb}'`)
          }
        }(Qb),
        wb = Sb * Lb;
      if (Array.isArray(bb)) {
        if (0 !== (3 & Vb) || 0 !== (3 & Hb)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const Yb = Vb / 4,
          rb = Hb / 4;
        if (Yb + (Sb - 1) * rb + Lb > bb.length) throw new Error("Last accessed index is out of bounds.");
        if (rb < Lb) throw new Error("Data stride cannot be smaller than the component size.");
        if (rb !== Lb) {
          const Yb = new Fb(wb);
          return fb(bb, Vb, Hb, Lb, Qb, wb, !1, ((bb, Qb) => {
            for (let Vb = 0; Vb < Lb; Vb++) Yb[Qb + Vb] = bb[Vb]
          })), Yb
        }
        return new Fb(bb.slice(Yb, Yb + wb))
      }
      let Xb, Gb = Vb;
      ArrayBuffer.isView(bb) ? (Xb = bb.buffer, Gb += bb.byteOffset) : Xb = bb;
      if (Gb + (Sb - 1) * Hb + Lb * Ab > Xb.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const Tb = Lb * Ab;
      if (Hb < Tb) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Hb !== Tb) {
        const bb = new Fb(wb),
          Qb = new Uint8Array(Xb, Gb),
          Yb = new Uint8Array(bb.buffer),
          Vb = Lb * Ab;
        for (let Lb = 0, rb = 0, fb = 0; Lb < Sb; Lb++, rb += Hb, fb += Vb) Yb.set(Qb.subarray(rb, rb + Vb), fb);
        return bb
      }
      return 1 !== Ab && 0 !== (Gb & Ab - 1) && (Yb.d.Warn("Array must be aligned to border of element size. Data will be copied."), mb = !0), mb ? new Fb(Xb.slice(Gb, Gb + wb * Ab)) : new Fb(Xb, Gb, wb)
    }

    function Fb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
      const Fb = Lb * rb(Qb),
        wb = mb * Lb;
      if (Ab.length !== wb) throw new Error("Output length is not valid");
      if (5126 === Qb && Hb === Fb)
        if (bb instanceof Array) {
          const Lb = Vb / 4;
          Ab.set(bb, Lb)
        } else if (ArrayBuffer.isView(bb)) {
        const Lb = bb.byteOffset + Vb;
        if (0 !== (3 & Lb)) return Yb.d.Warn("Float array must be aligned to 4-bytes border"), void Ab.set(new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)));
        const Qb = new Float32Array(bb.buffer, Lb, wb);
        Ab.set(Qb)
      } else {
        const Lb = new Float32Array(bb, Vb, wb);
        Ab.set(Lb)
      } else fb(bb, Vb, Hb, Lb, Qb, wb, Sb, ((bb, Qb) => {
        for (let Yb = 0; Yb < Lb; Yb++) Ab[Qb + Yb] = bb[Yb]
      }))
    }

    function wb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(bb)) {
        for (let Vb = 0; Vb < Lb; Vb++)
          if (bb[Qb + Vb] - Yb > 65535) return !0;
        return !1
      }
      return 4 === bb.BYTES_PER_ELEMENT
    }

    function Xb(bb) {
      const Lb = bb.buffer;
      if (Lb instanceof ArrayBuffer) return bb;
      const Qb = new ArrayBuffer(bb.byteLength);
      return new Uint8Array(Qb).set(new Uint8Array(Lb, bb.byteOffset, bb.byteLength)), Qb
    }
  },
  44070: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Pb,
      f: () => xb,
      l: () => zb,
      j: () => ob,
      o: () => jb
    });
    class Yb {
      constructor() {
        this.children = []
      }
      isValid(bb) {
        return !0
      }
      process(bb, Lb, Qb) {
        let Yb = "";
        if (this.line) {
          let Qb = this.line;
          const Vb = Lb.processor;
          if (Vb) {
            Vb.lineProcessor && (Qb = Vb.lineProcessor(Qb, Lb.isFragment, Lb.processingContext));
            const Yb = Lb.processor?.attributeKeywordName ?? "attribute",
              Hb = Lb.isFragment && Lb.processor?.varyingFragmentKeywordName ? Lb.processor?.varyingFragmentKeywordName : !Lb.isFragment && Lb.processor?.varyingVertexKeywordName ? Lb.processor?.varyingVertexKeywordName : "varying";
            if (!Lb.isFragment && Vb.attributeProcessor && this.line.startsWith(Yb)) Qb = Vb.attributeProcessor(this.line, bb, Lb.processingContext);
            else if (Vb.varyingProcessor && (Vb.varyingCheck?.(this.line, Lb.isFragment) || !Vb.varyingCheck && this.line.startsWith(Hb))) Qb = Vb.varyingProcessor(this.line, Lb.isFragment, bb, Lb.processingContext);
            else if (Vb.uniformProcessor && Vb.uniformRegexp && Vb.uniformRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformProcessor(this.line, Lb.isFragment, bb, Lb.processingContext));
            else if (Vb.uniformBufferProcessor && Vb.uniformBufferRegexp && Vb.uniformBufferRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformBufferProcessor(this.line, Lb.isFragment, Lb.processingContext), Lb.lookForClosingBracketForUniformBuffer = !0);
            else if (Vb.textureProcessor && Vb.textureRegexp && Vb.textureRegexp.test(this.line)) Qb = Vb.textureProcessor(this.line, Lb.isFragment, bb, Lb.processingContext);
            else if ((Vb.uniformProcessor || Vb.uniformBufferProcessor) && this.line.startsWith("uniform") && !Lb.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Vb.uniformProcessor && (Qb = Vb.uniformProcessor(this.line, Lb.isFragment, bb, Lb.processingContext)) : Vb.uniformBufferProcessor && (Qb = Vb.uniformBufferProcessor(this.line, Lb.isFragment, Lb.processingContext), Lb.lookForClosingBracketForUniformBuffer = !0)
            }
            Lb.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Lb.lookForClosingBracketForUniformBuffer = !1, Vb.endOfUniformBufferProcessor && (Qb = Vb.endOfUniformBufferProcessor(this.line, Lb.isFragment, Lb.processingContext)))
          }
          Yb += Qb + "\n"
        }
        for (const Vb of this.children) Yb += Vb.process(bb, Lb, Qb);
        return this.additionalDefineKey && (bb[this.additionalDefineKey] = this.additionalDefineValue || "true", Qb[this.additionalDefineKey] = bb[this.additionalDefineKey]), Yb
      }
    }
    class Vb {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(bb) {
        this._lines.length = 0;
        for (const Lb of bb) {
          if (!Lb || "\r" === Lb) continue;
          if ("#" === Lb[0]) {
            this._lines.push(Lb);
            continue
          }
          const bb = Lb.trim();
          if (!bb) continue;
          if (bb.startsWith("//")) {
            this._lines.push(Lb);
            continue
          }
          const Qb = bb.indexOf(";");
          if (-1 === Qb) this._lines.push(bb);
          else if (Qb === bb.length - 1) bb.length > 1 && this._lines.push(bb);
          else {
            const bb = Lb.split(";");
            for (let Lb = 0; Lb < bb.length; Lb++) {
              let Qb = bb[Lb];
              Qb && (Qb = Qb.trim(), Qb && this._lines.push(Qb + (Lb !== bb.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Hb extends Yb {
      process(bb, Lb, Qb) {
        for (let Yb = 0; Yb < this.children.length; Yb++) {
          const Vb = this.children[Yb];
          if (Vb.isValid(bb)) return Vb.process(bb, Lb, Qb)
        }
        return ""
      }
    }
    class Sb extends Yb {
      isValid(bb) {
        return this.testExpression.isTrue(bb)
      }
    }
    class rb {
      isTrue(bb) {
        return !0
      }
      static postfixToInfix(bb) {
        const Lb = [];
        for (const Qb of bb)
          if (void 0 === rb._OperatorPriority[Qb]) Lb.push(Qb);
          else {
            const bb = Lb[Lb.length - 1],
              Yb = Lb[Lb.length - 2];
            Lb.length -= 2, Lb.push(`(${Yb}${Qb}${bb})`)
          } return Lb[Lb.length - 1]
      }
      static infixToPostfix(bb) {
        const Lb = rb._InfixToPostfixCache.get(bb);
        if (Lb) return Lb.accessTime = Date.now(), Lb.result;
        if (!bb.includes("&&") && !bb.includes("||") && !bb.includes(")") && !bb.includes("(")) return [bb];
        const Qb = [];
        let Yb = -1;
        const Vb = () => {
            Ab = Ab.trim(), "" !== Ab && (Qb.push(Ab), Ab = "")
          },
          Hb = bb => {
            Yb < rb._Stack.length - 1 && (rb._Stack[++Yb] = bb)
          },
          Sb = () => rb._Stack[Yb],
          fb = () => -1 === Yb ? "!!INVALID EXPRESSION!!" : rb._Stack[Yb--];
        let mb = 0,
          Ab = "";
        for (; mb < bb.length;) {
          const Lb = bb.charAt(mb),
            Fb = mb < bb.length - 1 ? bb.substring(mb, 2 + mb) : "";
          if ("(" === Lb) Ab = "", Hb(Lb);
          else if (")" === Lb) {
            for (Vb(); - 1 !== Yb && "(" !== Sb();) Qb.push(fb());
            fb()
          } else if (rb._OperatorPriority[Fb] > 1) {
            for (Vb(); - 1 !== Yb && rb._OperatorPriority[Sb()] >= rb._OperatorPriority[Fb];) Qb.push(fb());
            Hb(Fb), mb++
          } else Ab += Lb;
          mb++
        }
        for (Vb(); - 1 !== Yb;) "(" === Sb() ? fb() : Qb.push(fb());
        return rb._InfixToPostfixCache.size >= rb.InfixToPostfixCacheLimitSize && rb.ClearCache(), rb._InfixToPostfixCache.set(bb, {
          result: Qb,
          accessTime: Date.now()
        }), Qb
      }
      static ClearCache() {
        const bb = Array.from(rb._InfixToPostfixCache.entries()).sort(((bb, Lb) => bb[1].accessTime - Lb[1].accessTime));
        for (let Lb = 0; Lb < rb.InfixToPostfixCacheCleanupSize; Lb++) rb._InfixToPostfixCache.delete(bb[Lb][0])
      }
    }
    rb.InfixToPostfixCacheLimitSize = 5e4, rb.InfixToPostfixCacheCleanupSize = 25e3, rb._InfixToPostfixCache = new Map, rb._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, rb._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class fb extends rb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = bb, this.not = Lb
      }
      isTrue(bb) {
        let Lb = void 0 !== bb[this.define];
        return this.not && (Lb = !Lb), Lb
      }
    }
    class mb extends rb {
      isTrue(bb) {
        return this.leftOperand.isTrue(bb) || this.rightOperand.isTrue(bb)
      }
    }
    class Ab extends rb {
      isTrue(bb) {
        return this.leftOperand.isTrue(bb) && this.rightOperand.isTrue(bb)
      }
    }
    class Fb extends rb {
      constructor(bb, Lb, Qb) {
        super(), this.define = bb, this.operand = Lb, this.testValue = Qb
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(bb) {
        let Lb = !1;
        const Qb = parseInt(void 0 != bb[this.define] ? bb[this.define] : this.define),
          Yb = parseInt(void 0 != bb[this.testValue] ? bb[this.testValue] : this.testValue);
        if (isNaN(Qb) || isNaN(Yb)) return !1;
        switch (this.operand) {
          case ">":
            Lb = Qb > Yb;
            break;
          case "<":
            Lb = Qb < Yb;
            break;
          case "<=":
            Lb = Qb <= Yb;
            break;
          case ">=":
            Lb = Qb >= Yb;
            break;
          case "==":
            Lb = Qb === Yb;
            break;
          case "!=":
            Lb = Qb !== Yb
        }
        return Lb
      }
    }
    var wb = Qb(44066),
      Xb = Qb(44060);
    const Gb = /defined\s*?\((.+?)\)/g,
      Tb = /defined\s*?\[(.+?)\]/g,
      kb = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      ib = /__decl__/,
      ab = /light\{X\}.(\w*)/g,
      lb = /\{X\}/g,
      Nb = [],
      sb = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function xb(bb) {
      bb.processor && bb.processor.initializeShaders && bb.processor.initializeShaders(bb.processingContext)
    }

    function zb(bb, Lb, Qb, Yb) {
      Lb.processor?.preProcessShaderCode && (bb = Lb.processor.preProcessShaderCode(bb, Lb.isFragment)), ob(bb, Lb, (bb => {
        Lb.processCodeAfterIncludes && (bb = Lb.processCodeAfterIncludes(Lb.isFragment ? "fragment" : "vertex", bb, Lb.defines));
        const Vb = function(bb, Lb, Qb) {
          let Yb = function(bb, Lb) {
            if (Lb.processor?.noPrecision) return bb;
            const Qb = Lb.shouldUseHighPrecisionShader; - 1 === bb.indexOf("precision highp float") ? bb = Qb ? "precision highp float;\n" + bb : "precision mediump float;\n" + bb : Qb || (bb = bb.replace("precision highp float", "precision mediump float"));
            return bb
          }(bb, Lb);
          if (!Lb.processor) return Yb;
          if (0 === Lb.processor.shaderLanguage && -1 !== Yb.indexOf("#version 3") && (Yb = Yb.replace("#version 300 es", ""), !Lb.processor.parseGLES3)) return Yb;
          const Vb = Lb.defines,
            Hb = Mb(Lb, Qb);
          Lb.processor.preProcessor && (Yb = Lb.processor.preProcessor(Yb, Vb, Hb, Lb.isFragment, Lb.processingContext));
          const Sb = {};
          Yb = pb(Yb, Hb, Lb, Sb), Lb.processor.postProcessor && (Yb = Lb.processor.postProcessor(Yb, Vb, Lb.isFragment, Lb.processingContext, Qb ? {
            drawBuffersExtensionDisabled: !Qb.getCaps().drawBuffersExtension
          } : {}, Hb, Sb));
          Qb?._features.needShaderCodeInlining && (Yb = Qb.inlineShaderCode(Yb));
          return Yb
        }(bb, Lb, Yb);
        Qb(Vb, bb)
      }))
    }

    function Pb(bb, Lb, Qb) {
      return Qb.processor && Qb.processor.finalizeShaders ? Qb.processor.finalizeShaders(bb, Lb, Qb.processingContext) : {
        vertexCode: bb,
        fragmentCode: Lb
      }
    }

    function gb(bb) {
      const Lb = /defined\((.+)\)/.exec(bb);
      if (Lb && Lb.length) return new fb(Lb[1].trim(), "!" === bb[0]);
      const Qb = ["==", "!=", ">=", "<=", "<", ">"];
      let Yb = "",
        Vb = 0;
      for (Yb of Qb)
        if (Vb = bb.indexOf(Yb), Vb > -1) break;
      if (-1 === Vb) return new fb(bb);
      const Hb = bb.substring(0, Vb).trim(),
        Sb = bb.substring(Vb + Yb.length).trim();
      return new Fb(Hb, Yb, Sb)
    }

    function Jb(bb, Lb) {
      const Qb = new Sb,
        Yb = bb.substring(0, Lb);
      let Vb = bb.substring(Lb);
      return Vb = Vb.substring(0, (Vb.indexOf("//") + 1 || Vb.length + 1) - 1).trim(), Qb.testExpression = "#ifdef" === Yb ? new fb(Vb) : "#ifndef" === Yb ? new fb(Vb, !0) : function(bb) {
        bb = bb.replace(Gb, "defined[$1]");
        const Lb = rb.infixToPostfix(bb),
          Qb = [];
        for (const Vb of Lb)
          if ("||" !== Vb && "&&" !== Vb) Qb.push(Vb);
          else if (Qb.length >= 2) {
          let bb = Qb[Qb.length - 1],
            Lb = Qb[Qb.length - 2];
          Qb.length -= 2;
          const Yb = "&&" == Vb ? new Ab : new mb;
          "string" === typeof bb && (bb = bb.replace(Tb, "defined($1)")), "string" === typeof Lb && (Lb = Lb.replace(Tb, "defined($1)")), Yb.leftOperand = "string" === typeof Lb ? gb(Lb) : Lb, Yb.rightOperand = "string" === typeof bb ? gb(bb) : bb, Qb.push(Yb)
        }
        let Yb = Qb[Qb.length - 1];
        return "string" === typeof Yb && (Yb = Yb.replace(Tb, "defined($1)")), "string" === typeof Yb ? gb(Yb) : Yb
      }(Vb), Qb
    }

    function eb(bb, Lb, Qb, Vb) {
      let Hb;
      for (; Kb(bb, Qb, Vb);) {
        Hb = bb.currentLine;
        const Sb = Hb.substring(0, 5).toLowerCase();
        if ("#else" === Sb) {
          const Qb = new Yb;
          return Lb.children.push(Qb), void Kb(bb, Qb, Vb)
        }
        if ("#elif" === Sb) {
          const bb = Jb(Hb, 5);
          Lb.children.push(bb), Qb = bb
        }
      }
    }

    function Kb(bb, Lb, Qb) {
      for (; bb.canRead;) {
        bb.lineIndex++;
        const Vb = bb.currentLine;
        if (Vb.indexOf("#") >= 0) {
          const Yb = sb.exec(Vb);
          if (Yb && Yb.length) {
            switch (Yb[0]) {
              case "#ifdef": {
                const Yb = new Hb;
                Lb.children.push(Yb);
                const Sb = Jb(Vb, 6);
                Yb.children.push(Sb), eb(bb, Yb, Sb, Qb);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const Yb = new Hb;
                Lb.children.push(Yb);
                const Sb = Jb(Vb, 7);
                Yb.children.push(Sb), eb(bb, Yb, Sb, Qb);
                break
              }
              case "#if": {
                const Yb = new Hb,
                  Sb = Jb(Vb, 3);
                Lb.children.push(Yb), Yb.children.push(Sb), eb(bb, Yb, Sb, Qb);
                break
              }
            }
            continue
          }
        }
        const Sb = new Yb;
        if (Sb.line = Vb, Lb.children.push(Sb), "#" === Vb[0] && "d" === Vb[1]) {
          const bb = Vb.replace(";", "").split(" ");
          Sb.additionalDefineKey = bb[1], 3 === bb.length && (Sb.additionalDefineValue = bb[2])
        }
      }
      return !1
    }

    function pb(bb, Lb, Qb, Hb) {
      const Sb = new Yb,
        rb = new Vb;
      return rb.lineIndex = -1, rb.lines = bb.split("\n"), Kb(rb, Sb, Hb), Sb.process(Lb, Qb, Hb)
    }

    function Mb(bb, Lb) {
      const Qb = bb.defines,
        Yb = {};
      for (const Vb of Qb) {
        const bb = Vb.replace("#define", "").replace(";", "").trim().split(" ");
        Yb[bb[0]] = bb.length > 1 ? bb[1] : ""
      }
      return 0 === bb.processor?.shaderLanguage && (Yb.GL_ES = "true"), Yb.__VERSION__ = bb.version, Yb[bb.platformName] = "true", (0, Xb.m)(Yb, Lb?.isNDCHalfZRange, Lb?.Irb, Lb?.useExactSrgbConversions), Yb
    }

    function ob(bb, Lb, Qb) {
      let Yb;
      for (Nb.length = 0; null !== (Yb = kb.exec(bb));) Nb.push(Yb);
      let Vb = [bb],
        Hb = !1;
      for (const rb of Nb) {
        let bb = rb[1];
        if (-1 !== bb.indexOf("__decl__") && (bb = bb.replace(ib, ""), Lb.supportsUniformBuffers && (bb = bb.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), bb += "Declaration"), !Lb.includesShadersStore[bb]) {
          const Yb = Lb.shadersRepository + "ShadersInclude/" + bb + ".fx";
          return void jb.loadFile(Yb, (Yb => {
            Lb.includesShadersStore[bb] = Yb, ob(Vb.join(""), Lb, Qb)
          }))
        } {
          let Qb = Lb.includesShadersStore[bb];
          if (rb[2]) {
            const bb = rb[3].split(",");
            for (let Lb = 0; Lb < bb.length; Lb += 2) {
              const Yb = new RegExp(bb[Lb], "g"),
                Vb = bb[Lb + 1];
              Qb = Qb.replace(Yb, Vb)
            }
          }
          if (rb[4]) {
            const bb = rb[5];
            if (-1 !== bb.indexOf("..")) {
              const Yb = bb.split(".."),
                Vb = parseInt(Yb[0]);
              let Hb = parseInt(Yb[1]),
                Sb = Qb.slice(0);
              Qb = "", isNaN(Hb) && (Hb = Lb.indexParameters[Yb[1]]);
              for (let bb = Vb; bb < Hb; bb++) Lb.supportsUniformBuffers || (Sb = Sb.replace(ab, ((bb, Lb) => Lb + "{X}"))), Qb += Sb.replace(lb, bb.toString()) + "\n"
            } else Lb.supportsUniformBuffers || (Qb = Qb.replace(ab, ((bb, Lb) => Lb + "{X}"))), Qb = Qb.replace(lb, bb)
          }
          const Yb = [];
          for (const bb of Vb) {
            const Lb = bb.split(rb[0]);
            for (let bb = 0; bb < Lb.length - 1; bb++) Yb.push(Lb[bb]), Yb.push(Qb);
            Yb.push(Lb[Lb.length - 1])
          }
          Vb = Yb, Hb = Hb || Qb.indexOf("#include<") >= 0 || Qb.indexOf("#include <") >= 0
        }
      }
      Nb.length = 0;
      const Sb = Vb.join("");
      Hb ? ob(Sb.toString(), Lb, Qb) : Qb(Sb)
    }
    const jb = {
      loadFile: (bb, Lb, Qb, Yb, Vb, Hb) => {
        throw (0, wb.h)("FileTools")
      }
    }
  },
  44060: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      i: () => Hb,
      m: () => rb,
      q: () => Sb,
      s: () => fb
    });
    var Yb = Qb(44066);
    const Vb = {};

    function Hb(bb, Lb) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Lb ? Lb + "\n" : "") + bb
    }

    function Sb(bb, Lb, Qb, Hb, Sb, rb, fb) {
      const mb = fb || Vb.loadFile;
      if (!mb) throw (0, Yb.h)("FileTools");
      return mb(bb, Lb, Qb, Hb, Sb, rb)
    }

    function rb(bb, Lb, Qb, Yb) {
      if (bb) return Lb ? bb.IS_NDC_HALF_ZRANGE = "" : delete bb.IS_NDC_HALF_ZRANGE, Qb ? bb.USE_REVERSE_DEPTHBUFFER = "" : delete bb.USE_REVERSE_DEPTHBUFFER, void(Yb ? bb.USE_EXACT_SRGB_CONVERSIONS = "" : delete bb.USE_EXACT_SRGB_CONVERSIONS);
      {
        let bb = "";
        return Lb && (bb += "#define IS_NDC_HALF_ZRANGE"), Qb && (bb && (bb += "\n"), bb += "#define USE_REVERSE_DEPTHBUFFER"), Yb && (bb && (bb += "\n"), bb += "#define USE_EXACT_SRGB_CONVERSIONS"), bb
      }
    }

    function fb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yb = arguments.length > 3 ? arguments[3] : void 0;
      switch (bb) {
        case 3: {
          const bb = new Int8Array(Lb);
          return Yb && bb.set(new Int8Array(Yb)), bb
        }
        case 0: {
          const bb = new Uint8Array(Lb);
          return Yb && bb.set(new Uint8Array(Yb)), bb
        }
        case 4: {
          const bb = "number" !== typeof Lb ? new Int16Array(Lb) : new Int16Array(Qb ? Lb / 2 : Lb);
          return Yb && bb.set(new Int16Array(Yb)), bb
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const bb = "number" !== typeof Lb ? new Uint16Array(Lb) : new Uint16Array(Qb ? Lb / 2 : Lb);
          return Yb && bb.set(new Uint16Array(Yb)), bb
        }
        case 6: {
          const bb = "number" !== typeof Lb ? new Int32Array(Lb) : new Int32Array(Qb ? Lb / 4 : Lb);
          return Yb && bb.set(new Int32Array(Yb)), bb
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const bb = "number" !== typeof Lb ? new Uint32Array(Lb) : new Uint32Array(Qb ? Lb / 4 : Lb);
          return Yb && bb.set(new Uint32Array(Yb)), bb
        }
        case 1: {
          const bb = "number" !== typeof Lb ? new Float32Array(Lb) : new Float32Array(Qb ? Lb / 4 : Lb);
          return Yb && bb.set(new Float32Array(Yb)), bb
        }
      }
      const Vb = new Uint8Array(Lb);
      return Yb && Vb.set(new Uint8Array(Yb)), Vb
    }
  },
  44066: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb,
      d: () => Ab,
      e: () => fb,
      h: () => Vb
    });
    const Yb = {};

    function Vb(bb) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Yb[bb]) return Yb[bb] = !0, `${bb} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Hb = {};
    let Sb = !1,
      rb = 0;

    function fb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Yb = function() {
        if ((Qb || Sb) && 0 === rb) {
          const Qb = `${bb}.${Lb}`;
          Hb[Qb] || (Hb[Qb] = !0, console.warn(`[Babylon.js] ${Qb}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return Yb.__isSideEffectStub = !0, Yb
    }

    function mb(bb) {
      return !!bb && !bb.__isSideEffectStub
    }

    function Ab(bb, Lb) {
      return {
        get() {},
        set(bb) {
          Object.defineProperty(this, Lb, {
            value: bb,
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
  44044: (bb, Lb, Qb) => {
    function Yb() {
      return "undefined" !== typeof window
    }

    function Vb() {
      return "undefined" !== typeof navigator
    }

    function Hb() {
      return "undefined" !== typeof document
    }

    function Sb(bb) {
      let Lb = "",
        Qb = bb.firstChild;
      for (; Qb;) 3 === Qb.nodeType && (Lb += Qb.textContent), Qb = Qb.nextSibling;
      return Lb
    }
    Qb.d(Lb, {
      d: () => Sb,
      e: () => Hb,
      f: () => Vb,
      g: () => Yb
    })
  },
  44241: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      e: () => Vb,
      f: () => Hb
    });
    class Yb extends Error {}
    Yb._setPrototypeOf = Object.setPrototypeOf || ((bb, Lb) => (bb.__proto__ = Lb, bb));
    const Vb = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Hb extends Yb {
      constructor(bb, Lb, Qb) {
        super(bb), this.errorCode = Lb, this.innerError = Qb, this.name = "RuntimeError", Yb._setPrototypeOf(this, Hb.prototype)
      }
    }
  },
  44226: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Mb,
      e: () => lb,
      f: () => Jb,
      g: () => Kb,
      k: () => Pb,
      n: () => xb,
      o: () => zb,
      p: () => Ob,
      r: () => gb,
      t: () => Nb
    });
    var Yb = Qb(44234),
      Vb = Qb(44044),
      Hb = Qb(40655);
    class Sb {}
    Sb.FilesToLoad = {};
    var rb = Qb(44241),
      fb = Qb(44250),
      mb = Qb(40647),
      Ab = Qb(44060),
      Fb = Qb(44070),
      wb = Qb(42366),
      Xb = Qb(44076),
      Gb = Qb(44258);
    const Tb = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class kb extends rb.f {
      constructor(bb, Lb) {
        super(bb, rb.e.LoadFileError), this.name = "LoadFileError", rb.c._setPrototypeOf(this, kb.prototype), Lb instanceof Yb.e ? this.request = Lb : this.file = Lb
      }
    }
    class ib extends rb.f {
      constructor(bb, Lb) {
        super(bb, rb.e.RequestFileError), this.request = Lb, this.name = "RequestFileError", rb.c._setPrototypeOf(this, ib.prototype)
      }
    }
    class ab extends rb.f {
      constructor(bb, Lb) {
        super(bb, rb.e.ReadFileError), this.file = Lb, this.name = "ReadFileError", rb.c._setPrototypeOf(this, ab.prototype)
      }
    }
    const lb = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (Qb, Yb, Vb) => 0 !== Yb.status || Vb >= bb || -1 !== Qb.indexOf("file:") ? -1 : Math.pow(2, Vb) * Lb
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: bb => bb,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: bb => bb,
        CleanUrl: bb => bb = bb.replace(/#/gm, "%23")
      },
      Nb = (bb, Lb) => {
        if ((!bb || 0 !== bb.indexOf("data:")) && lb.CorsBehavior)
          if ("string" === typeof lb.CorsBehavior || lb.CorsBehavior instanceof String) Lb.crossOrigin = lb.CorsBehavior;
          else {
            const Qb = lb.CorsBehavior(bb);
            Qb && (Lb.crossOrigin = Qb)
          }
      },
      sb = {
        getRequiredSize: null
      },
      xb = function(bb, Lb, Qb, Vb) {
        let Hb, rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          Ab = arguments.length > 5 ? arguments[5] : void 0,
          Fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mb.e.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Fb?._features.forceBitmapOverHTMLImageElement) return Qb("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Fb?._features.forceBitmapOverHTMLImageElement && "string" !== typeof bb && "undefined" !== typeof Blob) {
          let Yb;
          if (bb instanceof Blob) Yb = bb;
          else {
            const Lb = bb instanceof ArrayBuffer ? bb : (0, Gb.l)(bb);
            Yb = new Blob([Lb], {
              type: rb
            })
          }
          return Fb.createImageBitmap(Yb, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Ab
          }).then(Lb).catch((Lb => {
            Qb && Qb("Error while trying to load image: " + bb, Lb)
          })), null
        }
        let wb = !1;
        if (bb instanceof ArrayBuffer || ArrayBuffer.isView(bb))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Lb;
            Lb = bb instanceof ArrayBuffer ? bb : (0, Gb.l)(bb), Hb = URL.createObjectURL(new Blob([Lb], {
              type: rb
            })), wb = !0
          } else Hb = `data:${rb};base64,` + (0, fb.i)(bb);
        else bb instanceof Blob ? (Hb = URL.createObjectURL(bb), wb = !0) : (Hb = lb.CleanUrl(bb), Hb = lb.PreprocessUrl(Hb));
        const Xb = Lb => {
          if (Qb) {
            const Yb = Hb || bb.toString();
            Qb(`Error while trying to load image: ${0===Yb.indexOf("http")||Yb.length<=128?Yb:Yb.slice(0,128)+"..."}`, Lb)
          }
        };
        if (Fb?._features.forceBitmapOverHTMLImageElement) return Pb(Hb, (Yb => {
          Fb.createImageBitmap(new Blob([Yb], {
            type: rb
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Ab
          }).then((bb => {
            Lb(bb), wb && URL.revokeObjectURL(Hb)
          })).catch((Lb => {
            Qb && Qb("Error while trying to load image: " + bb, Lb)
          }))
        }), void 0, Vb || void 0, !0, ((bb, Lb) => {
          Xb(Lb)
        })), null;
        const Tb = new Image;
        if (sb.getRequiredSize) {
          const Lb = sb.getRequiredSize(bb);
          Lb.width && (Tb.width = Lb.width), Lb.height && (Tb.height = Lb.height)
        }
        Nb(Hb, Tb);
        const kb = [],
          ib = () => {
            for (const bb of kb) bb.target.removeEventListener(bb.name, bb.handler);
            kb.length = 0
          };
        kb.push({
          target: Tb,
          name: "load",
          handler: () => {
            ib(), Lb(Tb), wb && Tb.src && URL.revokeObjectURL(Tb.src)
          }
        }), kb.push({
          target: Tb,
          name: "error",
          handler: bb => {
            ib(), Xb(bb), wb && Tb.src && URL.revokeObjectURL(Tb.src)
          }
        }), kb.push({
          target: document,
          name: "securitypolicyviolation",
          handler: bb => {
            if (bb.blockedURI !== Tb.src || "FF" === bb.disposition) return;
            ib();
            const Lb = new Error(`CSP violation of policy ${bb.effectiveDirective} ${bb.blockedURI}. Current policy is ${bb.originalPolicy}`);
            mb.e.UseFallbackTexture = !1, Xb(Lb), wb && Tb.src && URL.revokeObjectURL(Tb.src), Tb.src = ""
          }
        }), (() => {
          for (const bb of kb) bb.target.addEventListener(bb.name, bb.handler)
        })();
        const ab = "blob:" === Hb.substring(0, 5),
          xb = "data:" === Hb.substring(0, 5),
          zb = () => {
            ab || xb || !Yb.e.IsCustomRequestAvailable ? Tb.src = Hb : Pb(Hb, ((bb, Lb, Qb) => {
              const Yb = new Blob([bb], {
                  type: !rb && Qb ? Qb : rb
                }),
                Vb = URL.createObjectURL(Yb);
              wb = !0, Tb.src = Vb
            }), void 0, Vb || void 0, !0, ((bb, Lb) => {
              Xb(Lb)
            }))
          },
          gb = () => {
            Vb && Vb.loadImage(Hb, Tb)
          };
        if (!ab && !xb && Vb && Vb.enableTexturesOffline) Vb.open(gb, zb);
        else {
          if (-1 !== Hb.indexOf("file:")) {
            const bb = decodeURIComponent(Hb.substring(5).toLowerCase());
            if (Sb.FilesToLoad[bb] && "undefined" !== typeof URL) {
              try {
                let Lb;
                try {
                  Lb = URL.createObjectURL(Sb.FilesToLoad[bb])
                } catch (Jb) {
                  Lb = URL.createObjectURL(Sb.FilesToLoad[bb])
                }
                Tb.src = Lb, wb = !0
              } catch (eb) {
                Tb.src = ""
              }
              return Tb
            }
          }
          zb()
        }
        return Tb
      },
      zb = (bb, Lb, Qb, Yb, Vb) => {
        const Sb = new FileReader,
          rb = {
            onCompleteObservable: new Hb.c,
            abort: () => Sb.abort()
          };
        return Sb.onloadend = () => rb.onCompleteObservable.notifyObservers(rb), Vb && (Sb.onerror = () => {
          Vb(new ab(`Unable to read ${bb.name}`, bb))
        }), Sb.onload = bb => {
          Lb(bb.target.result)
        }, Qb && (Sb.onprogress = Qb), Yb ? Sb.readAsArrayBuffer(bb) : Sb.readAsText(bb), rb
      },
      Pb = (bb, Lb, Qb, Yb, Vb, fb, mb) => {
        if (bb.name) return zb(bb, Lb, Qb, Vb, fb ? bb => {
          fb(void 0, bb)
        } : void 0);
        const Ab = bb;
        if (-1 !== Ab.indexOf("file:")) {
          let bb = decodeURIComponent(Ab.substring(5).toLowerCase());
          0 === bb.indexOf("./") && (bb = bb.substring(2));
          const Yb = Sb.FilesToLoad[bb];
          if (Yb) return zb(Yb, Lb, Qb, Vb, fb ? bb => fb(void 0, new kb(bb.message, bb.file)) : void 0)
        }
        const {
          match: Fb,
          type: Gb
        } = pb(Ab);
        if (Fb) {
          const bb = {
            onCompleteObservable: new Hb.c,
            abort: () => () => {}
          };
          try {
            const bb = Vb ? Mb(Ab) : ob(Ab);
            Lb(bb, void 0, Gb)
          } catch (rb) {
            fb ? fb(void 0, rb) : wb.d.Error(rb.message || "Failed to parse the Data URL")
          }
          return Xb.d.SetImmediate((() => {
            bb.onCompleteObservable.notifyObservers(bb)
          })), bb
        }
        return gb(Ab, ((bb, Qb) => {
          Lb(bb, Qb?.responseURL, Qb?.getResponseHeader("content-type"))
        }), Qb, Yb, Vb, fb ? bb => {
          fb(bb.request, new kb(bb.message, bb.request))
        } : void 0, mb)
      },
      gb = (bb, Lb, Qb, Sb, rb, fb, Ab) => {
        null !== Sb && (Sb ?? (Sb = mb.e.LastCreatedScene?.offlineProvider)), bb = lb.CleanUrl(bb), bb = lb.PreprocessUrl(bb);
        const Fb = lb.BaseUrl + bb;
        let Xb = !1;
        const Gb = {
            onCompleteObservable: new Hb.c,
            abort: () => Xb = !0
          },
          Tb = () => {
            let bb, Hb = new Yb.e,
              Sb = null;
            const mb = () => {
              Hb && (Qb && Hb.removeEventListener("progress", Qb), bb && Hb.removeEventListener("readystatechange", bb), Hb.removeEventListener("loadend", Tb))
            };
            let Tb = () => {
              mb(), Gb.onCompleteObservable.notifyObservers(Gb), Gb.onCompleteObservable.clear(), Qb = void 0, bb = null, Tb = null, fb = void 0, Ab = void 0, Lb = void 0
            };
            Gb.abort = () => {
              Xb = !0, Tb && Tb(), Hb && Hb.readyState !== (XMLHttpRequest.DONE || 4) && Hb.abort(), null !== Sb && (clearTimeout(Sb), Sb = null), Hb = null
            };
            const kb = bb => {
                const Lb = bb.message || "Unknown error";
                fb && Hb ? fb(new ib(Lb, Hb)) : wb.d.Error(Lb)
              },
              ab = wb => {
                if (Hb) {
                  if (Hb.open("GET", Fb), Ab) try {
                    Ab(Hb)
                  } catch (Gb) {
                    return void kb(Gb)
                  }
                  rb && (Hb.responseType = "arraybuffer"), Qb && Hb.addEventListener("progress", Qb), Tb && Hb.addEventListener("loadend", Tb), bb = () => {
                    if (!Xb && Hb && Hb.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (bb && Hb.removeEventListener("readystatechange", bb), Hb.status >= 200 && Hb.status < 300 || 0 === Hb.status && (!(0, Vb.g)() || eb())) {
                        const bb = rb ? Hb.response : Hb.responseText;
                        if (null !== bb) {
                          try {
                            Lb && Lb(bb, Hb)
                          } catch (Gb) {
                            kb(Gb)
                          }
                          return
                        }
                      }
                      const Qb = lb.DefaultRetryStrategy;
                      if (Qb) {
                        const bb = Qb(Fb, Hb, wb);
                        if (-1 !== bb) return mb(), Hb = new Yb.e, void(Sb = setTimeout((() => ab(wb + 1)), bb))
                      }
                      const Ab = new ib("Error status: " + Hb.status + " " + Hb.statusText + " - Unable to load " + Fb, Hb);
                      fb && fb(Ab)
                    }
                  }, Hb.addEventListener("readystatechange", bb), Hb.send()
                }
              };
            ab(0)
          };
        if (Sb && Sb.enableSceneOffline && !bb.startsWith("blob:")) {
          const Yb = bb => {
              bb && bb.status > 400 ? fb && fb(bb) : Tb()
            },
            Vb = () => {
              Sb && Sb.loadFile(lb.BaseUrl + bb, (bb => {
                !Xb && Lb && Lb(bb), Gb.onCompleteObservable.notifyObservers(Gb)
              }), Qb ? bb => {
                !Xb && Qb && Qb(bb)
              } : void 0, Yb, rb)
            };
          Sb.open(Vb, Yb)
        } else Tb();
        return Gb
      },
      Jb = bb => {
        const {
          match: Lb,
          type: Qb
        } = pb(bb);
        if (Lb) return Qb || void 0;
        const Yb = bb.lastIndexOf(".");
        switch (bb.substring(Yb + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "jR":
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
      eb = () => "undefined" !== typeof location && "file:" === location.protocol,
      Kb = bb => Tb.test(bb),
      pb = bb => {
        const Lb = Tb.exec(bb);
        if (null === Lb || 0 === Lb.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Lb[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function Mb(bb) {
      return (0, fb.e)(bb.split(",")[1])
    }
    const ob = bb => (0, fb.h)(bb.split(",")[1]);
    let jb;
    const Ib = (bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) => {
      jb = {
        DecodeBase64UrlToBinary: bb,
        DecodeBase64UrlToString: Lb,
        DefaultRetryStrategy: Qb.DefaultRetryStrategy,
        BaseUrl: Qb.BaseUrl,
        CorsBehavior: Qb.CorsBehavior,
        PreprocessUrl: Qb.PreprocessUrl,
        IsBase64DataUrl: Yb,
        IsFileURL: Vb,
        LoadFile: Hb,
        LoadImage: Sb,
        ReadFile: rb,
        RequestFile: fb,
        SetCorsBehavior: mb
      }, Object.defineProperty(jb, "DefaultRetryStrategy", {
        get: function() {
          return Qb.DefaultRetryStrategy
        },
        set: function(bb) {
          Qb.DefaultRetryStrategy = bb
        }
      }), Object.defineProperty(jb, "BaseUrl", {
        get: function() {
          return Qb.BaseUrl
        },
        set: function(bb) {
          Qb.BaseUrl = bb
        }
      }), Object.defineProperty(jb, "PreprocessUrl", {
        get: function() {
          return Qb.PreprocessUrl
        },
        set: function(bb) {
          Qb.PreprocessUrl = bb
        }
      }), Object.defineProperty(jb, "CorsBehavior", {
        get: function() {
          return Qb.CorsBehavior
        },
        set: function(bb) {
          Qb.CorsBehavior = bb
        }
      })
    };
    let Eb = !1;

    function Ob() {
      Eb || (Eb = !0, Ib(Mb, ob, lb, Kb, eb, Pb, xb, zb, gb, Nb), Ab.e.loadFile = Pb, Ab.e.loadImage = xb, Fb.o.loadFile = Pb)
    }
  },
  44260: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      g: () => Hb,
      j: () => Sb
    });
    let Yb = null;

    function Vb() {
      if (Yb) return Yb;
      const bb = new ArrayBuffer(4),
        Lb = new Float32Array(bb),
        Qb = new Uint32Array(bb),
        Vb = new Uint32Array(512),
        Hb = new Uint32Array(512);
      for (let Yb = 0; Yb < 256; ++Yb) {
        const bb = Yb - 127;
        bb < -24 ? (Vb[Yb] = 0, Vb[256 | Yb] = 32768, Hb[Yb] = 24, Hb[256 | Yb] = 24) : bb < -14 ? (Vb[Yb] = 1024 >> -bb - 14, Vb[256 | Yb] = 1024 >> -bb - 14 | 32768, Hb[Yb] = -bb - 1, Hb[256 | Yb] = -bb - 1) : bb <= 15 ? (Vb[Yb] = bb + 15 << 10, Vb[256 | Yb] = bb + 15 << 10 | 32768, Hb[Yb] = 13, Hb[256 | Yb] = 13) : bb < 128 ? (Vb[Yb] = 31744, Vb[256 | Yb] = 64512, Hb[Yb] = 24, Hb[256 | Yb] = 24) : (Vb[Yb] = 31744, Vb[256 | Yb] = 64512, Hb[Yb] = 13, Hb[256 | Yb] = 13)
      }
      const Sb = new Uint32Array(2048),
        rb = new Uint32Array(64),
        fb = new Uint32Array(64);
      for (let Yb = 1; Yb < 1024; ++Yb) {
        let bb = Yb << 13,
          Lb = 0;
        for (; 0 === (8388608 & bb);) bb <<= 1, Lb -= 8388608;
        bb &= -8388609, Lb += 947912704, Sb[Yb] = bb | Lb
      }
      for (let Yb = 1024; Yb < 2048; ++Yb) Sb[Yb] = 939524096 + (Yb - 1024 << 13);
      for (let Yb = 1; Yb < 31; ++Yb) rb[Yb] = Yb << 23;
      rb[31] = 1199570944, rb[32] = 2147483648;
      for (let Yb = 33; Yb < 63; ++Yb) rb[Yb] = 2147483648 + (Yb - 32 << 23);
      rb[63] = 3347054592;
      for (let Yb = 1; Yb < 64; ++Yb) 32 !== Yb && (fb[Yb] = 1024);
      return Yb = {
        floatView: Lb,
        uint32View: Qb,
        baseTable: Vb,
        shiftTable: Hb,
        mantissaTable: Sb,
        exponentTable: rb,
        offsetTable: fb
      }, Yb
    }
    const Hb = 65504;

    function Sb(bb) {
      const Lb = Vb();
      Lb.floatView[0] = bb;
      const Qb = Lb.uint32View[0],
        Yb = Qb >> 23 & 511;
      return Lb.baseTable[Yb] + ((8388607 & Qb) >> Lb.shiftTable[Yb])
    }

    function rb(bb) {
      const Lb = Vb();
      return Lb.uint32View[0] = Lb.mantissaTable[Lb.offsetTable[bb >> 10] + (1023 & bb)] + Lb.exponentTable[bb >> 10], Lb.floatView[0]
    }
  },
  44250: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      h: () => Vb,
      i: () => Yb
    });
    const Yb = bb => {
        const Lb = ArrayBuffer.isView(bb) ? new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength) : new Uint8Array(bb);
        return "function" === typeof Lb.toBase64 ? Lb.toBase64() : function(bb) {
          const Lb = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let Qb, Yb, Vb, Hb, Sb, rb, fb, mb = "",
            Ab = 0;
          for (; Ab < bb.length;) Qb = bb[Ab++], Yb = Ab < bb.length ? bb[Ab++] : Number.NaN, Vb = Ab < bb.length ? bb[Ab++] : Number.NaN, Hb = Qb >> 2, Sb = (3 & Qb) << 4 | Yb >> 4, rb = (15 & Yb) << 2 | Vb >> 6, fb = 63 & Vb, isNaN(Yb) ? rb = fb = 64 : isNaN(Vb) && (fb = 64), mb += Lb.charAt(Hb) + Lb.charAt(Sb) + Lb.charAt(rb) + Lb.charAt(fb);
          return mb
        }(Lb)
      },
      Vb = bb => atob(bb),
      Hb = bb => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(bb).buffer : function(bb) {
        const Lb = Vb(bb),
          Qb = Lb.length,
          Yb = new Uint8Array(new ArrayBuffer(Qb));
        for (let Vb = 0; Vb < Qb; Vb++) Yb[Vb] = Lb.charCodeAt(Vb);
        return Yb.buffer
      }(bb)
  },
  44076: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Sb
    });
    let Yb = [];
    class Vb {
      static SetImmediate(bb) {
        0 === Yb.length && setTimeout((() => {
          const bb = Yb;
          Yb = [];
          for (const Lb of bb) Lb()
        }), 1), Yb.push(bb)
      }
    }

    function Hb(bb, Lb, Qb) {
      try {
        if (bb()) return Lb(), !0
      } catch (Yb) {
        return Qb?.(Yb), !0
      }
      return !1
    }
    const Sb = function(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Sb = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Hb(bb, Lb, Qb)) return null;
      const rb = setInterval((() => {
        Hb(bb, Lb, Qb) ? clearInterval(rb) : (Vb -= Yb, Vb < 0 && (clearInterval(rb), Qb?.(new Error("Operation timed out after maximum retries. " + (Sb || "")), !0)))
      }), Yb);
      return () => clearInterval(rb)
    }
  },
  44234: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(Yb.CustomRequestHeaders).length > 0 || Yb.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(bb) {
        return bb = (bb = bb.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(bb) {
        return Yb.SkipRequestModificationForBabylonCDN && (bb.includes("preview.babylonjs.com") || bb.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(bb) {
        const Lb = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (Yb._ShouldSkipRequestModifications(bb)) return {
          url: bb,
          headers: Lb
        };
        for (const Vb in Yb.CustomRequestHeaders) {
          const bb = Yb.CustomRequestHeaders[Vb];
          bb && (Lb[Vb] = bb)
        }
        const Qb = {
          setRequestHeader: (bb, Qb) => {
            Lb[bb] = Qb
          }
        };
        for (const Vb of Yb.CustomRequestModifiers) {
          if (Yb._ShouldSkipRequestModifications(bb)) break;
          const Lb = Vb(Qb, bb);
          "string" === typeof Lb && (bb = Lb)
        }
        return {
          url: bb,
          headers: Lb
        }
      }
      static async FetchAsync(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qb = Lb.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: Vb,
            headers: Hb
          } = Yb._CollectCustomizations(Yb._CleanUrl(bb), Lb.headers ?? {});
          return await fetch(Vb, {
            method: Qb,
            headers: Hb,
            body: Lb.body ?? void 0
          })
        }
        return await new Promise(((Vb, Hb) => {
          const Sb = new Yb;
          Sb.responseType = "arraybuffer", Sb.addEventListener("readystatechange", (() => {
            if (4 === Sb.readyState)
              if (Sb.status >= 200 && Sb.status < 300) {
                const bb = "undefined" !== typeof Headers ? new Headers : void 0,
                  Lb = Sb.getResponseHeader("Content-Type");
                Lb && bb && bb.set("Content-Type", Lb), "undefined" !== typeof Response ? Vb(new Response(Sb.response, {
                  status: Sb.status,
                  statusText: Sb.statusText,
                  headers: bb
                })) : Vb({
                  ok: !0,
                  status: Sb.status,
                  statusText: Sb.statusText,
                  headers: {
                    get: bb => Sb.getResponseHeader(bb)
                  },
                  arrayBuffer: async () => await Promise.resolve(Sb.response)
                })
              } else Hb(new Error(`HTTP ${Sb.status} loading '${Sb.requestURL}': ${Sb.statusText}`))
          })), Sb.open(Qb, bb, Lb.headers), Sb.send(Lb.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(bb) {
        this._xhr.onprogress = bb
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
      set responseType(bb) {
        this._xhr.responseType = bb
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(bb) {
        this._xhr.timeout = bb
      }
      addEventListener(bb, Lb, Qb) {
        this._xhr.addEventListener(bb, Lb, Qb)
      }
      removeEventListener(bb, Lb, Qb) {
        this._xhr.removeEventListener(bb, Lb, Qb)
      }
      abort() {
        this._xhr.abort()
      }
      send(bb) {
        this._xhr.send(bb)
      }
      open(bb, Lb, Qb) {
        const {
          url: Vb,
          headers: Hb
        } = Yb._CollectCustomizations(Lb, Qb);
        this._requestURL = Yb._CleanUrl(Vb), this._xhr.open(bb, this._requestURL, !0);
        for (const Yb in Hb) this._xhr.setRequestHeader(Yb, Hb[Yb])
      }
      setRequestHeader(bb, Lb) {
        this._xhr.setRequestHeader(bb, Lb)
      }
      getResponseHeader(bb) {
        return this._xhr.getResponseHeader(bb)
      }
    }
    Yb.CustomRequestHeaders = {}, Yb.CustomRequestModifiers = new Array, Yb.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);