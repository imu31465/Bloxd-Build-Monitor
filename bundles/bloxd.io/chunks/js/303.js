export const id = 303;
export const ids = [303];
export const modules = {
  42830: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      g: () => Nr,
      k: () => kr,
      n: () => qr,
      o: () => Sr,
      s: () => br,
      v: () => Rr
    });
    var pr = tr(41029),
      sr = tr(42839);

    function Kr(rr, Lr, tr, pr) {
      switch (Lr) {
        case 5120: {
          let Lr = rr.getInt8(tr);
          return pr && (Lr = Math.max(Lr / 127, -1)), Lr
        }
        case 5121: {
          let Lr = rr.getUint8(tr);
          return pr && (Lr /= 255), Lr
        }
        case 5122: {
          let Lr = rr.getInt16(tr, !0);
          return pr && (Lr = Math.max(Lr / 32767, -1)), Lr
        }
        case 5123: {
          let Lr = rr.getUint16(tr, !0);
          return pr && (Lr /= 65535), Lr
        }
        case 5131:
          return (0, sr.c)(rr.getUint16(tr, !0));
        case 5124:
          return rr.getInt32(tr, !0);
        case 5125:
          return rr.getUint32(tr, !0);
        case 5126:
          return rr.getFloat32(tr, !0);
        default:
          throw new Error(`Invalid component type ${Lr}`)
      }
    }

    function Cr(rr, Lr, tr, pr, Kr) {
      switch (Lr) {
        case 5120:
          pr && (Kr = Math.round(127 * Kr)), rr.setInt8(tr, Kr);
          break;
        case 5121:
          pr && (Kr = Math.round(255 * Kr)), rr.setUint8(tr, Kr);
          break;
        case 5122:
          pr && (Kr = Math.round(32767 * Kr)), rr.setInt16(tr, Kr, !0);
          break;
        case 5123:
          pr && (Kr = Math.round(65535 * Kr)), rr.setUint16(tr, Kr, !0);
          break;
        case 5131:
          rr.setUint16(tr, (0, sr.i)(Kr), !0);
          break;
        case 5124:
          rr.setInt32(tr, Kr, !0);
          break;
        case 5125:
          rr.setUint32(tr, Kr, !0);
          break;
        case 5126:
          rr.setFloat32(tr, Kr, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Lr}`)
      }
    }

    function br(rr) {
      switch (rr) {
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
          throw new Error(`Invalid type '${rr}'`)
      }
    }

    function kr(rr, Lr, tr, pr, sr, kr, Sr, Rr) {
      const Nr = new Array(pr),
        yr = new Array(pr);
      if (rr instanceof Array) {
        let sr = Lr / 4;
        const Kr = tr / 4;
        for (let Lr = 0; Lr < kr; Lr += pr) {
          for (let Lr = 0; Lr < pr; Lr++) Nr[Lr] = yr[Lr] = rr[sr + Lr];
          Rr(yr, Lr);
          for (let Lr = 0; Lr < pr; Lr++) Nr[Lr] !== yr[Lr] && (rr[sr + Lr] = yr[Lr]);
          sr += Kr
        }
      } else {
        const qr = ArrayBuffer.isView(rr) ? new DataView(rr.buffer, rr.byteOffset, rr.byteLength) : new DataView(rr),
          Br = br(sr);
        for (let rr = 0; rr < kr; rr += pr) {
          for (let rr = 0, tr = Lr; rr < pr; rr++, tr += Br) Nr[rr] = yr[rr] = Kr(qr, sr, tr, Sr);
          Rr(yr, rr);
          for (let rr = 0, tr = Lr; rr < pr; rr++, tr += Br) Nr[rr] !== yr[rr] && Cr(qr, sr, tr, Sr, yr[rr]);
          Lr += tr
        }
      }
    }

    function Sr(rr, Lr, tr, sr, Kr, Cr, Sr, Rr) {
      const Nr = Lr * br(tr),
        yr = Sr * Lr;
      if (5126 !== tr || Kr !== Nr) {
        const pr = new Float32Array(yr);
        return kr(rr, sr, Kr, Lr, tr, yr, Cr, ((rr, tr) => {
          for (let sr = 0; sr < Lr; sr++) pr[tr + sr] = rr[sr]
        })), pr
      }
      if (!(rr instanceof Array || rr instanceof Float32Array) || 0 !== sr || rr.length !== yr) {
        if (rr instanceof Array) {
          const Lr = sr / 4;
          return rr.slice(Lr, Lr + yr)
        }
        if (ArrayBuffer.isView(rr)) {
          const Lr = rr.byteOffset + sr;
          return 0 !== (3 & Lr) && (pr.b.Warn("Float array must be aligned to 4-bytes border"), Rr = !0), Rr ? new Float32Array(rr.buffer.slice(Lr, Lr + yr * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(rr.buffer, Lr, yr)
        }
        return new Float32Array(rr, sr, yr)
      }
      return Rr ? rr.slice() : rr
    }

    function Rr(rr, Lr, tr, sr, Kr, Cr, Sr) {
      const Rr = br(tr),
        Nr = function(rr) {
          switch (rr) {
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
              throw new Error(`Invalid component type '${rr}'`)
          }
        }(tr),
        yr = Cr * Lr;
      if (Array.isArray(rr)) {
        if (0 !== (3 & sr) || 0 !== (3 & Kr)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const pr = sr / 4,
          br = Kr / 4;
        if (pr + (Cr - 1) * br + Lr > rr.length) throw new Error("Last accessed index is out of bounds.");
        if (br < Lr) throw new Error("Data stride cannot be smaller than the component size.");
        if (br !== Lr) {
          const pr = new Nr(yr);
          return kr(rr, sr, Kr, Lr, tr, yr, !1, ((rr, tr) => {
            for (let sr = 0; sr < Lr; sr++) pr[tr + sr] = rr[sr]
          })), pr
        }
        return new Nr(rr.slice(pr, pr + yr))
      }
      let qr, Br = sr;
      ArrayBuffer.isView(rr) ? (qr = rr.buffer, Br += rr.byteOffset) : qr = rr;
      if (Br + (Cr - 1) * Kr + Lr * Rr > qr.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const ar = Lr * Rr;
      if (Kr < ar) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Kr !== ar) {
        const rr = new Nr(yr),
          tr = new Uint8Array(qr, Br),
          pr = new Uint8Array(rr.buffer),
          sr = Lr * Rr;
        for (let Lr = 0, br = 0, kr = 0; Lr < Cr; Lr++, br += Kr, kr += sr) pr.set(tr.subarray(br, br + sr), kr);
        return rr
      }
      return 1 !== Rr && 0 !== (Br & Rr - 1) && (pr.b.Warn("Array must be aligned to border of element size. Data will be copied."), Sr = !0), Sr ? new Nr(qr.slice(Br, Br + yr * Rr)) : new Nr(qr, Br, yr)
    }

    function Nr(rr, Lr, tr, sr, Kr, Cr, Sr, Rr) {
      const Nr = Lr * br(tr),
        yr = Sr * Lr;
      if (Rr.length !== yr) throw new Error("Output length is not valid");
      if (5126 === tr && Kr === Nr)
        if (rr instanceof Array) {
          const Lr = sr / 4;
          Rr.set(rr, Lr)
        } else if (ArrayBuffer.isView(rr)) {
        const Lr = rr.byteOffset + sr;
        if (0 !== (3 & Lr)) return pr.b.Warn("Float array must be aligned to 4-bytes border"), void Rr.set(new Float32Array(rr.buffer.slice(Lr, Lr + yr * Float32Array.BYTES_PER_ELEMENT)));
        const tr = new Float32Array(rr.buffer, Lr, yr);
        Rr.set(tr)
      } else {
        const Lr = new Float32Array(rr, sr, yr);
        Rr.set(Lr)
      } else kr(rr, sr, Kr, Lr, tr, yr, Cr, ((rr, tr) => {
        for (let pr = 0; pr < Lr; pr++) Rr[tr + pr] = rr[pr]
      }))
    }

    function yr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(rr)) {
        for (let sr = 0; sr < Lr; sr++)
          if (rr[tr + sr] - pr > 65535) return !0;
        return !1
      }
      return 4 === rr.BYTES_PER_ELEMENT
    }

    function qr(rr) {
      const Lr = rr.buffer;
      if (Lr instanceof ArrayBuffer) return rr;
      const tr = new ArrayBuffer(rr.byteLength);
      return new Uint8Array(tr).set(new Uint8Array(Lr, rr.byteOffset, rr.byteLength)), tr
    }
  },
  42670: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => lr,
      d: () => gr,
      h: () => cr,
      e: () => ir,
      i: () => nr
    });
    class pr {
      constructor() {
        this.children = []
      }
      isValid(rr) {
        return !0
      }
      process(rr, Lr, tr) {
        let pr = "";
        if (this.line) {
          let tr = this.line;
          const sr = Lr.processor;
          if (sr) {
            sr.lineProcessor && (tr = sr.lineProcessor(tr, Lr.isFragment, Lr.processingContext));
            const pr = Lr.processor?.attributeKeywordName ?? "attribute",
              Kr = Lr.isFragment && Lr.processor?.varyingFragmentKeywordName ? Lr.processor?.varyingFragmentKeywordName : !Lr.isFragment && Lr.processor?.varyingVertexKeywordName ? Lr.processor?.varyingVertexKeywordName : "varying";
            if (!Lr.isFragment && sr.attributeProcessor && this.line.startsWith(pr)) tr = sr.attributeProcessor(this.line, rr, Lr.processingContext);
            else if (sr.varyingProcessor && (sr.varyingCheck?.(this.line, Lr.isFragment) || !sr.varyingCheck && this.line.startsWith(Kr))) tr = sr.varyingProcessor(this.line, Lr.isFragment, rr, Lr.processingContext);
            else if (sr.uniformProcessor && sr.uniformRegexp && sr.uniformRegexp.test(this.line)) Lr.lookForClosingBracketForUniformBuffer || (tr = sr.uniformProcessor(this.line, Lr.isFragment, rr, Lr.processingContext));
            else if (sr.uniformBufferProcessor && sr.uniformBufferRegexp && sr.uniformBufferRegexp.test(this.line)) Lr.lookForClosingBracketForUniformBuffer || (tr = sr.uniformBufferProcessor(this.line, Lr.isFragment, Lr.processingContext), Lr.lookForClosingBracketForUniformBuffer = !0);
            else if (sr.textureProcessor && sr.textureRegexp && sr.textureRegexp.test(this.line)) tr = sr.textureProcessor(this.line, Lr.isFragment, rr, Lr.processingContext);
            else if ((sr.uniformProcessor || sr.uniformBufferProcessor) && this.line.startsWith("uniform") && !Lr.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? sr.uniformProcessor && (tr = sr.uniformProcessor(this.line, Lr.isFragment, rr, Lr.processingContext)) : sr.uniformBufferProcessor && (tr = sr.uniformBufferProcessor(this.line, Lr.isFragment, Lr.processingContext), Lr.lookForClosingBracketForUniformBuffer = !0)
            }
            Lr.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Lr.lookForClosingBracketForUniformBuffer = !1, sr.endOfUniformBufferProcessor && (tr = sr.endOfUniformBufferProcessor(this.line, Lr.isFragment, Lr.processingContext)))
          }
          pr += tr + "\n"
        }
        for (const sr of this.children) pr += sr.process(rr, Lr, tr);
        return this.additionalDefineKey && (rr[this.additionalDefineKey] = this.additionalDefineValue || "true", tr[this.additionalDefineKey] = rr[this.additionalDefineKey]), pr
      }
    }
    class sr {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(rr) {
        this._lines.length = 0;
        for (const Lr of rr) {
          if (!Lr || "\r" === Lr) continue;
          if ("#" === Lr[0]) {
            this._lines.push(Lr);
            continue
          }
          const rr = Lr.trim();
          if (!rr) continue;
          if (rr.startsWith("//")) {
            this._lines.push(Lr);
            continue
          }
          const tr = rr.indexOf(";");
          if (-1 === tr) this._lines.push(rr);
          else if (tr === rr.length - 1) rr.length > 1 && this._lines.push(rr);
          else {
            const rr = Lr.split(";");
            for (let Lr = 0; Lr < rr.length; Lr++) {
              let tr = rr[Lr];
              tr && (tr = tr.trim(), tr && this._lines.push(tr + (Lr !== rr.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Kr extends pr {
      process(rr, Lr, tr) {
        for (let pr = 0; pr < this.children.length; pr++) {
          const sr = this.children[pr];
          if (sr.isValid(rr)) return sr.process(rr, Lr, tr)
        }
        return ""
      }
    }
    class Cr extends pr {
      isValid(rr) {
        return this.testExpression.isTrue(rr)
      }
    }
    class br {
      isTrue(rr) {
        return !0
      }
      static postfixToInfix(rr) {
        const Lr = [];
        for (const tr of rr)
          if (void 0 === br._OperatorPriority[tr]) Lr.push(tr);
          else {
            const rr = Lr[Lr.length - 1],
              pr = Lr[Lr.length - 2];
            Lr.length -= 2, Lr.push(`(${pr}${tr}${rr})`)
          } return Lr[Lr.length - 1]
      }
      static infixToPostfix(rr) {
        const Lr = br._InfixToPostfixCache.get(rr);
        if (Lr) return Lr.accessTime = Date.now(), Lr.result;
        if (!rr.includes("&&") && !rr.includes("||") && !rr.includes(")") && !rr.includes("(")) return [rr];
        const tr = [];
        let pr = -1;
        const sr = () => {
            Rr = Rr.trim(), "" !== Rr && (tr.push(Rr), Rr = "")
          },
          Kr = rr => {
            pr < br._Stack.length - 1 && (br._Stack[++pr] = rr)
          },
          Cr = () => br._Stack[pr],
          kr = () => -1 === pr ? "!!INVALID EXPRESSION!!" : br._Stack[pr--];
        let Sr = 0,
          Rr = "";
        for (; Sr < rr.length;) {
          const Lr = rr.charAt(Sr),
            Nr = Sr < rr.length - 1 ? rr.substring(Sr, 2 + Sr) : "";
          if ("(" === Lr) Rr = "", Kr(Lr);
          else if (")" === Lr) {
            for (sr(); - 1 !== pr && "(" !== Cr();) tr.push(kr());
            kr()
          } else if (br._OperatorPriority[Nr] > 1) {
            for (sr(); - 1 !== pr && br._OperatorPriority[Cr()] >= br._OperatorPriority[Nr];) tr.push(kr());
            Kr(Nr), Sr++
          } else Rr += Lr;
          Sr++
        }
        for (sr(); - 1 !== pr;) "(" === Cr() ? kr() : tr.push(kr());
        return br._InfixToPostfixCache.size >= br.InfixToPostfixCacheLimitSize && br.ClearCache(), br._InfixToPostfixCache.set(rr, {
          result: tr,
          accessTime: Date.now()
        }), tr
      }
      static ClearCache() {
        const rr = Array.from(br._InfixToPostfixCache.entries()).sort(((rr, Lr) => rr[1].accessTime - Lr[1].accessTime));
        for (let Lr = 0; Lr < br.InfixToPostfixCacheCleanupSize; Lr++) br._InfixToPostfixCache.delete(rr[Lr][0])
      }
    }
    br.InfixToPostfixCacheLimitSize = 5e4, br.InfixToPostfixCacheCleanupSize = 25e3, br._InfixToPostfixCache = new Map, br._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, br._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class kr extends br {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = rr, this.not = Lr
      }
      isTrue(rr) {
        let Lr = void 0 !== rr[this.define];
        return this.not && (Lr = !Lr), Lr
      }
    }
    class Sr extends br {
      isTrue(rr) {
        return this.leftOperand.isTrue(rr) || this.rightOperand.isTrue(rr)
      }
    }
    class Rr extends br {
      isTrue(rr) {
        return this.leftOperand.isTrue(rr) && this.rightOperand.isTrue(rr)
      }
    }
    class Nr extends br {
      constructor(rr, Lr, tr) {
        super(), this.define = rr, this.operand = Lr, this.testValue = tr
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(rr) {
        let Lr = !1;
        const tr = parseInt(void 0 != rr[this.define] ? rr[this.define] : this.define),
          pr = parseInt(void 0 != rr[this.testValue] ? rr[this.testValue] : this.testValue);
        if (isNaN(tr) || isNaN(pr)) return !1;
        switch (this.operand) {
          case ">":
            Lr = tr > pr;
            break;
          case "<":
            Lr = tr < pr;
            break;
          case "<=":
            Lr = tr <= pr;
            break;
          case ">=":
            Lr = tr >= pr;
            break;
          case "==":
            Lr = tr === pr;
            break;
          case "!=":
            Lr = tr !== pr
        }
        return Lr
      }
    }
    var yr = tr(42666),
      qr = tr(42664);
    const Br = /defined\s*?\((.+?)\)/g,
      ar = /defined\s*?\[(.+?)\]/g,
      er = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      Zr = /__decl__/,
      vr = /light\{X\}.(\w*)/g,
      wr = /\{X\}/g,
      xr = [],
      jr = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function gr(rr) {
      rr.processor && rr.processor.initializeShaders && rr.processor.initializeShaders(rr.processingContext)
    }

    function cr(rr, Lr, tr, pr) {
      Lr.processor?.preProcessShaderCode && (rr = Lr.processor.preProcessShaderCode(rr, Lr.isFragment)), ir(rr, Lr, (rr => {
        Lr.processCodeAfterIncludes && (rr = Lr.processCodeAfterIncludes(Lr.isFragment ? "fragment" : "vertex", rr, Lr.defines));
        const sr = function(rr, Lr, tr) {
          let pr = function(rr, Lr) {
            if (Lr.processor?.noPrecision) return rr;
            const tr = Lr.shouldUseHighPrecisionShader; - 1 === rr.indexOf("precision highp float") ? rr = tr ? "precision highp float;\n" + rr : "precision mediump float;\n" + rr : tr || (rr = rr.replace("precision highp float", "precision mediump float"));
            return rr
          }(rr, Lr);
          if (!Lr.processor) return pr;
          if (0 === Lr.processor.shaderLanguage && -1 !== pr.indexOf("#version 3") && (pr = pr.replace("#version 300 es", ""), !Lr.processor.parseGLES3)) return pr;
          const sr = Lr.defines,
            Kr = Fr(Lr, tr);
          Lr.processor.preProcessor && (pr = Lr.processor.preProcessor(pr, sr, Kr, Lr.isFragment, Lr.processingContext));
          const Cr = {};
          pr = Yr(pr, Kr, Lr, Cr), Lr.processor.postProcessor && (pr = Lr.processor.postProcessor(pr, sr, Lr.isFragment, Lr.processingContext, tr ? {
            drawBuffersExtensionDisabled: !tr.getCaps().drawBuffersExtension
          } : {}, Kr, Cr));
          tr?._features.needShaderCodeInlining && (pr = tr.inlineShaderCode(pr));
          return pr
        }(rr, Lr, pr);
        tr(sr, rr)
      }))
    }

    function lr(rr, Lr, tr) {
      return tr.processor && tr.processor.finalizeShaders ? tr.processor.finalizeShaders(rr, Lr, tr.processingContext) : {
        vertexCode: rr,
        fragmentCode: Lr
      }
    }

    function fr(rr) {
      const Lr = /defined\((.+)\)/.exec(rr);
      if (Lr && Lr.length) return new kr(Lr[1].trim(), "!" === rr[0]);
      const tr = ["==", "!=", ">=", "<=", "<", ">"];
      let pr = "",
        sr = 0;
      for (pr of tr)
        if (sr = rr.indexOf(pr), sr > -1) break;
      if (-1 === sr) return new kr(rr);
      const Kr = rr.substring(0, sr).trim(),
        Cr = rr.substring(sr + pr.length).trim();
      return new Nr(Kr, pr, Cr)
    }

    function ur(rr, Lr) {
      const tr = new Cr,
        pr = rr.substring(0, Lr);
      let sr = rr.substring(Lr);
      return sr = sr.substring(0, (sr.indexOf("//") + 1 || sr.length + 1) - 1).trim(), tr.testExpression = "#ifdef" === pr ? new kr(sr) : "#ifndef" === pr ? new kr(sr, !0) : function(rr) {
        rr = rr.replace(Br, "defined[$1]");
        const Lr = br.infixToPostfix(rr),
          tr = [];
        for (const sr of Lr)
          if ("||" !== sr && "&&" !== sr) tr.push(sr);
          else if (tr.length >= 2) {
          let rr = tr[tr.length - 1],
            Lr = tr[tr.length - 2];
          tr.length -= 2;
          const pr = "&&" == sr ? new Rr : new Sr;
          "string" === typeof rr && (rr = rr.replace(ar, "defined($1)")), "string" === typeof Lr && (Lr = Lr.replace(ar, "defined($1)")), pr.leftOperand = "string" === typeof Lr ? fr(Lr) : Lr, pr.rightOperand = "string" === typeof rr ? fr(rr) : rr, tr.push(pr)
        }
        let pr = tr[tr.length - 1];
        return "string" === typeof pr && (pr = pr.replace(ar, "defined($1)")), "string" === typeof pr ? fr(pr) : pr
      }(sr), tr
    }

    function Hr(rr, Lr, tr, sr) {
      let Kr;
      for (; Er(rr, tr, sr);) {
        Kr = rr.currentLine;
        const Cr = Kr.substring(0, 5).toLowerCase();
        if ("#else" === Cr) {
          const tr = new pr;
          return Lr.children.push(tr), void Er(rr, tr, sr)
        }
        if ("#elif" === Cr) {
          const rr = ur(Kr, 5);
          Lr.children.push(rr), tr = rr
        }
      }
    }

    function Er(rr, Lr, tr) {
      for (; rr.canRead;) {
        rr.lineIndex++;
        const sr = rr.currentLine;
        if (sr.indexOf("#") >= 0) {
          const pr = jr.exec(sr);
          if (pr && pr.length) {
            switch (pr[0]) {
              case "#ifdef": {
                const pr = new Kr;
                Lr.children.push(pr);
                const Cr = ur(sr, 6);
                pr.children.push(Cr), Hr(rr, pr, Cr, tr);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const pr = new Kr;
                Lr.children.push(pr);
                const Cr = ur(sr, 7);
                pr.children.push(Cr), Hr(rr, pr, Cr, tr);
                break
              }
              case "#if": {
                const pr = new Kr,
                  Cr = ur(sr, 3);
                Lr.children.push(pr), pr.children.push(Cr), Hr(rr, pr, Cr, tr);
                break
              }
            }
            continue
          }
        }
        const Cr = new pr;
        if (Cr.line = sr, Lr.children.push(Cr), "#" === sr[0] && "d" === sr[1]) {
          const rr = sr.replace(";", "").split(" ");
          Cr.additionalDefineKey = rr[1], 3 === rr.length && (Cr.additionalDefineValue = rr[2])
        }
      }
      return !1
    }

    function Yr(rr, Lr, tr, Kr) {
      const Cr = new pr,
        br = new sr;
      return br.lineIndex = -1, br.lines = rr.split("\n"), Er(br, Cr, Kr), Cr.process(Lr, tr, Kr)
    }

    function Fr(rr, Lr) {
      const tr = rr.defines,
        pr = {};
      for (const sr of tr) {
        const rr = sr.replace("#define", "").replace(";", "").trim().split(" ");
        pr[rr[0]] = rr.length > 1 ? rr[1] : ""
      }
      return 0 === rr.processor?.shaderLanguage && (pr.GL_ES = "true"), pr.__VERSION__ = rr.version, pr[rr.platformName] = "true", (0, qr.j)(pr, Lr?.isNDCHalfZRange, Lr?.GKr, Lr?.useExactSrgbConversions), pr
    }

    function ir(rr, Lr, tr) {
      let pr;
      for (xr.length = 0; null !== (pr = er.exec(rr));) xr.push(pr);
      let sr = [rr],
        Kr = !1;
      for (const br of xr) {
        let rr = br[1];
        if (-1 !== rr.indexOf("__decl__") && (rr = rr.replace(Zr, ""), Lr.supportsUniformBuffers && (rr = rr.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), rr += "Declaration"), !Lr.includesShadersStore[rr]) {
          const pr = Lr.shadersRepository + "ShadersInclude/" + rr + ".fx";
          return void nr.loadFile(pr, (pr => {
            Lr.includesShadersStore[rr] = pr, ir(sr.join(""), Lr, tr)
          }))
        } {
          let tr = Lr.includesShadersStore[rr];
          if (br[2]) {
            const rr = br[3].split(",");
            for (let Lr = 0; Lr < rr.length; Lr += 2) {
              const pr = new RegExp(rr[Lr], "g"),
                sr = rr[Lr + 1];
              tr = tr.replace(pr, sr)
            }
          }
          if (br[4]) {
            const rr = br[5];
            if (-1 !== rr.indexOf("..")) {
              const pr = rr.split(".."),
                sr = parseInt(pr[0]);
              let Kr = parseInt(pr[1]),
                Cr = tr.slice(0);
              tr = "", isNaN(Kr) && (Kr = Lr.indexParameters[pr[1]]);
              for (let rr = sr; rr < Kr; rr++) Lr.supportsUniformBuffers || (Cr = Cr.replace(vr, ((rr, Lr) => Lr + "{X}"))), tr += Cr.replace(wr, rr.toString()) + "\n"
            } else Lr.supportsUniformBuffers || (tr = tr.replace(vr, ((rr, Lr) => Lr + "{X}"))), tr = tr.replace(wr, rr)
          }
          const pr = [];
          for (const rr of sr) {
            const Lr = rr.split(br[0]);
            for (let rr = 0; rr < Lr.length - 1; rr++) pr.push(Lr[rr]), pr.push(tr);
            pr.push(Lr[Lr.length - 1])
          }
          sr = pr, Kr = Kr || tr.indexOf("#include<") >= 0 || tr.indexOf("#include <") >= 0
        }
      }
      xr.length = 0;
      const Cr = sr.join("");
      Kr ? ir(Cr.toString(), Lr, tr) : tr(Cr)
    }
    const nr = {
      loadFile: (rr, Lr, tr, pr, sr, Kr) => {
        throw (0, yr.k)("FileTools")
      }
    }
  },
  42664: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      f: () => Kr,
      j: () => br,
      n: () => Cr,
      r: () => kr
    });
    var pr = tr(42666);
    const sr = {};

    function Kr(rr, Lr) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Lr ? Lr + "\n" : "") + rr
    }

    function Cr(rr, Lr, tr, Kr, Cr, br, kr) {
      const Sr = kr || sr.loadFile;
      if (!Sr) throw (0, pr.k)("FileTools");
      return Sr(rr, Lr, tr, Kr, Cr, br)
    }

    function br(rr, Lr, tr, pr) {
      if (rr) return Lr ? rr.IS_NDC_HALF_ZRANGE = "" : delete rr.IS_NDC_HALF_ZRANGE, tr ? rr.USE_REVERSE_DEPTHBUFFER = "" : delete rr.USE_REVERSE_DEPTHBUFFER, void(pr ? rr.USE_EXACT_SRGB_CONVERSIONS = "" : delete rr.USE_EXACT_SRGB_CONVERSIONS);
      {
        let rr = "";
        return Lr && (rr += "#define IS_NDC_HALF_ZRANGE"), tr && (rr && (rr += "\n"), rr += "#define USE_REVERSE_DEPTHBUFFER"), pr && (rr && (rr += "\n"), rr += "#define USE_EXACT_SRGB_CONVERSIONS"), rr
      }
    }

    function kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pr = arguments.length > 3 ? arguments[3] : void 0;
      switch (rr) {
        case 3: {
          const rr = new Int8Array(Lr);
          return pr && rr.set(new Int8Array(pr)), rr
        }
        case 0: {
          const rr = new Uint8Array(Lr);
          return pr && rr.set(new Uint8Array(pr)), rr
        }
        case 4: {
          const rr = "number" !== typeof Lr ? new Int16Array(Lr) : new Int16Array(tr ? Lr / 2 : Lr);
          return pr && rr.set(new Int16Array(pr)), rr
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const rr = "number" !== typeof Lr ? new Uint16Array(Lr) : new Uint16Array(tr ? Lr / 2 : Lr);
          return pr && rr.set(new Uint16Array(pr)), rr
        }
        case 6: {
          const rr = "number" !== typeof Lr ? new Int32Array(Lr) : new Int32Array(tr ? Lr / 4 : Lr);
          return pr && rr.set(new Int32Array(pr)), rr
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const rr = "number" !== typeof Lr ? new Uint32Array(Lr) : new Uint32Array(tr ? Lr / 4 : Lr);
          return pr && rr.set(new Uint32Array(pr)), rr
        }
        case 1: {
          const rr = "number" !== typeof Lr ? new Float32Array(Lr) : new Float32Array(tr ? Lr / 4 : Lr);
          return pr && rr.set(new Float32Array(pr)), rr
        }
      }
      const sr = new Uint8Array(Lr);
      return pr && sr.set(new Uint8Array(pr)), sr
    }
  },
  42666: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      e: () => Rr,
      h: () => kr,
      k: () => sr
    });
    const pr = {};

    function sr(rr) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !pr[rr]) return pr[rr] = !0, `${rr} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Kr = {};
    let Cr = !1,
      br = 0;

    function kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pr = function() {
        if ((tr || Cr) && 0 === br) {
          const tr = `${rr}.${Lr}`;
          Kr[tr] || (Kr[tr] = !0, console.warn(`[Babylon.js] ${tr}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return pr.__isSideEffectStub = !0, pr
    }

    function Sr(rr) {
      return !!rr && !rr.__isSideEffectStub
    }

    function Rr(rr, Lr) {
      return {
        get() {},
        set(rr) {
          Object.defineProperty(this, Lr, {
            value: rr,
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
  42648: (rr, Lr, tr) => {
    function pr() {
      return "undefined" !== typeof window
    }

    function sr() {
      return "undefined" !== typeof navigator
    }

    function Kr() {
      return "undefined" !== typeof document
    }

    function Cr(rr) {
      let Lr = "",
        tr = rr.firstChild;
      for (; tr;) 3 === tr.nodeType && (Lr += tr.textContent), tr = tr.nextSibling;
      return Lr
    }
    tr.d(Lr, {
      e: () => Cr,
      h: () => Kr,
      j: () => sr,
      n: () => pr
    })
  },
  42818: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      i: () => sr,
      k: () => Kr
    });
    class pr extends Error {}
    pr._setPrototypeOf = Object.setPrototypeOf || ((rr, Lr) => (rr.__proto__ = Lr, rr));
    const sr = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Kr extends pr {
      constructor(rr, Lr, tr) {
        super(rr), this.errorCode = Lr, this.innerError = tr, this.name = "RuntimeError", pr._setPrototypeOf(this, Kr.prototype)
      }
    }
  },
  42811: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Fr,
      g: () => wr,
      k: () => ur,
      m: () => Er,
      q: () => lr,
      u: () => gr,
      y: () => cr,
      B: () => Jr,
      C: () => fr,
      F: () => xr
    });
    var pr = tr(42813),
      sr = tr(42648),
      Kr = tr(39312);
    class Cr {}
    Cr.FilesToLoad = {};
    var br = tr(42818),
      kr = tr(42826),
      Sr = tr(39303),
      Rr = tr(42664),
      Nr = tr(42670),
      yr = tr(41029),
      qr = tr(42678),
      Br = tr(42830);
    const ar = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class er extends br.k {
      constructor(rr, Lr) {
        super(rr, br.i.LoadFileError), this.name = "LoadFileError", br.e._setPrototypeOf(this, er.prototype), Lr instanceof pr.e ? this.request = Lr : this.file = Lr
      }
    }
    class Zr extends br.k {
      constructor(rr, Lr) {
        super(rr, br.i.RequestFileError), this.request = Lr, this.name = "RequestFileError", br.e._setPrototypeOf(this, Zr.prototype)
      }
    }
    class vr extends br.k {
      constructor(rr, Lr) {
        super(rr, br.i.ReadFileError), this.file = Lr, this.name = "ReadFileError", br.e._setPrototypeOf(this, vr.prototype)
      }
    }
    const wr = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (tr, pr, sr) => 0 !== pr.status || sr >= rr || -1 !== tr.indexOf("file:") ? -1 : Math.pow(2, sr) * Lr
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: rr => rr,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: rr => rr,
        CleanUrl: rr => rr = rr.replace(/#/gm, "%23")
      },
      xr = (rr, Lr) => {
        if ((!rr || 0 !== rr.indexOf("data:")) && wr.CorsBehavior)
          if ("string" === typeof wr.CorsBehavior || wr.CorsBehavior instanceof String) Lr.crossOrigin = wr.CorsBehavior;
          else {
            const tr = wr.CorsBehavior(rr);
            tr && (Lr.crossOrigin = tr)
          }
      },
      jr = {
        getRequiredSize: null
      },
      gr = function(rr, Lr, tr, sr) {
        let Kr, br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          Rr = arguments.length > 5 ? arguments[5] : void 0,
          Nr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Sr.c.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Nr?._features.forceBitmapOverHTMLImageElement) return tr("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Nr?._features.forceBitmapOverHTMLImageElement && "string" !== typeof rr && "undefined" !== typeof Blob) {
          let pr;
          if (rr instanceof Blob) pr = rr;
          else {
            const Lr = rr instanceof ArrayBuffer ? rr : (0, Br.n)(rr);
            pr = new Blob([Lr], {
              type: br
            })
          }
          return Nr.createImageBitmap(pr, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Rr
          }).then(Lr).catch((Lr => {
            tr && tr("Error while trying to load image: " + rr, Lr)
          })), null
        }
        let yr = !1;
        if (rr instanceof ArrayBuffer || ArrayBuffer.isView(rr))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Lr;
            Lr = rr instanceof ArrayBuffer ? rr : (0, Br.n)(rr), Kr = URL.createObjectURL(new Blob([Lr], {
              type: br
            })), yr = !0
          } else Kr = `data:${br};base64,` + (0, kr.i)(rr);
        else rr instanceof Blob ? (Kr = URL.createObjectURL(rr), yr = !0) : (Kr = wr.CleanUrl(rr), Kr = wr.PreprocessUrl(Kr));
        const qr = Lr => {
          if (tr) {
            const pr = Kr || rr.toString();
            tr(`Error while trying to load image: ${0===pr.indexOf("http")||pr.length<=128?pr:pr.slice(0,128)+"..."}`, Lr)
          }
        };
        if (Nr?._features.forceBitmapOverHTMLImageElement) return lr(Kr, (pr => {
          Nr.createImageBitmap(new Blob([pr], {
            type: br
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Rr
          }).then((rr => {
            Lr(rr), yr && URL.revokeObjectURL(Kr)
          })).catch((Lr => {
            tr && tr("Error while trying to load image: " + rr, Lr)
          }))
        }), void 0, sr || void 0, !0, ((rr, Lr) => {
          qr(Lr)
        })), null;
        const ar = new Image;
        if (jr.getRequiredSize) {
          const Lr = jr.getRequiredSize(rr);
          Lr.width && (ar.width = Lr.width), Lr.height && (ar.height = Lr.height)
        }
        xr(Kr, ar);
        const er = [],
          Zr = () => {
            for (const rr of er) rr.target.removeEventListener(rr.name, rr.handler);
            er.length = 0
          };
        er.push({
          target: ar,
          name: "load",
          handler: () => {
            Zr(), Lr(ar), yr && ar.src && URL.revokeObjectURL(ar.src)
          }
        }), er.push({
          target: ar,
          name: "error",
          handler: rr => {
            Zr(), qr(rr), yr && ar.src && URL.revokeObjectURL(ar.src)
          }
        }), er.push({
          target: document,
          name: "securitypolicyviolation",
          handler: rr => {
            if (rr.blockedURI !== ar.src || "jN" === rr.disposition) return;
            Zr();
            const Lr = new Error(`CSP violation of policy ${rr.effectiveDirective} ${rr.blockedURI}. Current policy is ${rr.originalPolicy}`);
            Sr.c.UseFallbackTexture = !1, qr(Lr), yr && ar.src && URL.revokeObjectURL(ar.src), ar.src = ""
          }
        }), (() => {
          for (const rr of er) rr.target.addEventListener(rr.name, rr.handler)
        })();
        const vr = "blob:" === Kr.substring(0, 5),
          gr = "data:" === Kr.substring(0, 5),
          cr = () => {
            vr || gr || !pr.e.IsCustomRequestAvailable ? ar.src = Kr : lr(Kr, ((rr, Lr, tr) => {
              const pr = new Blob([rr], {
                  type: !br && tr ? tr : br
                }),
                sr = URL.createObjectURL(pr);
              yr = !0, ar.src = sr
            }), void 0, sr || void 0, !0, ((rr, Lr) => {
              qr(Lr)
            }))
          },
          fr = () => {
            sr && sr.loadImage(Kr, ar)
          };
        if (!vr && !gr && sr && sr.enableTexturesOffline) sr.open(fr, cr);
        else {
          if (-1 !== Kr.indexOf("file:")) {
            const rr = decodeURIComponent(Kr.substring(5).toLowerCase());
            if (Cr.FilesToLoad[rr] && "undefined" !== typeof URL) {
              try {
                let Lr;
                try {
                  Lr = URL.createObjectURL(Cr.FilesToLoad[rr])
                } catch (ur) {
                  Lr = URL.createObjectURL(Cr.FilesToLoad[rr])
                }
                ar.src = Lr, yr = !0
              } catch (Hr) {
                ar.src = ""
              }
              return ar
            }
          }
          cr()
        }
        return ar
      },
      cr = (rr, Lr, tr, pr, sr) => {
        const Cr = new FileReader,
          br = {
            onCompleteObservable: new Kr.c,
            abort: () => Cr.abort()
          };
        return Cr.onloadend = () => br.onCompleteObservable.notifyObservers(br), sr && (Cr.onerror = () => {
          sr(new vr(`Unable to read ${rr.name}`, rr))
        }), Cr.onload = rr => {
          Lr(rr.target.result)
        }, tr && (Cr.onprogress = tr), pr ? Cr.readAsArrayBuffer(rr) : Cr.readAsText(rr), br
      },
      lr = (rr, Lr, tr, pr, sr, kr, Sr) => {
        if (rr.name) return cr(rr, Lr, tr, sr, kr ? rr => {
          kr(void 0, rr)
        } : void 0);
        const Rr = rr;
        if (-1 !== Rr.indexOf("file:")) {
          let rr = decodeURIComponent(Rr.substring(5).toLowerCase());
          0 === rr.indexOf("./") && (rr = rr.substring(2));
          const pr = Cr.FilesToLoad[rr];
          if (pr) return cr(pr, Lr, tr, sr, kr ? rr => kr(void 0, new er(rr.message, rr.file)) : void 0)
        }
        const {
          match: Nr,
          type: Br
        } = Yr(Rr);
        if (Nr) {
          const rr = {
            onCompleteObservable: new Kr.c,
            abort: () => () => {}
          };
          try {
            const rr = sr ? Fr(Rr) : ir(Rr);
            Lr(rr, void 0, Br)
          } catch (br) {
            kr ? kr(void 0, br) : yr.b.Error(br.message || "Failed to parse the Data URL")
          }
          return qr.c.SetImmediate((() => {
            rr.onCompleteObservable.notifyObservers(rr)
          })), rr
        }
        return fr(Rr, ((rr, tr) => {
          Lr(rr, tr?.responseURL, tr?.getResponseHeader("content-type"))
        }), tr, pr, sr, kr ? rr => {
          kr(rr.request, new er(rr.message, rr.request))
        } : void 0, Sr)
      },
      fr = (rr, Lr, tr, Cr, br, kr, Rr) => {
        null !== Cr && (Cr ?? (Cr = Sr.c.LastCreatedScene?.offlineProvider)), rr = wr.CleanUrl(rr), rr = wr.PreprocessUrl(rr);
        const Nr = wr.BaseUrl + rr;
        let qr = !1;
        const Br = {
            onCompleteObservable: new Kr.c,
            abort: () => qr = !0
          },
          ar = () => {
            let rr, Kr = new pr.e,
              Cr = null;
            const Sr = () => {
              Kr && (tr && Kr.removeEventListener("progress", tr), rr && Kr.removeEventListener("readystatechange", rr), Kr.removeEventListener("loadend", ar))
            };
            let ar = () => {
              Sr(), Br.onCompleteObservable.notifyObservers(Br), Br.onCompleteObservable.clear(), tr = void 0, rr = null, ar = null, kr = void 0, Rr = void 0, Lr = void 0
            };
            Br.abort = () => {
              qr = !0, ar && ar(), Kr && Kr.readyState !== (XMLHttpRequest.DONE || 4) && Kr.abort(), null !== Cr && (clearTimeout(Cr), Cr = null), Kr = null
            };
            const er = rr => {
                const Lr = rr.message || "Unknown error";
                kr && Kr ? kr(new Zr(Lr, Kr)) : yr.b.Error(Lr)
              },
              vr = yr => {
                if (Kr) {
                  if (Kr.open("GET", Nr), Rr) try {
                    Rr(Kr)
                  } catch (Br) {
                    return void er(Br)
                  }
                  br && (Kr.responseType = "arraybuffer"), tr && Kr.addEventListener("progress", tr), ar && Kr.addEventListener("loadend", ar), rr = () => {
                    if (!qr && Kr && Kr.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (rr && Kr.removeEventListener("readystatechange", rr), Kr.status >= 200 && Kr.status < 300 || 0 === Kr.status && (!(0, sr.n)() || Hr())) {
                        const rr = br ? Kr.response : Kr.responseText;
                        if (null !== rr) {
                          try {
                            Lr && Lr(rr, Kr)
                          } catch (Br) {
                            er(Br)
                          }
                          return
                        }
                      }
                      const tr = wr.DefaultRetryStrategy;
                      if (tr) {
                        const rr = tr(Nr, Kr, yr);
                        if (-1 !== rr) return Sr(), Kr = new pr.e, void(Cr = setTimeout((() => vr(yr + 1)), rr))
                      }
                      const Rr = new Zr("Error status: " + Kr.status + " " + Kr.statusText + " - Unable to load " + Nr, Kr);
                      kr && kr(Rr)
                    }
                  }, Kr.addEventListener("readystatechange", rr), Kr.send()
                }
              };
            vr(0)
          };
        if (Cr && Cr.enableSceneOffline && !rr.startsWith("blob:")) {
          const pr = rr => {
              rr && rr.status > 400 ? kr && kr(rr) : ar()
            },
            sr = () => {
              Cr && Cr.loadFile(wr.BaseUrl + rr, (rr => {
                !qr && Lr && Lr(rr), Br.onCompleteObservable.notifyObservers(Br)
              }), tr ? rr => {
                !qr && tr && tr(rr)
              } : void 0, pr, br)
            };
          Cr.open(sr, pr)
        } else ar();
        return Br
      },
      ur = rr => {
        const {
          match: Lr,
          type: tr
        } = Yr(rr);
        if (Lr) return tr || void 0;
        const pr = rr.lastIndexOf(".");
        switch (rr.substring(pr + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "RP":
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
      Hr = () => "undefined" !== typeof location && "file:" === location.protocol,
      Er = rr => ar.test(rr),
      Yr = rr => {
        const Lr = ar.exec(rr);
        if (null === Lr || 0 === Lr.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Lr[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function Fr(rr) {
      return (0, kr.c)(rr.split(",")[1])
    }
    const ir = rr => (0, kr.e)(rr.split(",")[1]);
    let nr;
    const Dr = (rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) => {
      nr = {
        DecodeBase64UrlToBinary: rr,
        DecodeBase64UrlToString: Lr,
        DefaultRetryStrategy: tr.DefaultRetryStrategy,
        BaseUrl: tr.BaseUrl,
        CorsBehavior: tr.CorsBehavior,
        PreprocessUrl: tr.PreprocessUrl,
        IsBase64DataUrl: pr,
        IsFileURL: sr,
        LoadFile: Kr,
        LoadImage: Cr,
        ReadFile: br,
        RequestFile: kr,
        SetCorsBehavior: Sr
      }, Object.defineProperty(nr, "DefaultRetryStrategy", {
        get: function() {
          return tr.DefaultRetryStrategy
        },
        set: function(rr) {
          tr.DefaultRetryStrategy = rr
        }
      }), Object.defineProperty(nr, "BaseUrl", {
        get: function() {
          return tr.BaseUrl
        },
        set: function(rr) {
          tr.BaseUrl = rr
        }
      }), Object.defineProperty(nr, "PreprocessUrl", {
        get: function() {
          return tr.PreprocessUrl
        },
        set: function(rr) {
          tr.PreprocessUrl = rr
        }
      }), Object.defineProperty(nr, "CorsBehavior", {
        get: function() {
          return tr.CorsBehavior
        },
        set: function(rr) {
          tr.CorsBehavior = rr
        }
      })
    };
    let Tr = !1;

    function Jr() {
      Tr || (Tr = !0, Dr(Fr, ir, wr, Er, Hr, lr, gr, cr, fr, xr), Rr.c.loadFile = lr, Rr.c.loadImage = gr, Nr.i.loadFile = lr)
    }
  },
  42839: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      e: () => Kr,
      i: () => Cr
    });
    let pr = null;

    function sr() {
      if (pr) return pr;
      const rr = new ArrayBuffer(4),
        Lr = new Float32Array(rr),
        tr = new Uint32Array(rr),
        sr = new Uint32Array(512),
        Kr = new Uint32Array(512);
      for (let pr = 0; pr < 256; ++pr) {
        const rr = pr - 127;
        rr < -24 ? (sr[pr] = 0, sr[256 | pr] = 32768, Kr[pr] = 24, Kr[256 | pr] = 24) : rr < -14 ? (sr[pr] = 1024 >> -rr - 14, sr[256 | pr] = 1024 >> -rr - 14 | 32768, Kr[pr] = -rr - 1, Kr[256 | pr] = -rr - 1) : rr <= 15 ? (sr[pr] = rr + 15 << 10, sr[256 | pr] = rr + 15 << 10 | 32768, Kr[pr] = 13, Kr[256 | pr] = 13) : rr < 128 ? (sr[pr] = 31744, sr[256 | pr] = 64512, Kr[pr] = 24, Kr[256 | pr] = 24) : (sr[pr] = 31744, sr[256 | pr] = 64512, Kr[pr] = 13, Kr[256 | pr] = 13)
      }
      const Cr = new Uint32Array(2048),
        br = new Uint32Array(64),
        kr = new Uint32Array(64);
      for (let pr = 1; pr < 1024; ++pr) {
        let rr = pr << 13,
          Lr = 0;
        for (; 0 === (8388608 & rr);) rr <<= 1, Lr -= 8388608;
        rr &= -8388609, Lr += 947912704, Cr[pr] = rr | Lr
      }
      for (let pr = 1024; pr < 2048; ++pr) Cr[pr] = 939524096 + (pr - 1024 << 13);
      for (let pr = 1; pr < 31; ++pr) br[pr] = pr << 23;
      br[31] = 1199570944, br[32] = 2147483648;
      for (let pr = 33; pr < 63; ++pr) br[pr] = 2147483648 + (pr - 32 << 23);
      br[63] = 3347054592;
      for (let pr = 1; pr < 64; ++pr) 32 !== pr && (kr[pr] = 1024);
      return pr = {
        floatView: Lr,
        uint32View: tr,
        baseTable: sr,
        shiftTable: Kr,
        mantissaTable: Cr,
        exponentTable: br,
        offsetTable: kr
      }, pr
    }
    const Kr = 65504;

    function Cr(rr) {
      const Lr = sr();
      Lr.floatView[0] = rr;
      const tr = Lr.uint32View[0],
        pr = tr >> 23 & 511;
      return Lr.baseTable[pr] + ((8388607 & tr) >> Lr.shiftTable[pr])
    }

    function br(rr) {
      const Lr = sr();
      return Lr.uint32View[0] = Lr.mantissaTable[Lr.offsetTable[rr >> 10] + (1023 & rr)] + Lr.exponentTable[rr >> 10], Lr.floatView[0]
    }
  },
  42826: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      e: () => sr,
      i: () => pr
    });
    const pr = rr => {
        const Lr = ArrayBuffer.isView(rr) ? new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength) : new Uint8Array(rr);
        return "function" === typeof Lr.toBase64 ? Lr.toBase64() : function(rr) {
          const Lr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let tr, pr, sr, Kr, Cr, br, kr, Sr = "",
            Rr = 0;
          for (; Rr < rr.length;) tr = rr[Rr++], pr = Rr < rr.length ? rr[Rr++] : Number.NaN, sr = Rr < rr.length ? rr[Rr++] : Number.NaN, Kr = tr >> 2, Cr = (3 & tr) << 4 | pr >> 4, br = (15 & pr) << 2 | sr >> 6, kr = 63 & sr, isNaN(pr) ? br = kr = 64 : isNaN(sr) && (kr = 64), Sr += Lr.charAt(Kr) + Lr.charAt(Cr) + Lr.charAt(br) + Lr.charAt(kr);
          return Sr
        }(Lr)
      },
      sr = rr => atob(rr),
      Kr = rr => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(rr).buffer : function(rr) {
        const Lr = sr(rr),
          tr = Lr.length,
          pr = new Uint8Array(new ArrayBuffer(tr));
        for (let sr = 0; sr < tr; sr++) pr[sr] = Lr.charCodeAt(sr);
        return pr.buffer
      }(rr)
  },
  42678: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      f: () => Cr
    });
    let pr = [];
    class sr {
      static SetImmediate(rr) {
        0 === pr.length && setTimeout((() => {
          const rr = pr;
          pr = [];
          for (const Lr of rr) Lr()
        }), 1), pr.push(rr)
      }
    }

    function Kr(rr, Lr, tr) {
      try {
        if (rr()) return Lr(), !0
      } catch (pr) {
        return tr?.(pr), !0
      }
      return !1
    }
    const Cr = function(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Cr = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Kr(rr, Lr, tr)) return null;
      const br = setInterval((() => {
        Kr(rr, Lr, tr) ? clearInterval(br) : (sr -= pr, sr < 0 && (clearInterval(br), tr?.(new Error("Operation timed out after maximum retries. " + (Cr || "")), !0)))
      }), pr);
      return () => clearInterval(br)
    }
  },
  42813: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    class pr {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(pr.CustomRequestHeaders).length > 0 || pr.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(rr) {
        return rr = (rr = rr.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(rr) {
        return pr.SkipRequestModificationForBabylonCDN && (rr.includes("preview.babylonjs.com") || rr.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(rr) {
        const Lr = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (pr._ShouldSkipRequestModifications(rr)) return {
          url: rr,
          headers: Lr
        };
        for (const sr in pr.CustomRequestHeaders) {
          const rr = pr.CustomRequestHeaders[sr];
          rr && (Lr[sr] = rr)
        }
        const tr = {
          setRequestHeader: (rr, tr) => {
            Lr[rr] = tr
          }
        };
        for (const sr of pr.CustomRequestModifiers) {
          if (pr._ShouldSkipRequestModifications(rr)) break;
          const Lr = sr(tr, rr);
          "string" === typeof Lr && (rr = Lr)
        }
        return {
          url: rr,
          headers: Lr
        }
      }
      static async FetchAsync(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = Lr.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: sr,
            headers: Kr
          } = pr._CollectCustomizations(pr._CleanUrl(rr), Lr.headers ?? {});
          return await fetch(sr, {
            method: tr,
            headers: Kr,
            body: Lr.body ?? void 0
          })
        }
        return await new Promise(((sr, Kr) => {
          const Cr = new pr;
          Cr.responseType = "arraybuffer", Cr.addEventListener("readystatechange", (() => {
            if (4 === Cr.readyState)
              if (Cr.status >= 200 && Cr.status < 300) {
                const rr = "undefined" !== typeof Headers ? new Headers : void 0,
                  Lr = Cr.getResponseHeader("Content-Type");
                Lr && rr && rr.set("Content-Type", Lr), "undefined" !== typeof Response ? sr(new Response(Cr.response, {
                  status: Cr.status,
                  statusText: Cr.statusText,
                  headers: rr
                })) : sr({
                  ok: !0,
                  status: Cr.status,
                  statusText: Cr.statusText,
                  headers: {
                    get: rr => Cr.getResponseHeader(rr)
                  },
                  arrayBuffer: async () => await Promise.resolve(Cr.response)
                })
              } else Kr(new Error(`HTTP ${Cr.status} loading '${Cr.requestURL}': ${Cr.statusText}`))
          })), Cr.open(tr, rr, Lr.headers), Cr.send(Lr.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(rr) {
        this._xhr.onprogress = rr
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
      set responseType(rr) {
        this._xhr.responseType = rr
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(rr) {
        this._xhr.timeout = rr
      }
      addEventListener(rr, Lr, tr) {
        this._xhr.addEventListener(rr, Lr, tr)
      }
      removeEventListener(rr, Lr, tr) {
        this._xhr.removeEventListener(rr, Lr, tr)
      }
      abort() {
        this._xhr.abort()
      }
      send(rr) {
        this._xhr.send(rr)
      }
      open(rr, Lr, tr) {
        const {
          url: sr,
          headers: Kr
        } = pr._CollectCustomizations(Lr, tr);
        this._requestURL = pr._CleanUrl(sr), this._xhr.open(rr, this._requestURL, !0);
        for (const pr in Kr) this._xhr.setRequestHeader(pr, Kr[pr])
      }
      setRequestHeader(rr, Lr) {
        this._xhr.setRequestHeader(rr, Lr)
      }
      getResponseHeader(rr) {
        return this._xhr.getResponseHeader(rr)
      }
    }
    pr.CustomRequestHeaders = {}, pr.CustomRequestModifiers = new Array, pr.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);