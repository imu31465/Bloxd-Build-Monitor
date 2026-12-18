/*! For license information please see wnn0nb.310.ecf50e5c.chunk.js.LICENSE.txt */
export const id = 310;
export const ids = [310];
export const modules = {
  42406: (ee, Pe, Ne) => {
    function Me() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function qe(ee) {
      return ee instanceof Uint8Array && (!Me() || !Buffer.isBuffer(ee))
    }

    function ye(ee) {
      return ee instanceof ArrayBuffer
    }

    function Ye(ee) {
      return !!Me() && Buffer.isBuffer(ee)
    }
    var te = Ne(42413).d,
      le = Ne(42417).b,
      se = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Pe.c = function(ee) {
      if (!qe(ee) && !ye(ee) && !Ye(ee)) throw new TypeError(se);
      var Pe = !1,
        Ne = !1;
      qe(ee) ? Pe = !0 : ye(ee) && (Ne = !0, ee = new Uint8Array(ee));
      var Me, te, Qe, xe = new le(ee),
        Re = xe.maxCompressedLength();
      if (Pe ? (Me = new Uint8Array(Re), Qe = xe.compressToBuffer(Me)) : Ne ? (Me = new ArrayBuffer(Re), te = new Uint8Array(Me), Qe = xe.compressToBuffer(te)) : (Me = Buffer.alloc(Re), Qe = xe.compressToBuffer(Me)), !Me.slice) {
        var Le = new Uint8Array(Array.prototype.slice.call(Me, 0, Qe));
        if (Pe) return Le;
        if (Ne) return Le.buffer;
        throw new Error("Not implemented")
      }
      return Me.slice(0, Qe)
    }
  },
  42417: (ee, Pe) => {
    var Ne = new Array(15);

    function Me(ee, Pe) {
      return 506832829 * ee >>> Pe
    }

    function qe(ee, Pe) {
      return ee[Pe] + (ee[Pe + 1] << 8) + (ee[Pe + 2] << 16) + (ee[Pe + 3] << 24)
    }

    function ye(ee, Pe, Ne) {
      return ee[Pe] === ee[Ne] && ee[Pe + 1] === ee[Ne + 1] && ee[Pe + 2] === ee[Ne + 2] && ee[Pe + 3] === ee[Ne + 3]
    }

    function Ye(ee, Pe, Ne, Me, qe) {
      return Ne <= 60 ? (Me[qe] = Ne - 1 << 2, qe += 1) : Ne < 256 ? (Me[qe] = 240, Me[qe + 1] = Ne - 1, qe += 2) : (Me[qe] = 244, Me[qe + 1] = Ne - 1 & 255, Me[qe + 2] = Ne - 1 >>> 8, qe += 3),
        function(ee, Pe, Ne, Me, qe) {
          var ye;
          for (ye = 0; ye < qe; ye++) Ne[Me + ye] = ee[Pe + ye]
        }(ee, Pe, Me, qe, Ne), qe + Ne
    }

    function te(ee, Pe, Ne, Me) {
      return Me < 12 && Ne < 2048 ? (ee[Pe] = 1 + (Me - 4 << 2) + (Ne >>> 8 << 5), ee[Pe + 1] = 255 & Ne, Pe + 2) : (ee[Pe] = 2 + (Me - 1 << 2), ee[Pe + 1] = 255 & Ne, ee[Pe + 2] = Ne >>> 8, Pe + 3)
    }

    function le(ee, Pe, Ne, Me) {
      for (; Me >= 68;) Pe = te(ee, Pe, Ne, 64), Me -= 64;
      return Me > 64 && (Pe = te(ee, Pe, Ne, 60), Me -= 60), te(ee, Pe, Ne, Me)
    }

    function se(ee, Pe, te, se, Qe) {
      for (var xe = 1; 1 << xe <= te && xe <= 14;) xe += 1;
      var Re = 32 - (xe -= 1);
      "undefined" === typeof Ne[xe] && (Ne[xe] = new Uint16Array(1 << xe));
      var Le, me = Ne[xe];
      for (Le = 0; Le < me.length; Le++) me[Le] = 0;
      var he, ue, He, Xe, de, Ve, Fe, Se, Ze, je, Ke = Pe + te,
        ze = Pe,
        We = Pe,
        ke = !0;
      if (te >= 15)
        for (he = Ke - 15, He = Me(qe(ee, Pe += 1), Re); ke;) {
          Ve = 32, Xe = Pe;
          do {
            if (ue = He, Fe = Ve >>> 5, Ve += 1, Xe = (Pe = Xe) + Fe, Pe > he) {
              ke = !1;
              break
            }
            He = Me(qe(ee, Xe), Re), de = ze + me[ue], me[ue] = Pe - ze
          } while (!ye(ee, Pe, de));
          if (!ke) break;
          Qe = Ye(ee, We, Pe - We, se, Qe);
          do {
            for (Se = Pe, Ze = 4; Pe + Ze < Ke && ee[Pe + Ze] === ee[de + Ze];) Ze += 1;
            if (Pe += Ze, Qe = le(se, Qe, Se - de, Ze), We = Pe, Pe >= he) {
              ke = !1;
              break
            }
            me[Me(qe(ee, Pe - 1), Re)] = Pe - 1 - ze, de = ze + me[je = Me(qe(ee, Pe), Re)], me[je] = Pe - ze
          } while (ye(ee, Pe, de));
          if (!ke) break;
          He = Me(qe(ee, Pe += 1), Re)
        }
      return We < Ke && (Qe = Ye(ee, We, Ke - We, se, Qe)), Qe
    }

    function Qe(ee) {
      this.array = ee
    }
    Qe.prototype.maxCompressedLength = function() {
      var ee = this.array.length;
      return 32 + ee + Math.floor(ee / 6)
    }, Qe.prototype.compressToBuffer = function(ee) {
      var Pe, Ne = this.array,
        Me = Ne.length,
        qe = 0,
        ye = 0;
      for (ye = function(ee, Pe, Ne) {
          do {
            Pe[Ne] = 127 & ee, (ee >>>= 7) > 0 && (Pe[Ne] += 128), Ne += 1
          } while (ee > 0);
          return Ne
        }(Me, ee, ye); qe < Me;) ye = se(Ne, qe, Pe = Math.min(Me - qe, 65536), ee, ye), qe += Pe;
      return ye
    }, Pe.b = Qe
  },
  42413: (ee, Pe) => {
    var Ne = [0, 255, 65535, 16777215, 4294967295];

    function Me(ee, Pe, Ne, Me, qe) {
      var ye;
      for (ye = 0; ye < qe; ye++) Ne[Me + ye] = ee[Pe + ye]
    }

    function qe(ee, Pe, Ne, Me) {
      var qe;
      for (qe = 0; qe < Me; qe++) ee[Pe + qe] = ee[Pe - Ne + qe]
    }

    function ye(ee) {
      this.array = ee, this.pos = 0
    }
    ye.prototype.readUncompressedLength = function() {
      for (var ee, Pe, Ne = 0, Me = 0; Me < 32 && this.pos < this.array.length;) {
        if (ee = this.array[this.pos], this.pos += 1, (Pe = 127 & ee) << Me >>> Me !== Pe) return -1;
        if (Ne |= Pe << Me, ee < 128) return Ne;
        Me += 7
      }
      return -1
    }, ye.prototype.uncompressToBuffer = function(ee) {
      for (var Pe, ye, Ye, te, le = this.array, se = le.length, Qe = this.pos, xe = 0; Qe < le.length;)
        if (Pe = le[Qe], Qe += 1, 0 === (3 & Pe)) {
          if ((ye = 1 + (Pe >>> 2)) > 60) {
            if (Qe + 3 >= se) return !1;
            Ye = ye - 60, ye = 1 + ((ye = le[Qe] + (le[Qe + 1] << 8) + (le[Qe + 2] << 16) + (le[Qe + 3] << 24)) & Ne[Ye]), Qe += Ye
          }
          if (Qe + ye > se) return !1;
          Me(le, Qe, ee, xe, ye), Qe += ye, xe += ye
        } else {
          switch (3 & Pe) {
            case 1:
              ye = 4 + (Pe >>> 2 & 7), te = le[Qe] + (Pe >>> 5 << 8), Qe += 1;
              break;
            case 2:
              if (Qe + 1 >= se) return !1;
              ye = 1 + (Pe >>> 2), te = le[Qe] + (le[Qe + 1] << 8), Qe += 2;
              break;
            case 3:
              if (Qe + 3 >= se) return !1;
              ye = 1 + (Pe >>> 2), te = le[Qe] + (le[Qe + 1] << 8) + (le[Qe + 2] << 16) + (le[Qe + 3] << 24), Qe += 4
          }
          if (0 === te || te > xe) return !1;
          qe(ee, xe, te, ye), xe += ye
        } return !0
    }, Pe.d = ye
  },
  41092: ee => {
    ee.exports = function(ee, Pe, Ne, Me) {
      var qe = self || window;
      try {
        try {
          var ye;
          try {
            ye = new qe.Blob([ee])
          } catch (se) {
            (ye = new(qe.BlobBuilder || qe.WebKitBlobBuilder || qe.MozBlobBuilder || qe.MSBlobBuilder)).append(ee), ye = ye.getBlob()
          }
          var Ye = qe.URL || qe.webkitURL,
            te = Ye.createObjectURL(ye),
            le = new qe[Pe](te, Ne);
          return Ye.revokeObjectURL(te), le
        } catch (se) {
          return new qe[Pe]("data:application/javascript,".concat(encodeURIComponent(ee)), Ne)
        }
      } catch (se) {
        if (!Me) throw Error("Inline worker is not supported");
        return new qe[Pe](Me, Ne)
      }
    }
  },
  42561: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      e: () => qe,
      h: () => se,
      j: () => Le,
      n: () => Ye,
      r: () => me
    });
    var Me = Ne(42566);
    const qe = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      ye = [-1, 1, 2, 3, 4, 5, 6, 8],
      Ye = ee => {
        if (!ee || ee.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Pe = new Me.b(ee),
          Ne = te(Pe),
          {
            frequencyIndex: qe,
            sampleRate: Ye
          } = le(Pe),
          se = Pe.readBits(4);
        let Qe = null;
        se >= 1 && se <= 7 && (Qe = ye[se]);
        let xe = Ne,
          Re = !1,
          Le = Ye;
        if (5 === Ne || 29 === Ne) Re = 29 === Ne, Le = le(Pe).sampleRate, xe = te(Pe), 22 === xe && Pe.skipBits(4);
        else
          for (; Pe.getBitsLeft() > 15;) {
            const ee = Pe.pos;
            if (695 === Pe.readBits(11)) {
              5 === te(Pe) && Pe.readBits(1) && (Le = le(Pe).sampleRate, Pe.getBitsLeft() > 11 && 1352 === Pe.readBits(11) && (Re = !!Pe.readBits(1)));
              break
            }
            Pe.pos = ee + 1
          }
        return null !== Qe && Qe > 1 && (Re = !1), {
          objectType: Ne,
          coreObjectType: xe,
          frequencyIndex: qe,
          channelConfiguration: se,
          outputSampleRate: Le,
          outputNumberOfChannels: Re && 1 === Qe ? 2 : Qe
        }
      },
      te = ee => {
        const Pe = ee.readBits(5);
        return 31 === Pe ? 32 + ee.readBits(6) : Pe
      },
      le = ee => {
        const Pe = ee.readBits(4);
        return 15 === Pe ? {
          frequencyIndex: Pe,
          sampleRate: ee.readBits(24)
        } : {
          frequencyIndex: Pe,
          sampleRate: Pe < qe.length ? qe[Pe] : null
        }
      },
      se = ee => {
        const Pe = 5 === ee.objectType || 29 === ee.objectType,
          Ne = 29 === ee.objectType,
          qe = Pe ? ee.outputSampleRate / 2 : ee.outputSampleRate,
          Ye = Ne ? 1 : ee.outputNumberOfChannels,
          te = ye.indexOf(Ye);
        if (-1 === te) throw new TypeError(`Unsupported number of channels: ${ee.outputNumberOfChannels}`);
        let le = 16;
        ee.objectType >= 32 && (le += 6), 15 === Re(qe) && (le += 24), Pe && (le += 9, 15 === Re(ee.outputSampleRate) && (le += 24));
        const se = Math.ceil(le / 8),
          Le = new Uint8Array(se),
          me = new Me.b(Le);
        return Qe(me, ee.objectType), xe(me, qe), me.writeBits(4, te), Pe && (xe(me, ee.outputSampleRate), Qe(me, 2)), me.writeBits(3, 0), Le
      },
      Qe = (ee, Pe) => {
        Pe < 32 ? ee.writeBits(5, Pe) : (ee.writeBits(5, 31), ee.writeBits(6, Pe - 32))
      },
      xe = (ee, Pe) => {
        const Ne = Re(Pe);
        ee.writeBits(4, Ne), 15 === Ne && ee.writeBits(24, Pe)
      },
      Re = ee => {
        const Pe = qe.indexOf(ee);
        return -1 === Pe ? 15 : Pe
      },
      Le = ee => {
        const Pe = new Uint8Array(7),
          Ne = new Me.b(Pe),
          {
            coreObjectType: qe,
            frequencyIndex: ye,
            channelConfiguration: Ye
          } = ee,
          te = qe - 1;
        return Ne.writeBits(12, 4095), Ne.writeBits(1, 0), Ne.writeBits(2, 0), Ne.writeBits(1, 1), Ne.writeBits(2, te), Ne.writeBits(4, ye), Ne.writeBits(1, 0), Ne.writeBits(3, Ye), Ne.writeBits(1, 0), Ne.writeBits(1, 0), Ne.writeBits(1, 0), Ne.writeBits(1, 0), Ne.skipBits(13), Ne.writeBits(11, 2047), Ne.writeBits(2, 0), {
          header: Pe,
          bitstream: Ne
        }
      },
      me = (ee, Pe) => {
        ee.pos = 30, ee.writeBits(13, Pe)
      }
  },
  42566: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    class Me {
      constructor(ee) {
        this.bytes = ee, this.pos = 0
      }
      seekToByte(ee) {
        this.pos = 8 * ee
      }
      readBit() {
        const ee = Math.floor(this.pos / 8),
          Pe = this.bytes[ee] ?? 0,
          Ne = 7 - (7 & this.pos),
          Me = (Pe & 1 << Ne) >> Ne;
        return this.pos++, Me
      }
      readBits(ee) {
        if (1 === ee) return this.readBit();
        let Pe = 0;
        for (let Ne = 0; Ne < ee; Ne++) Pe <<= 1, Pe |= this.readBit();
        return Pe
      }
      writeBits(ee, Pe) {
        const Ne = this.pos + ee;
        for (let Me = this.pos; Me < Ne; Me++) {
          const ee = Math.floor(Me / 8);
          let qe = this.bytes[ee];
          const ye = 7 - (7 & Me);
          qe &= ~(1 << ye), qe |= (Pe & 1 << Ne - Me - 1) >> Ne - Me - 1 << ye, this.bytes[ee] = qe
        }
        this.pos = Ne
      }
      copyBits(ee, Pe) {
        let Ne = 0;
        for (; Ne < ee - 7; Ne += 8) this.writeBits(8, Pe.readBits(8));
        const Me = ee - Ne;
        Me > 0 && this.writeBits(Me, Pe.readBits(Me))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ee = this.pos / 8,
          Pe = this.bytes[ee] ?? 0;
        return this.pos += 8, Pe
      }
      skipBits(ee) {
        this.pos += ee
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ee = new Me(this.bytes);
        return ee.pos = this.pos, ee
      }
    }
  },
  42576: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => be,
      f: () => le,
      g: () => eP,
      h: () => Oe,
      l: () => se,
      m: () => re,
      n: () => mP,
      q: () => He,
      u: () => Xe,
      v: () => ce,
      w: () => Fe,
      A: () => we,
      E: () => ie,
      I: () => Ge,
      F: () => de,
      J: () => We,
      K: () => me,
      O: () => ze,
      R: () => oe,
      T: () => Re,
      U: () => Le,
      V: () => ae,
      Z: () => xP,
      bb: () => NP,
      fb: () => Ie,
      jb: () => Be,
      kb: () => fe,
      lb: () => Ve,
      pb: () => Ue
    });
    var Me = Ne(42570),
      qe = Ne(42545),
      ye = Ne(42581);
    const Ye = [48e3, 44100, 32e3],
      te = [24e3, 22050, 16e3];
    var le, se, Qe = Ne(42566),
      xe = Ne(42584);
    ! function(ee) {
      ee[ee.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ee[ee.SLICE_DPA = 2] = "SLICE_DPA", ee[ee.SLICE_DPB = 3] = "SLICE_DPB", ee[ee.SLICE_DPC = 4] = "SLICE_DPC", ee[ee.IDR = 5] = "IDR", ee[ee.SEI = 6] = "SEI", ee[ee.SPS = 7] = "SPS", ee[ee.PPS = 8] = "PPS", ee[ee.AUD = 9] = "AUD", ee[ee.SPS_EXT = 13] = "SPS_EXT"
    }(le || (le = {})),
    function(ee) {
      ee[ee.RASL_N = 8] = "RASL_N", ee[ee.RASL_R = 9] = "RASL_R", ee[ee.BLA_W_LP = 16] = "BLA_W_LP", ee[ee.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ee[ee.VPS_NUT = 32] = "VPS_NUT", ee[ee.SPS_NUT = 33] = "SPS_NUT", ee[ee.PPS_NUT = 34] = "PPS_NUT", ee[ee.AUD_NUT = 35] = "AUD_NUT", ee[ee.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ee[ee.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(se || (se = {}));
    const Re = function*(ee) {
        let Pe = 0,
          Ne = -1;
        for (; Pe < ee.length - 2;) {
          const Me = ee.indexOf(0, Pe);
          if (-1 === Me || Me >= ee.length - 2) break;
          Pe = Me;
          let qe = 0;
          Pe + 3 < ee.length && 0 === ee[Pe + 1] && 0 === ee[Pe + 2] && 1 === ee[Pe + 3] ? qe = 4 : 0 === ee[Pe + 1] && 1 === ee[Pe + 2] && (qe = 3), 0 !== qe ? (-1 !== Ne && Pe > Ne && (yield {
            offset: Ne,
            length: Pe - Ne
          }), Ne = Pe + qe, Pe = Ne) : Pe++
        } - 1 !== Ne && Ne < ee.length && (yield {
          offset: Ne,
          length: ee.length - Ne
        })
      },
      Le = function*(ee, Pe) {
        let Ne = 0;
        const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
        for (; Ne + Pe <= ee.length;) {
          let ee;
          1 === Pe ? ee = Me.getUint8(Ne) : 2 === Pe ? ee = Me.getUint16(Ne, !1) : 3 === Pe ? ee = (0, qe.tb)(Me, Ne, !1) : ((0, qe.P)(4 === Pe), ee = Me.getUint32(Ne, !1)), Ne += Pe, yield {
            offset: Ne,
            length: ee
          }, Ne += ee
        }
      },
      me = ee => 31 & ee,
      he = ee => {
        const Pe = [],
          Ne = ee.length;
        for (let Me = 0; Me < Ne; Me++) Me + 2 < Ne && 0 === ee[Me] && 0 === ee[Me + 1] && 3 === ee[Me + 2] ? (Pe.push(0, 0), Me += 2) : Pe.push(ee[Me]);
        return new Uint8Array(Pe)
      },
      ue = new Uint8Array([0, 0, 0, 1]),
      He = ee => {
        const Pe = ee.reduce(((ee, Pe) => ee + ue.byteLength + Pe.byteLength), 0),
          Ne = new Uint8Array(Pe);
        let Me = 0;
        for (const qe of ee) Ne.set(ue, Me), Me += ue.byteLength, Ne.set(qe, Me), Me += qe.byteLength;
        return Ne
      },
      Xe = (ee, Pe) => {
        const Ne = ee.reduce(((ee, Ne) => ee + Pe + Ne.byteLength), 0),
          Me = new Uint8Array(Ne);
        let ye = 0;
        for (const Ye of ee) {
          const ee = new DataView(Me.buffer, Me.byteOffset, Me.byteLength);
          switch (Pe) {
            case 1:
              ee.setUint8(ye, Ye.byteLength);
              break;
            case 2:
              ee.setUint16(ye, Ye.byteLength, !1);
              break;
            case 3:
              (0, qe.bd)(ee, ye, Ye.byteLength, !1);
              break;
            case 4:
              ee.setUint32(ye, Ye.byteLength, !1)
          }
          ye += Pe, Me.set(Ye, ye), ye += Ye.byteLength
        }
        return Me
      },
      de = ee => {
        try {
          const Pe = [],
            Ne = [],
            Me = [];
          for (const qe of Re(ee)) {
            const ye = ee.subarray(qe.offset, qe.offset + qe.length),
              Ye = me(ye[0]);
            Ye === le.SPS ? Pe.push(ye) : Ye === le.PPS ? Ne.push(ye) : Ye === le.SPS_EXT && Me.push(ye)
          }
          if (0 === Pe.length) return null;
          if (0 === Ne.length) return null;
          const ye = Pe[0],
            Ye = Ze(ye);
          (0, qe.P)(null !== Ye);
          const te = 100 === Ye.profileIdc || 110 === Ye.profileIdc || 122 === Ye.profileIdc || 144 === Ye.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Ye.profileIdc,
            profileCompatibility: Ye.constraintFlags,
            avcLevelIndication: Ye.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Pe,
            pictureParameterSets: Ne,
            chromaFormat: te ? Ye.chromaFormatIdc : null,
            bitDepthLumaMinus8: te ? Ye.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: te ? Ye.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: te ? Me : null
          }
        } catch (Pe) {
          return ye.e._error("Error building AVC Decoder Configuration Record:", Pe), null
        }
      },
      Ve = ee => {
        const Pe = [];
        Pe.push(ee.configurationVersion), Pe.push(ee.avcProfileIndication), Pe.push(ee.profileCompatibility), Pe.push(ee.avcLevelIndication), Pe.push(252 | 3 & ee.lengthSizeMinusOne), Pe.push(224 | 31 & ee.sequenceParameterSets.length);
        for (const Ne of ee.sequenceParameterSets) {
          const ee = Ne.byteLength;
          Pe.push(ee >> 8), Pe.push(255 & ee);
          for (let Me = 0; Me < ee; Me++) Pe.push(Ne[Me])
        }
        Pe.push(ee.pictureParameterSets.length);
        for (const Ne of ee.pictureParameterSets) {
          const ee = Ne.byteLength;
          Pe.push(ee >> 8), Pe.push(255 & ee);
          for (let Me = 0; Me < ee; Me++) Pe.push(Ne[Me])
        }
        if ((100 === ee.avcProfileIndication || 110 === ee.avcProfileIndication || 122 === ee.avcProfileIndication || 144 === ee.avcProfileIndication) && null !== ee.chromaFormat) {
          (0, qe.P)(null !== ee.bitDepthLumaMinus8), (0, qe.P)(null !== ee.bitDepthChromaMinus8), (0, qe.P)(null !== ee.sequenceParameterSetExt), Pe.push(252 | 3 & ee.chromaFormat), Pe.push(248 | 7 & ee.bitDepthLumaMinus8), Pe.push(248 | 7 & ee.bitDepthChromaMinus8), Pe.push(ee.sequenceParameterSetExt.length);
          for (const Ne of ee.sequenceParameterSetExt) {
            const ee = Ne.byteLength;
            Pe.push(ee >> 8), Pe.push(255 & ee);
            for (let Me = 0; Me < ee; Me++) Pe.push(Ne[Me])
          }
        }
        return new Uint8Array(Pe)
      },
      Fe = ee => {
        try {
          const Pe = (0, qe.rd)(ee);
          let Ne = 0;
          const Me = Pe.getUint8(Ne++),
            ye = Pe.getUint8(Ne++),
            Ye = Pe.getUint8(Ne++),
            te = Pe.getUint8(Ne++),
            le = 3 & Pe.getUint8(Ne++),
            se = 31 & Pe.getUint8(Ne++),
            Qe = [];
          for (let qe = 0; qe < se; qe++) {
            const Me = Pe.getUint16(Ne, !1);
            Ne += 2, Qe.push(ee.subarray(Ne, Ne + Me)), Ne += Me
          }
          const xe = Pe.getUint8(Ne++),
            Re = [];
          for (let qe = 0; qe < xe; qe++) {
            const Me = Pe.getUint16(Ne, !1);
            Ne += 2, Re.push(ee.subarray(Ne, Ne + Me)), Ne += Me
          }
          const Le = {
            configurationVersion: Me,
            avcProfileIndication: ye,
            profileCompatibility: Ye,
            avcLevelIndication: te,
            lengthSizeMinusOne: le,
            sequenceParameterSets: Qe,
            pictureParameterSets: Re,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === ye || 110 === ye || 122 === ye || 144 === ye) && Ne + 4 <= ee.length) {
            const Me = 3 & Pe.getUint8(Ne++),
              qe = 7 & Pe.getUint8(Ne++),
              ye = 7 & Pe.getUint8(Ne++),
              Ye = Pe.getUint8(Ne++);
            Le.chromaFormat = Me, Le.bitDepthLumaMinus8 = qe, Le.bitDepthChromaMinus8 = ye;
            const te = [];
            for (let le = 0; le < Ye; le++) {
              const Me = Pe.getUint16(Ne, !1);
              Ne += 2, te.push(ee.subarray(Ne, Ne + Me)), Ne += Me
            }
            Le.sequenceParameterSetExt = te
          }
          return Le
        } catch (Pe) {
          return ye.e._error("Error deserializing AVC Decoder Configuration Record:", Pe), null
        }
      },
      Se = {
        1: {
          num: 1,
          den: 1
        },
        2: {
          num: 12,
          den: 11
        },
        3: {
          num: 10,
          den: 11
        },
        4: {
          num: 16,
          den: 11
        },
        5: {
          num: 40,
          den: 33
        },
        6: {
          num: 24,
          den: 11
        },
        7: {
          num: 20,
          den: 11
        },
        8: {
          num: 32,
          den: 11
        },
        9: {
          num: 80,
          den: 33
        },
        10: {
          num: 18,
          den: 11
        },
        11: {
          num: 15,
          den: 11
        },
        12: {
          num: 64,
          den: 33
        },
        13: {
          num: 160,
          den: 99
        },
        14: {
          num: 4,
          den: 3
        },
        15: {
          num: 3,
          den: 2
        },
        16: {
          num: 2,
          den: 1
        }
      },
      Ze = ee => {
        try {
          const Pe = he(ee),
            Ne = new Qe.b(Pe);
          Ne.skipBits(1), Ne.skipBits(2);
          if (7 !== Ne.readBits(5)) return null;
          const ye = Ne.readAlignedByte(),
            Ye = Ne.readAlignedByte(),
            te = Ne.readAlignedByte();
          (0, qe.Gc)(Ne);
          let le = 1,
            se = 0,
            xe = 0,
            Re = 0;
          if (100 === ye || 110 === ye || 122 === ye || 244 === ye || 44 === ye || 83 === ye || 86 === ye || 118 === ye || 128 === ye) {
            le = (0, qe.Gc)(Ne), 3 === le && (Re = Ne.readBits(1)), se = (0, qe.Gc)(Ne), xe = (0, qe.Gc)(Ne), Ne.skipBits(1);
            if (Ne.readBits(1))
              for (let ee = 0; ee < (3 !== le ? 8 : 12); ee++) {
                if (Ne.readBits(1)) {
                  const Pe = ee < 6 ? 16 : 64;
                  let Me = 8,
                    ye = 8;
                  for (let ee = 0; ee < Pe; ee++) {
                    if (0 !== ye) {
                      ye = (Me + (0, qe.Hc)(Ne) + 256) % 256
                    }
                    Me = 0 === ye ? Me : ye
                  }
                }
              }
          }(0, qe.Gc)(Ne);
          const Le = (0, qe.Gc)(Ne);
          if (0 === Le)(0, qe.Gc)(Ne);
          else if (1 === Le) {
            Ne.skipBits(1), (0, qe.Hc)(Ne), (0, qe.Hc)(Ne);
            const ee = (0, qe.Gc)(Ne);
            for (let Pe = 0; Pe < ee; Pe++)(0, qe.Hc)(Ne)
          }(0, qe.Gc)(Ne), Ne.skipBits(1);
          const me = (0, qe.Gc)(Ne),
            ue = (0, qe.Gc)(Ne),
            He = 16 * (me + 1),
            Xe = 16 * (ue + 1);
          let de = He,
            Ve = Xe;
          const Fe = Ne.readBits(1);
          Fe || Ne.skipBits(1), Ne.skipBits(1);
          if (Ne.readBits(1)) {
            const ee = (0, qe.Gc)(Ne),
              Pe = (0, qe.Gc)(Ne),
              Me = (0, qe.Gc)(Ne),
              ye = (0, qe.Gc)(Ne);
            let Ye, te;
            if (0 === (0 === Re ? le : 0)) Ye = 1, te = 2 - Fe;
            else {
              Ye = 3 === le ? 1 : 2, te = (1 === le ? 2 : 1) * (2 - Fe)
            }
            de -= Ye * (ee + Pe), Ve -= te * (Me + ye)
          }
          let Ze = 2,
            Ke = 2,
            ze = 2,
            We = 0,
            ke = {
              num: 1,
              den: 1
            },
            De = null,
            Je = null,
            ve = null,
            pe = null;
          const Ae = Ne.pos;
          if (Ne.readBits(1)) {
            if (Ne.readBits(1)) {
              const ee = Ne.readBits(8);
              if (255 === ee) ke = {
                num: Ne.readBits(16),
                den: Ne.readBits(16)
              };
              else {
                const Pe = Se[ee];
                Pe && (ke = Pe)
              }
            }
            Ne.readBits(1) && Ne.skipBits(1);
            if (Ne.readBits(1)) {
              Ne.skipBits(3), We = Ne.readBits(1);
              Ne.readBits(1) && (Ze = Ne.readBits(8), Ke = Ne.readBits(8), ze = Ne.readBits(8))
            }
            Ne.readBits(1) && ((0, qe.Gc)(Ne), (0, qe.Gc)(Ne));
            Ne.readBits(1) && (Ne.skipBits(32), Ne.skipBits(32), Ne.skipBits(1));
            const ee = Ne.readBits(1);
            ee && je(Ne);
            const Pe = Ne.readBits(1);
            Pe && je(Ne), (ee || Pe) && Ne.skipBits(1), Ne.skipBits(1), ve = Ne.pos, pe = Ne.readBits(1), pe && (Ne.skipBits(1), (0, qe.Gc)(Ne), (0, qe.Gc)(Ne), (0, qe.Gc)(Ne), (0, qe.Gc)(Ne), De = (0, qe.Gc)(Ne), Je = (0, qe.Gc)(Ne))
          }
          if (null === De) {
            (0, qe.P)(null === Je);
            if (44 !== ye && 86 !== ye && 100 !== ye && 110 !== ye && 122 !== ye && 244 !== ye || !(16 & Ye)) {
              const ee = me + 1,
                Pe = (2 - Fe) * (ue + 1),
                Ne = Me.h.find((ee => ee.level >= te)) ?? (0, qe.gc)(Me.h),
                ye = Math.min(Math.floor(Ne.maxDpbMbs / (ee * Pe)), 16);
              De = ye, Je = ye
            } else De = 0, Je = 0
          }
          return (0, qe.P)(null !== Je), {
            emulationUnpreventedBytes: Pe,
            profileIdc: ye,
            constraintFlags: Ye,
            levelIdc: te,
            frameMbsOnlyFlag: Fe,
            chromaFormatIdc: le,
            bitDepthLumaMinus8: se,
            bitDepthChromaMinus8: xe,
            codedWidth: He,
            codedHeight: Xe,
            displayWidth: de,
            displayHeight: Ve,
            pixelAspectRatio: ke,
            colourPrimaries: Ze,
            matrixCoefficients: ze,
            transferCharacteristics: Ke,
            fullRangeFlag: We,
            numReorderFrames: De,
            maxDecFrameBuffering: Je,
            vuiParametersFlagBitOffset: Ae,
            bitstreamRestrictionFlagBitOffset: ve,
            bitstreamRestrictionFlag: pe
          }
        } catch (Pe) {
          return ye.e._error("Error parsing AVC SPS:", Pe), null
        }
      },
      je = ee => {
        const Pe = (0, qe.Gc)(ee);
        ee.skipBits(4), ee.skipBits(4);
        for (let Ne = 0; Ne <= Pe; Ne++)(0, qe.Gc)(ee), (0, qe.Gc)(ee), ee.skipBits(1);
        ee.skipBits(5), ee.skipBits(5), ee.skipBits(5), ee.skipBits(5)
      },
      Ke = (ee, Pe) => {
        if (Pe.description) {
          const Ne = 3 & (0, qe.ud)(Pe.description)[21];
          return Le(ee, Ne + 1)
        }
        return Re(ee)
      },
      ze = ee => ee >> 1 & 63,
      We = ee => {
        try {
          const Pe = [],
            Ne = [],
            Me = [],
            Ye = [];
          for (const qe of Re(ee)) {
            const ye = ee.subarray(qe.offset, qe.offset + qe.length),
              te = ze(ye[0]);
            te === se.VPS_NUT ? Pe.push(ye) : te === se.SPS_NUT ? Ne.push(ye) : te === se.PPS_NUT ? Me.push(ye) : te !== se.PREFIX_SEI_NUT && te !== se.SUFFIX_SEI_NUT || Ye.push(ye)
          }
          if (0 === Ne.length || 0 === Me.length) return null;
          const te = (ee => {
            try {
              const Pe = new Qe.b(he(ee));
              Pe.skipBits(16), Pe.readBits(4);
              const Ne = Pe.readBits(3),
                Me = Pe.readBits(1),
                {
                  general_profile_space: ye,
                  general_tier_flag: Ye,
                  general_profile_idc: te,
                  general_profile_compatibility_flags: le,
                  general_constraint_indicator_flags: se,
                  general_level_idc: xe
                } = ke(Pe, Ne);
              (0, qe.Gc)(Pe);
              const Re = (0, qe.Gc)(Pe);
              let Le = 0;
              3 === Re && (Le = Pe.readBits(1));
              const me = (0, qe.Gc)(Pe),
                ue = (0, qe.Gc)(Pe);
              let He = me,
                Xe = ue;
              if (Pe.readBits(1)) {
                const ee = (0, qe.Gc)(Pe),
                  Ne = (0, qe.Gc)(Pe),
                  Me = (0, qe.Gc)(Pe),
                  ye = (0, qe.Gc)(Pe);
                let Ye = 1,
                  te = 1;
                const le = 0 === Le ? Re : 0;
                1 === le ? (Ye = 2, te = 2) : 2 === le && (Ye = 2, te = 1), He -= (ee + Ne) * Ye, Xe -= (Me + ye) * te
              }
              const de = (0, qe.Gc)(Pe),
                Ve = (0, qe.Gc)(Pe);
              (0, qe.Gc)(Pe);
              const Fe = Pe.readBits(1);
              let Se = 0;
              for (let ee = Fe ? 0 : Ne; ee <= Ne; ee++)(0, qe.Gc)(Pe), Se = (0, qe.Gc)(Pe), (0, qe.Gc)(Pe);
              (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), Pe.readBits(1) && Pe.readBits(1) && De(Pe), Pe.skipBits(1), Pe.skipBits(1), Pe.readBits(1) && (Pe.skipBits(4), Pe.skipBits(4), (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), Pe.skipBits(1));
              const Ze = (0, qe.Gc)(Pe);
              if (Je(Pe, Ze), Pe.readBits(1)) {
                const ee = (0, qe.Gc)(Pe);
                for (let Ne = 0; Ne < ee; Ne++)(0, qe.Gc)(Pe), Pe.skipBits(1)
              }
              Pe.skipBits(1), Pe.skipBits(1);
              let je = 2,
                Ke = 2,
                ze = 2,
                We = 0,
                ve = 0,
                Ae = {
                  num: 1,
                  den: 1
                };
              if (Pe.readBits(1)) {
                const ee = pe(Pe, Ne);
                Ae = ee.pixelAspectRatio, je = ee.colourPrimaries, Ke = ee.transferCharacteristics, ze = ee.matrixCoefficients, We = ee.fullRangeFlag, ve = ee.minSpatialSegmentationIdc
              }
              return {
                displayWidth: He,
                displayHeight: Xe,
                pixelAspectRatio: Ae,
                colourPrimaries: je,
                transferCharacteristics: Ke,
                matrixCoefficients: ze,
                fullRangeFlag: We,
                maxDecFrameBuffering: Se + 1,
                spsMaxSubLayersMinus1: Ne,
                spsTemporalIdNestingFlag: Me,
                generalProfileSpace: ye,
                generalTierFlag: Ye,
                generalProfileIdc: te,
                generalProfileCompatibilityFlags: le,
                generalConstraintIndicatorFlags: se,
                generalLevelIdc: xe,
                chromaFormatIdc: Re,
                bitDepthLumaMinus8: de,
                bitDepthChromaMinus8: Ve,
                minSpatialSegmentationIdc: ve
              }
            } catch (Pe) {
              return ye.e._error("Error parsing HEVC SPS:", Pe), null
            }
          })(Ne[0]);
          if (!te) return null;
          let le = 0;
          if (Me.length > 0) {
            const ee = Me[0],
              Pe = new Qe.b(he(ee));
            Pe.skipBits(16), (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), Pe.skipBits(1), Pe.skipBits(1), Pe.skipBits(3), Pe.skipBits(1), Pe.skipBits(1), (0, qe.Gc)(Pe), (0, qe.Gc)(Pe), (0, qe.Hc)(Pe), Pe.skipBits(1), Pe.skipBits(1), Pe.readBits(1) && (0, qe.Gc)(Pe), (0, qe.Hc)(Pe), (0, qe.Hc)(Pe), Pe.skipBits(1), Pe.skipBits(1), Pe.skipBits(1), Pe.skipBits(1);
            const Ne = Pe.readBits(1),
              ye = Pe.readBits(1);
            le = Ne || ye ? Ne && !ye ? 2 : !Ne && ye ? 3 : 0 : 0
          }
          const xe = [...Pe.length ? [{
            arrayCompleteness: 1,
            nalUnitType: se.VPS_NUT,
            nalUnits: Pe
          }] : [], ...Ne.length ? [{
            arrayCompleteness: 1,
            nalUnitType: se.SPS_NUT,
            nalUnits: Ne
          }] : [], ...Me.length ? [{
            arrayCompleteness: 1,
            nalUnitType: se.PPS_NUT,
            nalUnits: Me
          }] : [], ...Ye.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ze(Ye[0][0]),
            nalUnits: Ye
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: te.generalProfileSpace,
            generalTierFlag: te.generalTierFlag,
            generalProfileIdc: te.generalProfileIdc,
            generalProfileCompatibilityFlags: te.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: te.generalConstraintIndicatorFlags,
            generalLevelIdc: te.generalLevelIdc,
            minSpatialSegmentationIdc: te.minSpatialSegmentationIdc,
            parallelismType: le,
            chromaFormatIdc: te.chromaFormatIdc,
            bitDepthLumaMinus8: te.bitDepthLumaMinus8,
            bitDepthChromaMinus8: te.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: te.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: te.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: xe
          }
        } catch (Pe) {
          return ye.e._error("Error building HEVC Decoder Configuration Record:", Pe), null
        }
      },
      ke = (ee, Pe) => {
        const Ne = ee.readBits(2),
          Me = ee.readBits(1),
          qe = ee.readBits(5);
        let ye = 0;
        for (let Qe = 0; Qe < 32; Qe++) ye = ye << 1 | ee.readBits(1);
        const Ye = new Uint8Array(6);
        for (let Qe = 0; Qe < 6; Qe++) Ye[Qe] = ee.readBits(8);
        const te = ee.readBits(8),
          le = [],
          se = [];
        for (let Qe = 0; Qe < Pe; Qe++) le.push(ee.readBits(1)), se.push(ee.readBits(1));
        if (Pe > 0)
          for (let Qe = Pe; Qe < 8; Qe++) ee.skipBits(2);
        for (let Qe = 0; Qe < Pe; Qe++) le[Qe] && ee.skipBits(88), se[Qe] && ee.skipBits(8);
        return {
          general_profile_space: Ne,
          general_tier_flag: Me,
          general_profile_idc: qe,
          general_profile_compatibility_flags: ye,
          general_constraint_indicator_flags: Ye,
          general_level_idc: te
        }
      },
      De = ee => {
        for (let Pe = 0; Pe < 4; Pe++)
          for (let Ne = 0; Ne < (3 === Pe ? 2 : 6); Ne++) {
            if (ee.readBits(1)) {
              const Ne = Math.min(64, 1 << 4 + (Pe << 1));
              Pe > 1 && (0, qe.Hc)(ee);
              for (let Pe = 0; Pe < Ne; Pe++)(0, qe.Hc)(ee)
            } else(0, qe.Gc)(ee)
          }
      },
      Je = (ee, Pe) => {
        const Ne = [];
        for (let Me = 0; Me < Pe; Me++) Ne[Me] = ve(ee, Me, Pe, Ne)
      },
      ve = (ee, Pe, Ne, Me) => {
        let ye = 0,
          Ye = 0,
          te = 0;
        if (0 !== Pe && (Ye = ee.readBits(1)), Ye) {
          if (Pe === Ne) {
            te = Pe - ((0, qe.Gc)(ee) + 1)
          } else te = Pe - 1;
          ee.readBits(1), (0, qe.Gc)(ee);
          const Ye = Me[te] ?? 0;
          for (let Pe = 0; Pe <= Ye; Pe++) {
            ee.readBits(1) || ee.readBits(1)
          }
          ye = Me[te]
        } else {
          const Pe = (0, qe.Gc)(ee),
            Ne = (0, qe.Gc)(ee);
          for (let Me = 0; Me < Pe; Me++)(0, qe.Gc)(ee), ee.readBits(1);
          for (let Me = 0; Me < Ne; Me++)(0, qe.Gc)(ee), ee.readBits(1);
          ye = Pe + Ne
        }
        return ye
      },
      pe = (ee, Pe) => {
        let Ne = 2,
          Me = 2,
          ye = 2,
          Ye = 0,
          te = 0,
          le = {
            num: 1,
            den: 1
          };
        if (ee.readBits(1)) {
          const Pe = ee.readBits(8);
          if (255 === Pe) le = {
            num: ee.readBits(16),
            den: ee.readBits(16)
          };
          else {
            const ee = Se[Pe];
            ee && (le = ee)
          }
        }
        return ee.readBits(1) && ee.readBits(1), ee.readBits(1) && (ee.readBits(3), Ye = ee.readBits(1), ee.readBits(1) && (Ne = ee.readBits(8), Me = ee.readBits(8), ye = ee.readBits(8))), ee.readBits(1) && ((0, qe.Gc)(ee), (0, qe.Gc)(ee)), ee.readBits(1), ee.readBits(1), ee.readBits(1), ee.readBits(1) && ((0, qe.Gc)(ee), (0, qe.Gc)(ee), (0, qe.Gc)(ee), (0, qe.Gc)(ee)), ee.readBits(1) && (ee.readBits(32), ee.readBits(32), ee.readBits(1) && (0, qe.Gc)(ee), ee.readBits(1) && Ae(ee, !0, Pe)), ee.readBits(1) && (ee.readBits(1), ee.readBits(1), ee.readBits(1), te = (0, qe.Gc)(ee), (0, qe.Gc)(ee), (0, qe.Gc)(ee), (0, qe.Gc)(ee), (0, qe.Gc)(ee)), {
          pixelAspectRatio: le,
          colourPrimaries: Ne,
          transferCharacteristics: Me,
          matrixCoefficients: ye,
          fullRangeFlag: Ye,
          minSpatialSegmentationIdc: te
        }
      },
      Ae = (ee, Pe, Ne) => {
        let Me = !1,
          ye = !1,
          Ye = !1;
        Pe && (Me = 1 === ee.readBits(1), ye = 1 === ee.readBits(1), (Me || ye) && (Ye = 1 === ee.readBits(1), Ye && (ee.readBits(8), ee.readBits(5), ee.readBits(1), ee.readBits(5)), ee.readBits(4), ee.readBits(4), Ye && ee.readBits(4), ee.readBits(5), ee.readBits(5), ee.readBits(5)));
        for (let te = 0; te <= Ne; te++) {
          let Pe = !0;
          1 === ee.readBits(1) || (Pe = 1 === ee.readBits(1));
          let Ne = !1;
          Pe ? (0, qe.Gc)(ee) : Ne = 1 === ee.readBits(1);
          let te = 1;
          if (!Ne) {
            te = (0, qe.Gc)(ee) + 1
          }
          Me && ne(ee, te, Ye), ye && ne(ee, te, Ye)
        }
      },
      ne = (ee, Pe, Ne) => {
        for (let Me = 0; Me < Pe; Me++)(0, qe.Gc)(ee), (0, qe.Gc)(ee), Ne && ((0, qe.Gc)(ee), (0, qe.Gc)(ee)), ee.readBits(1)
      },
      Ue = ee => {
        const Pe = [];
        Pe.push(ee.configurationVersion), Pe.push((3 & ee.generalProfileSpace) << 6 | (1 & ee.generalTierFlag) << 5 | 31 & ee.generalProfileIdc), Pe.push(ee.generalProfileCompatibilityFlags >>> 24 & 255), Pe.push(ee.generalProfileCompatibilityFlags >>> 16 & 255), Pe.push(ee.generalProfileCompatibilityFlags >>> 8 & 255), Pe.push(255 & ee.generalProfileCompatibilityFlags), Pe.push(...ee.generalConstraintIndicatorFlags), Pe.push(255 & ee.generalLevelIdc), Pe.push(240 | ee.minSpatialSegmentationIdc >> 8 & 15), Pe.push(255 & ee.minSpatialSegmentationIdc), Pe.push(252 | 3 & ee.parallelismType), Pe.push(252 | 3 & ee.chromaFormatIdc), Pe.push(248 | 7 & ee.bitDepthLumaMinus8), Pe.push(248 | 7 & ee.bitDepthChromaMinus8), Pe.push(ee.avgFrameRate >> 8 & 255), Pe.push(255 & ee.avgFrameRate), Pe.push((3 & ee.constantFrameRate) << 6 | (7 & ee.numTemporalLayers) << 3 | (1 & ee.temporalIdNested) << 2 | 3 & ee.lengthSizeMinusOne), Pe.push(255 & ee.arrays.length);
        for (const Ne of ee.arrays) {
          Pe.push((1 & Ne.arrayCompleteness) << 7 | 63 & Ne.nalUnitType), Pe.push(Ne.nalUnits.length >> 8 & 255), Pe.push(255 & Ne.nalUnits.length);
          for (const ee of Ne.nalUnits) {
            Pe.push(ee.length >> 8 & 255), Pe.push(255 & ee.length);
            for (let Ne = 0; Ne < ee.length; Ne++) Pe.push(ee[Ne])
          }
        }
        return new Uint8Array(Pe)
      },
      we = ee => {
        try {
          const Pe = (0, qe.rd)(ee);
          let Ne = 0;
          const Me = Pe.getUint8(Ne++),
            ye = Pe.getUint8(Ne++),
            Ye = ye >> 6 & 3,
            te = ye >> 5 & 1,
            le = 31 & ye,
            se = Pe.getUint32(Ne, !1);
          Ne += 4;
          const Qe = ee.subarray(Ne, Ne + 6);
          Ne += 6;
          const xe = Pe.getUint8(Ne++),
            Re = (15 & Pe.getUint8(Ne++)) << 8 | Pe.getUint8(Ne++),
            Le = 3 & Pe.getUint8(Ne++),
            me = 3 & Pe.getUint8(Ne++),
            he = 7 & Pe.getUint8(Ne++),
            ue = 7 & Pe.getUint8(Ne++),
            He = Pe.getUint16(Ne, !1);
          Ne += 2;
          const Xe = Pe.getUint8(Ne++),
            de = Xe >> 6 & 3,
            Ve = Xe >> 3 & 7,
            Fe = Xe >> 2 & 1,
            Se = 3 & Xe,
            Ze = Pe.getUint8(Ne++),
            je = [];
          for (let qe = 0; qe < Ze; qe++) {
            const Me = Pe.getUint8(Ne++),
              qe = Me >> 7 & 1,
              ye = 63 & Me,
              Ye = Pe.getUint16(Ne, !1);
            Ne += 2;
            const te = [];
            for (let le = 0; le < Ye; le++) {
              const Me = Pe.getUint16(Ne, !1);
              Ne += 2, te.push(ee.subarray(Ne, Ne + Me)), Ne += Me
            }
            je.push({
              arrayCompleteness: qe,
              nalUnitType: ye,
              nalUnits: te
            })
          }
          return {
            configurationVersion: Me,
            generalProfileSpace: Ye,
            generalTierFlag: te,
            generalProfileIdc: le,
            generalProfileCompatibilityFlags: se,
            generalConstraintIndicatorFlags: Qe,
            generalLevelIdc: xe,
            minSpatialSegmentationIdc: Re,
            parallelismType: Le,
            chromaFormatIdc: me,
            bitDepthLumaMinus8: he,
            bitDepthChromaMinus8: ue,
            avgFrameRate: He,
            constantFrameRate: de,
            numTemporalLayers: Ve,
            temporalIdNested: Fe,
            lengthSizeMinusOne: Se,
            arrays: je
          }
        } catch (Pe) {
          return ye.e._error("Error deserializing HEVC Decoder Configuration Record:", Pe), null
        }
      };
    var Ee;
    ! function(ee) {
      ee[ee.audAllowed = 0] = "audAllowed", ee[ee.beforeFirstVcl = 1] = "beforeFirstVcl", ee[ee.afterFirstVcl = 2] = "afterFirstVcl", ee[ee.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ee[ee.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Ee || (Ee = {}));
    const Te = {
        1: {
          colourPrimaries: 5,
          transferCharacteristics: 6,
          matrixCoefficients: 5
        },
        2: {
          colourPrimaries: 1,
          transferCharacteristics: 1,
          matrixCoefficients: 1
        },
        3: {
          colourPrimaries: 6,
          transferCharacteristics: 6,
          matrixCoefficients: 6
        },
        4: {
          colourPrimaries: 7,
          transferCharacteristics: 7,
          matrixCoefficients: 7
        },
        5: {
          colourPrimaries: 9,
          transferCharacteristics: 14,
          matrixCoefficients: 9
        },
        7: {
          colourPrimaries: 1,
          transferCharacteristics: 13,
          matrixCoefficients: 0
        }
      },
      oe = ee => {
        const Pe = new Qe.b(ee);
        if (2 !== Pe.readBits(2)) return null;
        const Ne = Pe.readBits(1),
          ye = (Pe.readBits(1) << 1) + Ne;
        3 === ye && Pe.skipBits(1);
        if (1 === Pe.readBits(1)) return null;
        if (0 !== Pe.readBits(1)) return null;
        Pe.skipBits(2);
        if (4817730 !== Pe.readBits(24)) return null;
        let Ye = 8;
        if (ye >= 2) {
          Ye = Pe.readBits(1) ? 12 : 10
        }
        const te = Pe.readBits(3);
        let le = 0,
          se = 0;
        if (7 !== te) {
          if (se = Pe.readBits(1), 1 === ye || 3 === ye) {
            const ee = Pe.readBits(1),
              Ne = Pe.readBits(1);
            le = ee || Ne ? ee && !Ne ? 2 : 1 : 3, Pe.skipBits(1)
          } else le = 1
        } else le = 3, se = 1;
        const xe = (Pe.readBits(16) + 1) * (Pe.readBits(16) + 1);
        let Re = (0, qe.gc)(Me.t).level;
        for (const qe of Me.t)
          if (xe <= qe.maxPictureSize) {
            Re = qe.level;
            break
          } const Le = Te[te];
        return {
          profile: ye,
          level: Re,
          bitDepth: Ye,
          chromaSubsampling: le,
          videoFullRangeFlag: se,
          colourPrimaries: Le?.colourPrimaries ?? 2,
          transferCharacteristics: Le?.transferCharacteristics ?? 2,
          matrixCoefficients: Le?.matrixCoefficients ?? 2
        }
      },
      ge = function*(ee) {
        const Pe = new Qe.b(ee),
          Ne = () => {
            let ee = 0;
            for (let Ne = 0; Ne < 8; Ne++) {
              const Me = Pe.readAlignedByte();
              if (ee += (127 & Me) * 2 ** (7 * Ne), !(128 & Me)) break;
              if (7 === Ne && 128 & Me) return null
            }
            return ee > 2 ** 32 - 1 ? null : ee
          };
        for (; Pe.getBitsLeft() >= 8;) {
          Pe.skipBits(1);
          const Me = Pe.readBits(4),
            ye = Pe.readBits(1),
            Ye = Pe.readBits(1);
          let te;
          if (Pe.skipBits(1), ye && Pe.skipBits(8), Ye) {
            const ee = Ne();
            if (null === ee) return;
            te = ee
          } else te = Math.floor(Pe.getBitsLeft() / 8);
          (0, qe.P)(Pe.pos % 8 === 0), yield {
            type: Me,
            data: ee.subarray(Pe.pos / 8, Pe.pos / 8 + te)
          }, Pe.skipBits(8 * te)
        }
      },
      Ge = ee => {
        for (const {
            type: Pe,
            data: Ne
          }
          of ge(ee)) {
          if (1 !== Pe) continue;
          const ee = new Qe.b(Ne),
            Me = ee.readBits(3),
            qe = (ee.readBits(1), ee.readBits(1));
          let ye = 0,
            Ye = 0,
            te = 0;
          if (qe) ye = ee.readBits(5);
          else {
            let Pe = 0;
            if (ee.readBits(1)) {
              ee.skipBits(32), ee.skipBits(32);
              if (ee.readBits(1)) {
                let Pe = 0;
                for (; Pe < 32 && !ee.readBits(1);) Pe++;
                Pe < 32 && ee.skipBits(Pe)
              }
              Pe = ee.readBits(1), Pe && (te = ee.readBits(5), ee.skipBits(32), ee.skipBits(5), ee.skipBits(5))
            }
            const Ne = ee.readBits(1),
              Me = ee.readBits(5);
            for (let qe = 0; qe <= Me; qe++) {
              ee.skipBits(12);
              const Me = ee.readBits(5);
              if (0 === qe && (ye = Me), Me > 7) {
                const Pe = ee.readBits(1);
                0 === qe && (Ye = Pe)
              }
              if (Pe) {
                if (ee.readBits(1)) {
                  const Pe = te + 1;
                  ee.skipBits(Pe), ee.skipBits(Pe), ee.skipBits(1)
                }
              }
              if (Ne) {
                ee.readBits(1) && ee.skipBits(4)
              }
            }
          }
          const le = ee.readBits(4),
            se = ee.readBits(4),
            xe = le + 1;
          ee.skipBits(xe);
          const Re = se + 1;
          ee.skipBits(Re);
          let Le = 0;
          if (Le = qe ? 0 : ee.readBits(1), Le && (ee.skipBits(4), ee.skipBits(3)), ee.skipBits(1), ee.skipBits(1), ee.skipBits(1), !qe) {
            ee.skipBits(1), ee.skipBits(1), ee.skipBits(1), ee.skipBits(1);
            const Pe = ee.readBits(1);
            Pe && (ee.skipBits(1), ee.skipBits(1));
            let Ne = 0;
            if (Ne = ee.readBits(1) ? 2 : ee.readBits(1), Ne > 0) {
              ee.readBits(1) || ee.skipBits(1)
            }
            Pe && ee.skipBits(3)
          }
          ee.skipBits(1), ee.skipBits(1), ee.skipBits(1);
          const me = ee.readBits(1);
          let he = 8;
          if (2 === Me && me) {
            he = ee.readBits(1) ? 12 : 10
          } else Me <= 2 && (he = me ? 10 : 8);
          let ue = 0;
          1 !== Me && (ue = ee.readBits(1));
          let He = 2,
            Xe = 2,
            de = 2;
          ee.readBits(1) && (He = ee.readBits(8), Xe = ee.readBits(8), de = ee.readBits(8));
          let Ve = 0,
            Fe = 1,
            Se = 1,
            Ze = 0;
          return ue ? Ve = ee.readBits(1) : 1 === He && 13 === Xe && 0 === de ? (Ve = 1, Fe = 0, Se = 0) : (Ve = ee.readBits(1), 0 === Me ? (Fe = 1, Se = 1) : 1 === Me ? (Fe = 0, Se = 0) : 12 === he ? (Fe = ee.readBits(1), Se = Fe ? ee.readBits(1) : 0) : (Fe = 1, Se = 0), Fe && Se && (Ze = ee.readBits(2))), {
            profile: Me,
            level: ye,
            tier: Ye,
            bitDepth: he,
            monochrome: ue,
            chromaSubsamplingX: Fe,
            chromaSubsamplingY: Se,
            chromaSamplePosition: Ze,
            videoFullRangeFlag: Ve,
            colourPrimaries: He,
            transferCharacteristics: Xe,
            matrixCoefficients: de
          }
        }
        return null
      },
      re = ee => 2 !== ee.colourPrimaries || 2 !== ee.transferCharacteristics || 2 !== ee.matrixCoefficients,
      Be = ee => {
        const Pe = (0, qe.rd)(ee),
          Ne = Pe.getUint8(9),
          Me = Pe.getUint16(10, !0),
          ye = Pe.getUint32(12, !0),
          Ye = Pe.getInt16(16, !0),
          te = Pe.getUint8(18);
        let le = null;
        return te && (le = ee.subarray(19, 21 + Ne)), {
          outputChannelCount: Ne,
          preSkip: Me,
          inputSampleRate: ye,
          outputGain: Ye,
          channelMappingFamily: te,
          channelMappingTable: le
        }
      },
      Ce = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      fe = ee => {
        const Pe = ee[0] >> 3,
          Ne = 3 & ee[0];
        let Me;
        return Me = 0 === Ne ? 1 : 1 === Ne || 2 === Ne ? 2 : 63 & ee[1], {
          durationInSamples: Ce[Pe] * Me
        }
      },
      Ie = ee => {
        if (ee.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ee[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ee.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Pe = ee.length,
          Ne = new Uint8Array(Pe);
        for (let Qe = 0; Qe < Pe; Qe++) Ne[Qe] = ee[Pe - 1 - Qe];
        const Me = new Qe.b(Ne);
        let qe = 0;
        for (; Me.getBitsLeft() > 97;)
          if (1 === Me.readBits(1)) {
            qe = Me.pos;
            break
          } if (0 === qe) throw new Error("Invalid Setup header: framing bit not found.");
        let ye = 0,
          Ye = !1,
          te = 0;
        for (; Me.getBitsLeft() >= 97;) {
          const ee = Me.pos,
            Pe = Me.readBits(8),
            Ne = Me.readBits(16),
            qe = Me.readBits(16);
          if (Pe > 63 || 0 !== Ne || 0 !== qe) {
            Me.pos = ee;
            break
          }
          if (Me.skipBits(1), ye++, ye > 64) break;
          Me.clone().readBits(6) + 1 === ye && (Ye = !0, te = ye)
        }
        if (!Ye) throw new Error("Invalid Setup header: mode header not found.");
        if (te > 63) throw new Error(`Unsupported mode count: ${te}.`);
        const le = te;
        Me.pos = 0, Me.skipBits(qe);
        const se = Array(le).fill(0);
        for (let Qe = le - 1; Qe >= 0; Qe--) Me.skipBits(40), se[Qe] = Me.readBits(1);
        return {
          modeBlockflags: se
        }
      },
      ie = (ee, Pe, Ne) => {
        switch (ee) {
          case "avc":
            for (const ee of ((ee, Pe) => {
                if (Pe.description) {
                  const Ne = 3 & (0, qe.ud)(Pe.description)[4];
                  return Le(ee, Ne + 1)
                }
                return Re(ee)
              })(Ne, Pe)) {
              const Pe = Ne[ee.offset],
                Me = me(Pe);
              if (Me >= le.NON_IDR_SLICE && Me <= le.SLICE_DPC) return "delta";
              if (Me === le.IDR) return "key";
              if (Me === le.SEI && !(0, qe.Eb)()) {
                const Pe = Ne.subarray(ee.offset, ee.offset + ee.length),
                  Me = he(Pe);
                let ye = 1;
                do {
                  let ee = 0;
                  for (;;) {
                    const Pe = Me[ye++];
                    if (void 0 === Pe) break;
                    if (ee += Pe, Pe < 255) break
                  }
                  let Pe = 0;
                  for (;;) {
                    const ee = Me[ye++];
                    if (void 0 === ee) break;
                    if (Pe += ee, ee < 255) break
                  }
                  if (ee === 6) {
                    const ee = new Qe.b(Me);
                    ee.pos = 8 * ye;
                    const Pe = (0, qe.Gc)(ee),
                      Ne = ee.readBits(1);
                    if (0 === Pe && 1 === Ne) return "key"
                  }
                  ye += Pe
                } while (ye < Me.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ee of Ke(Ne, Pe)) {
              const Pe = ze(Ne[ee.offset]);
              if (Pe < se.BLA_W_LP) return "delta";
              if (Pe <= se.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Ne[0]) ? "key" : "delta";
          case "vp9": {
            const ee = new Qe.b(Ne);
            if (2 !== ee.readBits(2)) return null;
            const Pe = ee.readBits(1);
            3 === (ee.readBits(1) << 1) + Pe && ee.skipBits(1);
            if (ee.readBits(1)) return null;
            return 0 === ee.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ee = !1;
            for (const {
                type: Pe,
                data: Me
              }
              of ge(Ne))
              if (1 === Pe) {
                const Pe = new Qe.b(Me);
                Pe.skipBits(4), ee = !!Pe.readBits(1)
              } else if (3 === Pe || 6 === Pe || 7 === Pe) {
              if (ee) return "key";
              const Pe = new Qe.b(Me);
              if (Pe.readBits(1)) return null;
              return 0 === Pe.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, qe.L)(ee), (0, qe.P)(!1)
        }
      };
    var Oe;
    ! function(ee) {
      ee[ee.STREAMINFO = 0] = "STREAMINFO", ee[ee.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ee[ee.PICTURE = 6] = "PICTURE"
    }(Oe || (Oe = {}));
    const ce = (ee, Pe, Ne) => {
        const Me = [ee],
          ye = qe.jd.encode(xe.d);
        let Ye = new Uint8Array(4 + ye.length),
          te = new DataView(Ye.buffer);
        te.setUint32(0, ye.length, !0), Ye.set(ye, 4), Me.push(Ye);
        const le = [],
          se = (ee, Pe) => {
            const Ne = `${ee}=${Pe}`,
              ye = qe.jd.encode(Ne);
            Ye = new Uint8Array(4 + ye.length), te = new DataView(Ye.buffer), te.setUint32(0, ye.length, !0), Ye.set(ye, 4), Me.push(Ye), le.push(ee)
          };
        for (const {
            key: xe,
            value: he
          }
          of(0, qe.fc)(Pe)) switch (xe) {
          case "title":
            se("TITLE", he);
            break;
          case "description":
            se("DESCRIPTION", he);
            break;
          case "artist":
            se("ARTIST", he);
            break;
          case "album":
            se("ALBUM", he);
            break;
          case "albumArtist":
            se("ALBUMARTIST", he);
            break;
          case "genre":
            se("GENRE", he);
            break;
          case "date":
            se("DATE", he.toISOString().slice(0, 10));
            break;
          case "comment":
            se("COMMENT", he);
            break;
          case "lyrics":
            se("LYRICS", he);
            break;
          case "trackNumber":
            se("TRACKNUMBER", he.toString());
            break;
          case "tracksTotal":
            se("TRACKTOTAL", he.toString());
            break;
          case "discNumber":
            se("DISCNUMBER", he.toString());
            break;
          case "discsTotal":
            se("DISCTOTAL", he.toString());
            break;
          case "beatsPerMinute":
            se("BPM", he.toString());
            break;
          case "images":
            if (!Ne) break;
            for (const ee of he) {
              const Pe = "coverFront" === ee.kind ? 3 : "coverBack" === ee.kind ? 4 : 0,
                Ne = new Uint8Array(ee.mimeType.length);
              for (let qe = 0; qe < ee.mimeType.length; qe++) Ne[qe] = ee.mimeType.charCodeAt(qe);
              const Me = qe.jd.encode(ee.description ?? ""),
                ye = new Uint8Array(8 + Ne.length + 4 + Me.length + 16 + 4 + ee.data.length),
                Ye = (0, qe.rd)(ye);
              Ye.setUint32(0, Pe, !1), Ye.setUint32(4, Ne.length, !1), ye.set(Ne, 8), Ye.setUint32(8 + Ne.length, Me.length, !1), ye.set(Me, 12 + Ne.length), Ye.setUint32(28 + Ne.length + Me.length, ee.data.length, !1), ye.set(ee.data, 32 + Ne.length + Me.length);
              se("METADATA_BLOCK_PICTURE", (0, qe.T)(ye))
            }
            break;
          case "raw":
            break;
          default:
            (0, qe.L)(xe)
        }
        if (Pe.raw)
          for (const qe in Pe.raw) {
            const ee = Pe.raw[qe] ?? Pe.raw[qe.toLowerCase()];
            if ("vendor" !== qe && null != ee && !le.includes(qe))
              if ("string" === typeof ee) se(qe, ee);
              else if (Array.isArray(ee)) {
              if (ee.every((ee => "string" === typeof ee)))
                for (const Pe of ee) se(qe, Pe)
            }
          }
        const Qe = new Uint8Array(4);
        (0, qe.rd)(Qe).setUint32(0, le.length, !0), Me.splice(2, 0, Qe);
        const Re = Me.reduce(((ee, Pe) => ee + Pe.length), 0),
          Le = new Uint8Array(Re);
        let me = 0;
        for (const qe of Me) Le.set(qe, me), me += qe.length;
        return Le
      },
      ae = ee => {
        if (ee.length < 7) return null;
        if (11 !== ee[0] || 119 !== ee[1]) return null;
        const Pe = new Qe.b(ee);
        Pe.skipBits(16), Pe.skipBits(16);
        const Ne = Pe.readBits(2);
        if (3 === Ne) return null;
        const Me = Pe.readBits(6),
          qe = Pe.readBits(5);
        if (qe > 8) return null;
        const ye = Pe.readBits(3),
          Ye = Pe.readBits(3);
        0 !== (1 & Ye) && 1 !== Ye && Pe.skipBits(2), 0 !== (4 & Ye) && Pe.skipBits(2), 2 === Ye && Pe.skipBits(2);
        return {
          fscod: Ne,
          bsid: qe,
          bsmod: ye,
          acmod: Ye,
          lfeon: Pe.readBits(1),
          bitRateCode: Math.floor(Me / 2)
        }
      },
      be = new Uint8Array([5, 4, 65, 67, 45, 51]),
      eP = new Uint8Array([5, 4, 69, 65, 67, 51]),
      PP = [1, 2, 3, 6],
      NP = ee => {
        if (ee.length < 6) return null;
        if (11 !== ee[0] || 119 !== ee[1]) return null;
        const Pe = new Qe.b(ee);
        Pe.skipBits(16);
        const Ne = Pe.readBits(2);
        if (Pe.skipBits(3), 0 !== Ne && 2 !== Ne) return null;
        const Me = Pe.readBits(11),
          qe = Pe.readBits(2);
        let ye, le = 0;
        3 === qe ? (le = Pe.readBits(2), ye = 3) : ye = Pe.readBits(2);
        const se = Pe.readBits(3),
          xe = Pe.readBits(1),
          Re = Pe.readBits(5);
        if (Re < 11 || Re > 16) return null;
        const Le = PP[ye];
        let me;
        me = qe < 3 ? Ye[qe] / 1e3 : te[le] / 1e3;
        return {
          dataRate: Math.round((Me + 1) * me / (16 * Le)),
          substreams: [{
            fscod: qe,
            fscod2: le,
            bsid: Re,
            bsmod: 0,
            acmod: se,
            lfeon: xe,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      MP = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      qP = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      yP = [16, 16, 20, 20, 0, 24, 24, 0],
      YP = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      tP = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      lP = [32e3, 44100, 48e3, 0],
      sP = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      QP = [512, 1024, 2048, 4096],
      xP = ee => {
        const Pe = RP(ee),
          Ne = (0, qe.rd)(ee);
        let Me = Pe ? 4 * Math.ceil(Pe.frameSize / 4) : 0,
          ye = null;
        for (; Me + 4 <= ee.length && 1683496997 === Ne.getUint32(Me);) {
          const Pe = LP(ee.subarray(Me));
          if (!Pe) break;
          ye ??= Pe, Me += Pe.frameSize
        }
        if (Pe) return {
          frameSize: ye ? Me : Pe.frameSize,
          sampleRate: Pe.sampleRate,
          numberOfChannels: Pe.numberOfChannels,
          sampleCount: Pe.sampleCount,
          channelLayout: Pe.channelLayout,
          pcmResolution: Pe.pcmResolution,
          bitRate: Pe.bitRate,
          core: Pe,
          hasExtensions: null !== ye
        };
        if (!ye?.asset) return null;
        const {
          asset: Ye
        } = ye;
        return {
          frameSize: Me,
          sampleRate: Ye.sampleRate,
          numberOfChannels: Ye.numberOfChannels,
          sampleCount: Ye.sampleCount,
          channelLayout: Ye.channelLayout,
          pcmResolution: Ye.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      RP = ee => {
        if (ee.length < 18) return null;
        if (127 !== ee[0] || 254 !== ee[1] || 128 !== ee[2] || 1 !== ee[3]) return null;
        const Pe = new Qe.b(ee);
        if (Pe.skipBits(32), Pe.skipBits(1), 31 !== Pe.readBits(5)) return null;
        const Ne = Pe.readBits(1),
          Me = Pe.readBits(7) + 1;
        if (Me % 8 !== 0) return null;
        const qe = Pe.readBits(14) + 1;
        if (qe < 96) return null;
        const ye = Pe.readBits(6);
        if (ye >= YP.length) return null;
        const Ye = MP[Pe.readBits(4)];
        if (0 === Ye) return null;
        const te = qP[Pe.readBits(5)];
        if (0 !== Pe.readBits(1)) return null;
        Pe.skipBits(4), Pe.skipBits(5);
        const le = Pe.readBits(2);
        if (3 === le) return null;
        Pe.skipBits(1), Ne && Pe.skipBits(16), Pe.skipBits(7);
        const se = yP[Pe.readBits(3)];
        if (0 === se) return null;
        const xe = 0 !== le;
        return {
          frameSize: qe,
          sampleRate: Ye,
          numberOfChannels: YP[ye] + (xe ? 1 : 0),
          sampleCount: 32 * Me,
          channelLayout: tP[ye] | (xe ? 8 : 0),
          amode: ye,
          lfePresent: xe,
          bitRate: te,
          pcmResolution: se
        }
      },
      LP = ee => {
        if (ee.length < 10) return null;
        if (100 !== ee[0] || 88 !== ee[1] || 32 !== ee[2] || 37 !== ee[3]) return null;
        const Pe = new Qe.b(ee);
        Pe.skipBits(32), Pe.skipBits(8);
        const Ne = Pe.readBits(2),
          Me = Pe.readBits(1),
          ye = 8 + 4 * Me,
          Ye = 16 + 4 * Me;
        Pe.skipBits(ye);
        const te = Pe.readBits(Ye) + 1,
          le = {
            frameSize: te,
            asset: null
          };
        if (!Pe.readBits(1)) return le;
        const se = lP[Pe.readBits(2)],
          xe = 512 * (Pe.readBits(3) + 1);
        Pe.readBits(1) && Pe.skipBits(36);
        const Re = Pe.readBits(3) + 1,
          Le = Pe.readBits(3) + 1,
          me = [];
        for (let qe = 0; qe < Re; qe++) me.push(Pe.readBits(Ne + 1));
        for (const Qe of me) Pe.skipBits(8 * (0, qe.yc)(Qe));
        if (Pe.readBits(1)) {
          Pe.skipBits(2);
          const ee = Pe.readBits(2) + 1 << 2,
            Ne = Pe.readBits(2) + 1;
          Pe.skipBits(Ne * ee)
        }
        for (let qe = 0; qe < Le; qe++) Pe.skipBits(Ye);
        Pe.skipBits(9), Pe.skipBits(3), Pe.readBits(1) && Pe.skipBits(4), Pe.readBits(1) && Pe.skipBits(24), Pe.readBits(1) && Pe.skipBits(8 * (Pe.readBits(10) + 1));
        const he = Pe.readBits(5) + 1,
          ue = sP[Pe.readBits(4)],
          He = Pe.readBits(8) + 1;
        let Xe = 0;
        if (Pe.readBits(1) && (He > 2 && Pe.skipBits(1), He > 6 && Pe.skipBits(1), Pe.readBits(1))) {
          const ee = Pe.readBits(2) + 1 << 2;
          Xe = Pe.readBits(ee)
        }
        return 0 === se || Pe.getBitsLeft() < 0 ? le : {
          frameSize: te,
          asset: {
            sampleRate: ue,
            numberOfChannels: He,
            sampleCount: Math.round(xe * ue / se),
            channelLayout: Xe,
            pcmResolution: he
          }
        }
      },
      mP = ee => {
        const Pe = new Uint8Array(20),
          Ne = (0, qe.rd)(Pe);
        Ne.setUint32(0, ee.sampleRate), Ne.setUint32(4, ee.bitRate), Ne.setUint32(8, ee.bitRate), Pe[12] = ee.pcmResolution;
        const Me = ee.core && !ee.hasExtensions ? 1 : 0,
          ye = new Qe.b(Pe);
        return ye.seekToByte(13), ye.writeBits(2, Math.max(QP.indexOf(ee.sampleCount), 0)), ye.writeBits(5, Me), ye.writeBits(1, ee.core?.lfePresent ? 1 : 0), ye.writeBits(6, ee.core?.amode ?? 0), ye.writeBits(14, ee.core ? ee.core.frameSize - 1 : 0), ye.writeBits(1, 0), ye.writeBits(3, 0), ye.writeBits(16, ee.channelLayout), ye.writeBits(1, 0), ye.writeBits(1, 0), ye.writeBits(1, 0), ye.writeBits(5, 0), Pe
      }
  },
  42570: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      B: () => Se,
      E: () => Fe,
      H: () => Ve,
      K: () => De,
      O: () => ke,
      S: () => We,
      U: () => ze,
      Y: () => Ee,
      _: () => Te,
      ab: () => Ue,
      e: () => le,
      h: () => Qe,
      i: () => te,
      k: () => je,
      m: () => Ye,
      o: () => se,
      q: () => ye,
      t: () => Re,
      u: () => Ze,
      x: () => de
    });
    var Me = Ne(42576),
      qe = Ne(42545);
    const ye = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Ye = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      te = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      le = [...te, ...Ye],
      se = ["webvtt"],
      Qe = [{
        maxMacroblocks: 99,
        maxBitrate: 64e3,
        maxDpbMbs: 396,
        level: 10
      }, {
        maxMacroblocks: 396,
        maxBitrate: 192e3,
        maxDpbMbs: 900,
        level: 11
      }, {
        maxMacroblocks: 396,
        maxBitrate: 384e3,
        maxDpbMbs: 2376,
        level: 12
      }, {
        maxMacroblocks: 396,
        maxBitrate: 768e3,
        maxDpbMbs: 2376,
        level: 13
      }, {
        maxMacroblocks: 396,
        maxBitrate: 2e6,
        maxDpbMbs: 2376,
        level: 20
      }, {
        maxMacroblocks: 792,
        maxBitrate: 4e6,
        maxDpbMbs: 4752,
        level: 21
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 4e6,
        maxDpbMbs: 8100,
        level: 22
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 1e7,
        maxDpbMbs: 8100,
        level: 30
      }, {
        maxMacroblocks: 3600,
        maxBitrate: 14e6,
        maxDpbMbs: 18e3,
        level: 31
      }, {
        maxMacroblocks: 5120,
        maxBitrate: 2e7,
        maxDpbMbs: 20480,
        level: 32
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 2e7,
        maxDpbMbs: 32768,
        level: 40
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 5e7,
        maxDpbMbs: 32768,
        level: 41
      }, {
        maxMacroblocks: 8704,
        maxBitrate: 5e7,
        maxDpbMbs: 34816,
        level: 42
      }, {
        maxMacroblocks: 22080,
        maxBitrate: 135e6,
        maxDpbMbs: 110400,
        level: 50
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 51
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 52
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 24e7,
        maxDpbMbs: 696320,
        level: 60
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 48e7,
        maxDpbMbs: 696320,
        level: 61
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 8e8,
        maxDpbMbs: 696320,
        level: 62
      }],
      xe = [{
        maxPictureSize: 36864,
        maxBitrate: 128e3,
        tier: "L",
        level: 30
      }, {
        maxPictureSize: 122880,
        maxBitrate: 15e5,
        tier: "L",
        level: 60
      }, {
        maxPictureSize: 245760,
        maxBitrate: 3e6,
        tier: "L",
        level: 63
      }, {
        maxPictureSize: 552960,
        maxBitrate: 6e6,
        tier: "L",
        level: 90
      }, {
        maxPictureSize: 983040,
        maxBitrate: 1e7,
        tier: "L",
        level: 93
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 12e6,
        tier: "L",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        tier: "H",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 2e7,
        tier: "L",
        level: 123
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 5e7,
        tier: "H",
        level: 123
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 25e6,
        tier: "L",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "L",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "L",
        level: 156
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 156
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "L",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 12e7,
        tier: "L",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "L",
        level: 186
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 186
      }],
      Re = [{
        maxPictureSize: 36864,
        maxBitrate: 2e5,
        level: 10
      }, {
        maxPictureSize: 73728,
        maxBitrate: 8e5,
        level: 11
      }, {
        maxPictureSize: 122880,
        maxBitrate: 18e5,
        level: 20
      }, {
        maxPictureSize: 245760,
        maxBitrate: 36e5,
        level: 21
      }, {
        maxPictureSize: 552960,
        maxBitrate: 72e5,
        level: 30
      }, {
        maxPictureSize: 983040,
        maxBitrate: 12e6,
        level: 31
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 18e6,
        level: 40
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        level: 41
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        level: 50
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 12e7,
        level: 51
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 18e7,
        level: 52
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 18e7,
        level: 60
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        level: 61
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        level: 62
      }],
      Le = [{
        maxPictureSize: 147456,
        maxBitrate: 15e5,
        tier: "M",
        level: 0
      }, {
        maxPictureSize: 278784,
        maxBitrate: 3e6,
        tier: "M",
        level: 1
      }, {
        maxPictureSize: 665856,
        maxBitrate: 6e6,
        tier: "M",
        level: 4
      }, {
        maxPictureSize: 1065024,
        maxBitrate: 1e7,
        tier: "M",
        level: 5
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 12e6,
        tier: "M",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 3e7,
        tier: "H",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 2e7,
        tier: "M",
        level: 9
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 5e7,
        tier: "H",
        level: 9
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 3e7,
        tier: "M",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "M",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "M",
        level: 14
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 14
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 1e8,
        tier: "M",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 19
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 19
      }],
      me = ".01.01.01.01.00",
      he = ".0.110.01.01.01.0",
      ue = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      He = ["dtsc", "dtsh", "dtsl", "dtse"],
      Xe = [{
        fourCc: "apco",
        bitrate: 45e6,
        alpha: !1
      }, {
        fourCc: "apcs",
        bitrate: 102e6,
        alpha: !1
      }, {
        fourCc: "apcn",
        bitrate: 147e6,
        alpha: !1
      }, {
        fourCc: "apch",
        bitrate: 22e7,
        alpha: !1
      }, {
        fourCc: "ap4h",
        bitrate: 33e7,
        alpha: !0
      }, {
        fourCc: "ap4x",
        bitrate: 5e8,
        alpha: !0
      }],
      de = (ee, Pe, Ne, Me, ye) => {
        if ("avc" === ee) {
          const ee = 100,
            ye = Math.ceil(Pe / 16) * Math.ceil(Ne / 16),
            Ye = Qe.find((ee => ye <= ee.maxMacroblocks && Me <= ee.maxBitrate)) ?? (0, qe.gc)(Qe),
            te = Ye ? Ye.level : 0;
          return `avc1.${ee.toString(16).padStart(2,"0")}${"00"}${te.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ee) {
          const ee = "",
            ye = 1,
            Ye = "6",
            te = Pe * Ne,
            le = xe.find((ee => te <= ee.maxPictureSize && Me <= ee.maxBitrate)) ?? (0, qe.gc)(xe),
            se = "B0";
          return `hev1.${ee}${ye}.${Ye}.${le.tier}${le.level}.${se}`
        }
        if ("vp8" === ee) return "vp8";
        if ("vp9" === ee) {
          const ee = Pe * Ne,
            ye = "08";
          return `vp09.${"00"}.${(Re.find((Pe=>ee<=Pe.maxPictureSize&&Me<=Pe.maxBitrate))??(0,qe.gc)(Re)).level.toString().padStart(2,"0")}.${ye}`
        }
        if ("av1" === ee) {
          const ee = 0,
            ye = Pe * Ne,
            Ye = Le.find((ee => ye <= ee.maxPictureSize && Me <= ee.maxBitrate)) ?? (0, qe.gc)(Le),
            te = "08";
          return `av01.${ee}.${Ye.level.toString().padStart(2,"0")}${Ye.tier}.${te}`
        }
        if ("prores" === ee) {
          const ee = 2073600,
            qe = Math.pow(Pe * Ne / ee, .95),
            Ye = Xe.filter((ee => ee.alpha === ye));
          let te = Ye[0].fourCc,
            le = 1 / 0;
          for (const {
              fourCc: Pe,
              bitrate: Ne
            }
            of Ye) {
            const ee = Math.abs(Ne * qe - Me);
            ee < le && (le = ee, te = Pe)
          }
          return te
        }
        throw (0, qe.L)(ee), new TypeError(`Unhandled codec '${String(ee)}'.`)
      },
      Ve = ee => {
        const Pe = ee.split(".");
        return [1, 1, Number(Pe[1]), 2, 1, Number(Pe[2]), 3, 1, Number(Pe[3]), 4, 1, Pe[4] ? Number(Pe[4]) : 1]
      },
      Fe = ee => {
        const Pe = ee.split("."),
          Ne = Number(Pe[1]),
          Me = Pe[2],
          qe = (Ne << 5) + Number(Me.slice(0, -1)),
          ye = "H" === Me.slice(-1) ? 1 : 0,
          Ye = Number(Pe[3]);
        return [129, qe, (ye << 7) + ((8 === Ye ? 0 : 1) << 6) + ((12 === Ye ? 1 : 0) << 5) + ((Pe[4] ? Number(Pe[4]) : 0) << 4) + ((Pe[5] ? Number(Pe[5][0]) : 1) << 3) + ((Pe[5] ? Number(Pe[5][1]) : 1) << 2) + (Pe[5] ? Number(Pe[5][2]) : 0), 0]
      },
      Se = ee => {
        const {
          codec: Pe,
          codecDescription: Ne,
          colorSpace: ye,
          avcCodecInfo: Ye,
          hevcCodecInfo: te,
          vp9CodecInfo: le,
          av1CodecInfo: se,
          proresFormat: Qe
        } = ee;
        if ("avc" === Pe) {
          if ((0, qe.P)(null !== ee.avcType), Ye) {
            const Pe = new Uint8Array([Ye.avcProfileIndication, Ye.profileCompatibility, Ye.avcLevelIndication]);
            return `avc${ee.avcType}.${(0,qe.U)(Pe)}`
          }
          if (!Ne || Ne.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ee.avcType}.${(0,qe.U)(Ne.subarray(1,4))}`
        }
        if ("hevc" === Pe) {
          let ee, Pe, Me, ye, Ye, le;
          if (te) ee = te.generalProfileSpace, Pe = te.generalProfileIdc, Me = (0, qe.Lc)(te.generalProfileCompatibilityFlags), ye = te.generalTierFlag, Ye = te.generalLevelIdc, le = [...te.generalConstraintIndicatorFlags];
          else {
            if (!Ne || Ne.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const te = (0, qe.rd)(Ne),
              se = te.getUint8(1);
            ee = se >> 6 & 3, Pe = 31 & se, Me = (0, qe.Lc)(te.getUint32(2)), ye = se >> 5 & 1, Ye = te.getUint8(12), le = [];
            for (let ee = 0; ee < 6; ee++) le.push(te.getUint8(6 + ee))
          }
          let se = "hev1.";
          for (se += ["", "A", "B", "C"][ee] + Pe, se += ".", se += Me.toString(16).toUpperCase(), se += ".", se += 0 === ye ? "L" : "H", se += Ye; le.length > 0 && 0 === le[le.length - 1];) le.pop();
          return le.length > 0 && (se += ".", se += le.map((ee => ee.toString(16).toUpperCase())).join(".")), se
        }
        if ("vp8" === Pe) return "vp8";
        if ("vp9" === Pe) {
          if (!le) {
            const Pe = ee.width * ee.height;
            let Ne = (0, qe.gc)(Re).level;
            for (const ee of Re)
              if (Pe <= ee.maxPictureSize) {
                Ne = ee.level;
                break
              } return `vp09.00.${Ne.toString().padStart(2,"0")}.08`
          }
          let Pe = `vp09.${le.profile.toString().padStart(2,"0")}.${le.level.toString().padStart(2,"0")}.${le.bitDepth.toString().padStart(2,"0")}.${le.chromaSubsampling.toString().padStart(2,"0")}`;
          return Pe += `.${le.colourPrimaries.toString().padStart(2,"0")}.${le.transferCharacteristics.toString().padStart(2,"0")}.${le.matrixCoefficients.toString().padStart(2,"0")}.${le.videoFullRangeFlag.toString().padStart(2,"0")}`, Pe.endsWith(me) && (Pe = Pe.slice(0, -15)), Pe
        }
        if ("av1" === Pe) {
          if (!se) {
            const Pe = ee.width * ee.height;
            let Ne = (0, qe.gc)(Re).level;
            for (const ee of Re)
              if (Pe <= ee.maxPictureSize) {
                Ne = ee.level;
                break
              } return `av01.0.${Ne.toString().padStart(2,"0")}M.08`
          }
          const Pe = se.profile,
            Ne = se.level.toString().padStart(2, "0"),
            Ye = se.tier ? "H" : "M",
            te = se.bitDepth.toString().padStart(2, "0"),
            le = se.monochrome ? "1" : "0",
            Qe = 100 * se.chromaSubsamplingX + 10 * se.chromaSubsamplingY + 1 * (se.chromaSubsamplingX && se.chromaSubsamplingY ? se.chromaSamplePosition : 0);
          let xe, Le, me, ue;
          (0, Me.m)(se) ? (xe = se.colourPrimaries, Le = se.transferCharacteristics, me = se.matrixCoefficients, ue = se.videoFullRangeFlag) : (xe = ye?.primaries ? qe.f[ye.primaries] : 1, Le = ye?.transfer ? qe.x[ye.transfer] : 1, me = ye?.matrix ? qe.r[ye.matrix] : 1, ue = ye?.fullRange ? 1 : 0);
          let He = `av01.${Pe}.${Ne}${Ye}.${te}`;
          return He += `.${le}.${Qe.toString().padStart(3,"0")}`, He += `.${xe.toString().padStart(2,"0")}`, He += `.${Le.toString().padStart(2,"0")}`, He += `.${me.toString().padStart(2,"0")}`, He += `.${ue}`, He.endsWith(he) && (He = He.slice(0, -17)), He
        }
        if ("prores" === Pe) return Qe ?? "apch";
        throw null !== Pe && (0, qe.L)(Pe), new TypeError(`Unhandled codec '${Pe}'.`)
      },
      Ze = (ee, Pe, Ne) => {
        if ("aac" === ee) return Pe >= 2 && Ne <= 24e3 ? "mp4a.40.29" : Ne <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ee) return "mp3";
        if ("opus" === ee) return "opus";
        if ("vorbis" === ee) return "vorbis";
        if ("flac" === ee) return "flac";
        if ("ac3" === ee) return "ac-3";
        if ("eac3" === ee) return "ec-3";
        if ("dts" === ee) return "dtsc";
        if (Ye.includes(ee)) return ee;
        throw new TypeError(`Unhandled codec '${ee}'.`)
      },
      je = 48e3,
      Ke = /^pcm-([usf])(\d+)(be)?$/,
      ze = ee => {
        if ((0, qe.P)(Ye.includes(ee)), "ulaw" === ee) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ee) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Pe = Ke.exec(ee);
        let Ne;
        (0, qe.P)(Pe), Ne = "u" === Pe[1] ? "unsigned" : "s" === Pe[1] ? "signed" : "float";
        return {
          dataType: Ne,
          sampleSize: Number(Pe[2]) / 8,
          littleEndian: "be" !== Pe[3],
          silentValue: "pcm-u8" === ee ? 128 : 0
        }
      },
      We = ee => ee.startsWith("avc1") || ee.startsWith("avc3") ? "avc" : ee.startsWith("hev1") || ee.startsWith("hvc1") ? "hevc" : "vp8" === ee ? "vp8" : ee.startsWith("vp09") ? "vp9" : ee.startsWith("av01") ? "av1" : ue.includes(ee) ? "prores" : "mp3" === ee || "mp4a.69" === ee || "mp4a.6B" === ee || "mp4a.6b" === ee || "mp4a.40.34" === ee ? "mp3" : ee.startsWith("mp4a.40.") || "mp4a.67" === ee ? "aac" : "opus" === ee || "Opus" === ee ? "opus" : "vorbis" === ee ? "vorbis" : "flac" === ee ? "flac" : "ac-3" === ee || "ac3" === ee ? "ac3" : "ec-3" === ee || "eac3" === ee ? "eac3" : He.includes(ee) ? "dts" : "ulaw" === ee ? "ulaw" : "alaw" === ee ? "alaw" : Ke.test(ee) ? ee : "webvtt" === ee ? "webvtt" : null,
      ke = ee => "avc" === ee ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ee ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      De = ee => "aac" === ee ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ee ? {
        opus: {
          format: "opus"
        }
      } : {},
      Je = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...ue],
      ve = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      pe = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Ae = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      ne = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Ue = (ee, Pe) => {
        if (!ee) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Video chunk metadata must be an object.");
        if (!ee.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ee.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ee.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Je.some((Pe => ee.decoderConfig.codec.startsWith(Pe)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ee.decoderConfig.codedWidth) || ee.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ee.decoderConfig.codedHeight) || ee.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ee.decoderConfig.displayAspectWidth && (!Number.isInteger(ee.decoderConfig.displayAspectWidth) || ee.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ee.decoderConfig.displayAspectHeight && (!Number.isInteger(ee.decoderConfig.displayAspectHeight) || ee.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ee.decoderConfig.displayAspectWidth !== (void 0 !== ee.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ee.decoderConfig.description && !(0, qe.Bb)(ee.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ee.decoderConfig.colorSpace) {
          const {
            colorSpace: Pe
          } = ee.decoderConfig;
          if ("object" !== typeof Pe) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Ne = Object.keys(qe.f);
          if (null != Pe.primaries && !Ne.includes(Pe.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ne.join(", ")}.`);
          const Me = Object.keys(qe.x);
          if (null != Pe.transfer && !Me.includes(Pe.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Me.join(", ")}.`);
          const ye = Object.keys(qe.r);
          if (null != Pe.matrix && !ye.includes(Pe.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ye.join(", ")}.`);
          if (null != Pe.fullRange && "boolean" !== typeof Pe.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ee.decoderConfig.codec.startsWith("avc1") || ee.decoderConfig.codec.startsWith("avc3")) {
          if (!ve.test(ee.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ee.decoderConfig.codec.startsWith("hev1") || ee.decoderConfig.codec.startsWith("hvc1")) {
          if (!pe.test(ee.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ee.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ee.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ee.decoderConfig.codec.startsWith("vp09")) {
          if (!Ae.test(ee.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ee.decoderConfig.codec.startsWith("av01")) {
          if (!ne.test(ee.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (ue.some((Pe => ee.decoderConfig.codec.startsWith(Pe))) && !ue.some((Pe => ee.decoderConfig.codec === Pe))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ue.join(", ")}.`);
        if (null !== Pe && We(ee.decoderConfig.codec) !== Pe) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ee.decoderConfig.codec}' does not fit to the track codec '${Pe}'.`)
      },
      we = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Ee = (ee, Pe) => {
        if (!ee) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ee.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ee.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ee.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!we.some((Pe => ee.decoderConfig.codec.startsWith(Pe)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ee.decoderConfig.sampleRate) || ee.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ee.decoderConfig.numberOfChannels) || ee.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ee.decoderConfig.description && !(0, qe.Bb)(ee.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ee.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ee.decoderConfig.codec && "mp4a.6B" !== ee.decoderConfig.codec && "mp4a.6b" !== ee.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ee.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ee.decoderConfig.codec.startsWith("mp3") || ee.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ee.decoderConfig.codec && "mp4a.69" !== ee.decoderConfig.codec && "mp4a.6B" !== ee.decoderConfig.codec && "mp4a.6b" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ee.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ee.decoderConfig.description && ee.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ee.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ee.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ee.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Pe = 42;
          if (!ee.decoderConfig.description || ee.decoderConfig.description.byteLength < Pe) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ee.decoderConfig.codec.startsWith("ac-3") || ee.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ee.decoderConfig.codec.startsWith("ec-3") || ee.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ee.decoderConfig.codec.startsWith("dts")) {
          if (!He.includes(ee.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${He.join(", ")}.`)
        } else if ((ee.decoderConfig.codec.startsWith("pcm") || ee.decoderConfig.codec.startsWith("ulaw") || ee.decoderConfig.codec.startsWith("alaw")) && !Ye.includes(ee.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Ye.join(", ")}).`);
        if (null !== Pe && We(ee.decoderConfig.codec) !== Pe) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ee.decoderConfig.codec}' does not fit to the track codec '${Pe}'.`)
      },
      Te = ee => {
        if (!ee) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Subtitle metadata must be an object.");
        if (!ee.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ee.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ee.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42614: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => xe,
      i: () => He,
      j: () => le,
      l: () => Xe,
      o: () => se,
      s: () => Ye
    });
    var Me = Ne(42570),
      qe = Ne(42545),
      ye = Ne(42616);
    new Map, new Map;
    const Ye = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("Encoding config must be an object.");
        if (!Me.q.includes(ee.codec)) throw new TypeError(`Invalid video codec '${ee.codec}'. Must be one of: ${Me.q.join(", ")}.`);
        const Pe = ee.bitrate;
        if (void 0 === ee.quality && void 0 === Pe) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ee.quality && void 0 !== Pe) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ee.quality && !(ee.quality instanceof Re)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Pe && !(Pe instanceof Re) && (!Number.isInteger(Pe) || Pe <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ee.keyFrameInterval && (!Number.isFinite(ee.keyFrameInterval) || ee.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ee.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ee.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ee.transform) {
          if ("object" !== typeof ee.transform || !ee.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ee.transform.width && (!Number.isInteger(ee.transform.width) || ee.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.height && (!Number.isInteger(ee.transform.height) || ee.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.fit && !["fill", "contain", "cover"].includes(ee.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ee.transform.width && void 0 !== ee.transform.height && void 0 === ee.transform.fit && !["fill", "contain", "cover"].includes(ee.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ee.transform.fit && ["fill", "contain", "cover"].includes(ee.sizeChangeBehavior) && ee.transform.fit !== ee.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ee.transform.rotate && ![0, 90, 180, 270].includes(ee.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ee.transform.flip && "boolean" !== typeof ee.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ee.transform.crop && (0, ye.l)(ee.transform.crop, "config.transform."), void 0 !== ee.transform.process && "function" !== typeof ee.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ee.transform.frameRate && (!Number.isFinite(ee.transform.frameRate) || ee.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ee.transform.force && "boolean" !== typeof ee.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ee.onEncodedPacket && "function" !== typeof ee.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ee.onEncoderConfig && "function" !== typeof ee.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ee.onEncodedSample && "function" !== typeof ee.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        te(ee.codec, ee)
      },
      te = (ee, Pe) => {
        if (!Pe || "object" !== typeof Pe) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Pe.alpha && !["discard", "keep"].includes(Pe.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Ne = Pe.bitrateMode;
        if (void 0 !== Ne && !["constant", "variable"].includes(Ne)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Pe.latencyMode && !["quality", "realtime"].includes(Pe.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Pe.fullCodecString && "string" !== typeof Pe.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Pe.fullCodecString && (0, Me.S)(Pe.fullCodecString) !== ee) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ee}).`);
        if (void 0 !== Pe.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Pe.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Pe.scalabilityMode && "string" !== typeof Pe.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Pe.contentHint && "string" !== typeof Pe.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      le = ee => {
        const Pe = ee.bitrateMode,
          Ne = ee.quality._toVideoRateControl(ee.codec, ee.width, ee.height, Pe),
          ye = (Pe, Ne, qe) => ({
            codec: ee.fullCodecString ?? (0, Me.x)(ee.codec, ee.width, ee.height, qe, "keep" === ee.alpha),
            width: ee.width,
            height: ee.height,
            displayWidth: ee.squarePixelWidth,
            displayHeight: ee.squarePixelHeight,
            bitrate: Pe,
            bitrateMode: Ne,
            alpha: ee.alpha ?? "discard",
            framerate: ee.framerate,
            latencyMode: ee.latencyMode,
            hardwareAcceleration: ee.hardwareAcceleration,
            scalabilityMode: ee.scalabilityMode,
            contentHint: ee.contentHint,
            ...(0, Me.O)(ee.codec)
          }),
          Ye = [];
        return null !== Ne.quantizer && Ye.push({
          config: ye(void 0, "quantizer", Ne.bitrate),
          quantizer: Ne.quantizer
        }), "quantizer" !== Ne.bitrateMode && Ye.push({
          config: ye(Ne.bitrate, Ne.bitrateMode, Ne.bitrate),
          quantizer: null
        }), (0, qe.P)(Ye.length > 0), Ye
      },
      se = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("Encoding config must be an object.");
        if (!Me.e.includes(ee.codec)) throw new TypeError(`Invalid audio codec '${ee.codec}'. Must be one of: ${Me.e.join(", ")}.`);
        const Pe = ee.bitrate;
        if (void 0 === ee.quality && void 0 === Pe && !Me.m.includes(ee.codec) && "flac" !== ee.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ee.quality && void 0 !== Pe) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ee.quality && !(ee.quality instanceof Re)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Pe && !(Pe instanceof Re) && (!Number.isInteger(Pe) || Pe <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ee.transform) {
          if ("object" !== typeof ee.transform || !ee.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ee.transform.numberOfChannels && (!Number.isInteger(ee.transform.numberOfChannels) || ee.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.sampleRate && (!Number.isInteger(ee.transform.sampleRate) || ee.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ee.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ee.transform.process && "function" !== typeof ee.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ee.onEncodedPacket && "function" !== typeof ee.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ee.onEncoderConfig && "function" !== typeof ee.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ee.onEncodedSample && "function" !== typeof ee.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Qe(ee.codec, ee)
      },
      Qe = (ee, Pe) => {
        if (!Pe || "object" !== typeof Pe) throw new TypeError("Encoding options must be an object.");
        const Ne = Pe.bitrateMode;
        if (void 0 !== Ne && !["constant", "variable"].includes(Ne)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Pe.fullCodecString && "string" !== typeof Pe.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Pe.fullCodecString && (0, Me.S)(Pe.fullCodecString) !== ee) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ee}).`)
      },
      xe = ee => {
        const Pe = ee.bitrateMode;
        return {
          codec: ee.fullCodecString ?? (0, Me.u)(ee.codec, ee.numberOfChannels, ee.sampleRate),
          numberOfChannels: ee.numberOfChannels,
          sampleRate: ee.sampleRate,
          bitrate: ee.quality?._toAudioBitrate(ee.codec),
          bitrateMode: ee.quality?._bitrateMode ?? Pe,
          ...(0, Me.K)(ee.codec)
        }
      };
    class Re {
      constructor(ee) {
        if ("number" !== typeof ee && "string" !== typeof ee || (ee = {
            quality: ee
          }), !ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.bitrateMode && !["constant", "variable"].includes(ee.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ee) {
          if ("string" === typeof ee.quality ? !(ee.quality in Le) : "number" !== typeof ee.quality || Number.isNaN(ee.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ee.preferBitrate && "boolean" !== typeof ee.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ee || "quantizer" in ee) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ee.quality ? Le[ee.quality] : ee.quality, this._preferBitrate = ee.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ee.bitrate && (!Number.isInteger(ee.bitrate) || ee.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ee.quantizer && (!Number.isInteger(ee.quantizer) || ee.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ee.bitrate && void 0 === ee.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ee) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ee.bitrate, this._quantizer = ee.quantizer
        }
        this._bitrateMode = ee.bitrateMode
      }
      _toVideoRateControl(ee, Pe, Ne, Me) {
        const ye = me[ee];
        let Ye, te = null,
          le = this._bitrateMode ?? Me ?? "variable";
        if (void 0 !== this._quantizer) {
          if (ye)
            if (this._quantizer < ye.min || this._quantizer > ye.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ee}'; must be between ${ye.min} and ${ye.max}.`)
            } else te = this._quantizer, void 0 === this._bitrate && (le = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ee}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && ye && !this._preferBitrate && ((0, qe.P)(void 0 !== this._quality), te = (0, qe.$)(Math.round((0, qe.kc)(ye.worst, ye.best, this._quality)), ye.min, ye.max));
        if (void 0 !== this._bitrate) Ye = this._bitrate;
        else {
          let Me = this._quality;
          void 0 === Me && ((0, qe.P)(null !== te && ye), Me = (0, qe.$)((te - ye.worst) / (ye.best - ye.worst), 0, 1)), Ye = ue(ee, Pe, Ne, he(Me))
        }
        return {
          quantizer: te,
          bitrate: Ye,
          bitrateMode: le
        }
      }
      _toVideoBitrate(ee, Pe, Ne) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, qe.P)(void 0 !== this._quality), ue(ee, Pe, Ne, he(this._quality)))
      }
      _toAudioBitrate(ee) {
        if (Me.m.includes(ee) || "flac" === ee) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Pe = he(this._quality),
          Ne = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ee];
        if (!Ne) throw new Error(`Unhandled codec: ${ee}`);
        let qe = Ne * Pe;
        if ("aac" === ee) {
          qe = [96e3, 128e3, 16e4, 192e3].reduce(((ee, Pe) => Math.abs(Pe - qe) < Math.abs(ee - qe) ? Pe : ee))
        } else if ("opus" === ee || "vorbis" === ee) qe = Math.max(6e3, qe);
        else if ("mp3" === ee) {
          qe = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ee, Pe) => Math.abs(Pe - qe) < Math.abs(ee - qe) ? Pe : ee))
        }
        return 1e3 * Math.round(qe / 1e3)
      }
    }
    const Le = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      me = {
        avc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        hevc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        vp9: {
          min: 0,
          max: 63,
          worst: 52,
          best: 20
        },
        av1: {
          min: 0,
          max: 255,
          worst: 208,
          best: 80
        }
      },
      he = ee => .3 * Math.exp(2.5538 * ee),
      ue = (ee, Pe, Ne, Me) => {
        const qe = Pe * Ne,
          ye = 3e6,
          Ye = ye * Math.pow(qe / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ee] * Me;
        return 1e3 * Math.ceil(Ye / 1e3)
      },
      He = (ee, Pe) => "avc" === ee ? {
        avc: {
          quantizer: Pe
        }
      } : "hevc" === ee ? {
        hevc: {
          quantizer: Pe
        }
      } : "vp9" === ee ? {
        vp9: {
          quantizer: Pe
        }
      } : "av1" === ee ? {
        av1: {
          quantizer: Pe
        }
      } : void(0, qe.P)(!1),
      Xe = (ee, Pe) => void 0 !== ee ? ee : void 0 !== Pe ? Pe instanceof Re ? Pe : new Re({
        bitrate: Pe
      }) : void 0
  },
  42581: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye
    });
    var Me, qe = Ne(42545);
    ! function(ee) {
      ee[ee.Silent = 0] = "Silent", ee[ee.Errors = 1] = "Errors", ee[ee.Warnings = 2] = "Warnings", ee[ee.Info = 3] = "Info"
    }(Me || (Me = {}));
    class ye {
      constructor() {}
      static get level() {
        return ye._level
      }
      static set level(ee) {
        if (ee !== Me.Silent && ee !== Me.Errors && ee !== Me.Warnings && ee !== Me.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        ye._level = ee
      }
      static get _emitter() {
        return ye._emitterInstance ??= new qe.k
      }
      static on(ee, Pe, Ne) {
        return ye._emitter.on(ee, Pe, Ne)
      }
      static _error() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        ye._emitter._emit("error", Pe), ye._level >= Me.Errors && console.error(...Pe)
      }
      static _warn() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        ye._emitter._emit("warn", Pe), ye._level >= Me.Warnings && console.warn(...Pe)
      }
      static _info() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        ye._emitter._emit("info", Pe), ye._level >= Me.Info && console.info(...Pe)
      }
    }
    ye._level = Me.Info, ye._emitterInstance = null
  },
  42621: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se,
      h: () => Qe,
      i: () => le,
      l: () => xe,
      n: () => Ye
    });
    Ne(42561);
    var Me = Ne(42570);
    Ne(42545), Ne(42589);
    var qe = Ne(42606);
    Ne(42616), Ne(42614);
    Ne(42576), Ne(42581), "function" === typeof SuppressedError && SuppressedError;
    class ye {
      constructor() {
        this._connectedTrack = null, this._closingPromise = null, this._closed = !1, this._nominalBitrate = null
      }
      _ensureValidAdd() {
        if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
        if ("canceled" === this._connectedTrack.output.state) throw new Error("Output has been canceled.");
        if ("finalizing" === this._connectedTrack.output.state || "finalized" === this._connectedTrack.output.state) throw new Error("Output has been finalized.");
        if ("pending" === this._connectedTrack.output.state) throw new Error("Output has not started.");
        if (this._closed) throw new Error("Source is closed.")
      }
      async _start() {}
      async _flushAndClose(ee) {}
      close() {
        if (this._closingPromise) return;
        const ee = this._connectedTrack;
        if (!ee) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ee.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ee.output.state && "finalized" !== ee.output.state && ee.output._muxer.onTrackClose(ee)
        })()
      }
      async _flushOrWaitForOngoingClose(ee) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ee), this._closed = !0
        })()
      }
    }
    class Ye extends ye {
      constructor(ee) {
        if (super(), !Me.q.includes(ee)) throw new TypeError(`Invalid video codec '${ee}'. Must be one of: ${Me.q.join(", ")}.`);
        this._codec = ee
      }
    }
    const te = (ee, Pe) => {
      if (ee.metadata.hasOnlyKeyPackets && "key" !== Pe.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class le extends Ye {
      constructor(ee) {
        super(ee)
      }
      add(ee, Pe) {
        if (!(ee instanceof qe.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ee.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Pe && (!Pe || "object" !== typeof Pe)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), te(this._connectedTrack, ee), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ee, Pe)
      }
    }
    class se extends ye {
      constructor(ee) {
        if (super(), !Me.e.includes(ee)) throw new TypeError(`Invalid audio codec '${ee}'. Must be one of: ${Me.e.join(", ")}.`);
        this._codec = ee
      }
    }
    class Qe extends se {
      constructor(ee) {
        super(ee)
      }
      add(ee, Pe) {
        if (!(ee instanceof qe.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ee.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Pe && (!Pe || "object" !== typeof Pe)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ee, Pe)
      }
    }
    class xe extends ye {
      constructor(ee) {
        if (super(), !Me.o.includes(ee)) throw new TypeError(`Invalid subtitle codec '${ee}'. Must be one of: ${Me.o.join(", ")}.`);
        this._codec = ee
      }
    }
  },
  42551: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      g: () => le,
      j: () => qe,
      l: () => te,
      p: () => Ye,
      r: () => se
    });
    var Me = Ne(42545);
    class qe {
      constructor(ee, Pe) {
        if (this.data = ee, this.mimeType = Pe, !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Pe) throw new TypeError("mimeType must be a string.")
      }
    }
    class ye {
      constructor(ee, Pe, Ne, Me) {
        if (this.data = ee, this.mimeType = Pe, this.name = Ne, this.description = Me, !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Pe && "string" !== typeof Pe) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Ne && "string" !== typeof Ne) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Me && "string" !== typeof Me) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Ye = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("tags must be an object.");
        if (void 0 !== ee.title && "string" !== typeof ee.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ee.description && "string" !== typeof ee.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ee.artist && "string" !== typeof ee.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ee.album && "string" !== typeof ee.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ee.albumArtist && "string" !== typeof ee.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ee.trackNumber && (!Number.isInteger(ee.trackNumber) || ee.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ee.tracksTotal && (!Number.isInteger(ee.tracksTotal) || ee.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ee.discNumber && (!Number.isInteger(ee.discNumber) || ee.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ee.discsTotal && (!Number.isInteger(ee.discsTotal) || ee.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ee.genre && "string" !== typeof ee.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ee.date && (!(ee.date instanceof Date) || Number.isNaN(ee.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ee.beatsPerMinute && (!Number.isInteger(ee.beatsPerMinute) || ee.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ee.lyrics && "string" !== typeof ee.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ee.images) {
          if (!Array.isArray(ee.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Pe of ee.images) {
            if (!Pe || "object" !== typeof Pe) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Pe.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Pe.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Pe.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ee.comment && "string" !== typeof ee.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ee.raw) {
          if (!ee.raw || "object" !== typeof ee.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Pe of Object.values(ee.raw))
            if (null !== Pe && "string" !== typeof Pe && (!Array.isArray(Pe) || !Pe.every((ee => "string" === typeof ee))) && !(Pe instanceof Uint8Array) && !(Pe instanceof qe) && !(Pe instanceof ye) && !(0, Me.Tb)(Pe)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      te = ee => void 0 === ee.title && void 0 === ee.description && void 0 === ee.artist && void 0 === ee.album && void 0 === ee.albumArtist && void 0 === ee.trackNumber && void 0 === ee.tracksTotal && void 0 === ee.discNumber && void 0 === ee.discsTotal && void 0 === ee.genre && void 0 === ee.beatsPerMinute && void 0 === ee.date && void 0 === ee.lyrics && (!ee.images || 0 === ee.images.length) && void 0 === ee.comment && (void 0 === ee.raw || 0 === Object.keys(ee.raw).length),
      le = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      se = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("disposition must be an object.");
        if (void 0 !== ee.default && "boolean" !== typeof ee.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ee.primary && "boolean" !== typeof ee.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ee.forced && "boolean" !== typeof ee.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ee.original && "boolean" !== typeof ee.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ee.commentary && "boolean" !== typeof ee.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ee.hearingImpaired && "boolean" !== typeof ee.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ee.visuallyImpaired && "boolean" !== typeof ee.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42545: (ee, Pe, Ne) => {
    function Me(ee) {
      if (!ee) throw new Error("Assertion failed.")
    }
    Ne.d(Pe, {
      $: () => fe,
      A: () => Oe,
      Bb: () => Ae,
      Bd: () => kP,
      Cc: () => Te,
      Dd: () => TP,
      E: () => zP,
      Eb: () => RP,
      Ed: () => Fe,
      Gc: () => de,
      Hc: () => Ve,
      I: () => KP,
      Ib: () => mP,
      Jb: () => QP,
      Kb: () => MP,
      L: () => ge,
      Lc: () => we,
      Mb: () => ke,
      Nc: () => xe,
      Ob: () => Xe,
      P: () => Me,
      Q: () => Ee,
      Qc: () => ae,
      Rc: () => ce,
      Sb: () => ZP,
      T: () => VP,
      Tb: () => GP,
      Tc: () => Le,
      U: () => Ue,
      Wb: () => uP,
      Wc: () => wP,
      Xc: () => Be,
      Y: () => le,
      Zc: () => Ce,
      _b: () => He,
      ab: () => EP,
      ac: () => lP,
      bd: () => re,
      c: () => ne,
      cb: () => HP,
      cc: () => jP,
      cd: () => WP,
      f: () => De,
      fb: () => pe,
      fc: () => XP,
      fd: () => ze,
      gc: () => ue,
      i: () => YP,
      ib: () => he,
      jd: () => We,
      k: () => gP,
      kc: () => Ie,
      lb: () => yP,
      n: () => te,
      nc: () => LP,
      nd: () => oP,
      ob: () => se,
      r: () => ve,
      rb: () => oe,
      rc: () => ie,
      rd: () => Ze,
      sb: () => be,
      tb: () => Ge,
      u: () => ye,
      ub: () => eP,
      ud: () => Se,
      v: () => qP,
      vc: () => me,
      wc: () => Ye,
      x: () => Je,
      xc: () => SP,
      yb: () => dP,
      yc: () => PP,
      yd: () => FP,
      z: () => Ke
    });
    const qe = Math.PI / 180,
      ye = 180 / Math.PI,
      Ye = ee => {
        const Pe = (ee % 360 + 360) % 360;
        if (0 === Pe || 90 === Pe || 180 === Pe || 270 === Pe) return Pe;
        throw new Error(`Invalid rotation ${ee}.`)
      },
      te = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      le = (ee, Pe, Ne) => {
        const [Me, qe, , ye, Ye] = ee, te = Math.abs(Me) * Pe + Math.abs(ye) * Ne, le = Math.abs(qe) * Pe + Math.abs(Ye) * Ne;
        return me(me(Re(-Pe / 2, -Ne / 2), ee), Re(te / 2, le / 2))
      },
      se = ee => {
        const [Pe, Ne] = ee, Me = Math.atan2(Ne, Qe(ee) ? -Pe : Pe);
        return Ye(ce(Me * ye, 90))
      },
      Qe = ee => {
        const [Pe, Ne, , Me, qe] = ee;
        return Pe * qe - Ne * Me < 0
      },
      xe = ee => {
        const Pe = ee * qe,
          Ne = Math.round(Math.cos(Pe)),
          Me = Math.round(Math.sin(Pe));
        return [Ne, Me, 0, -Me, Ne, 0, 0, 0, 1]
      },
      Re = (ee, Pe) => [1, 0, 0, 0, 1, 0, ee, Pe, 1],
      Le = (ee, Pe) => [ee, 0, 0, 0, Pe, 0, 0, 0, 1],
      me = (ee, Pe) => {
        const Ne = new Array(9);
        for (let Me = 0; Me < 3; Me++)
          for (let qe = 0; qe < 3; qe++) Ne[3 * Me + qe] = ee[3 * Me] * Pe[qe] + ee[3 * Me + 1] * Pe[3 + qe] + ee[3 * Me + 2] * Pe[6 + qe];
        return Ne
      },
      he = (ee, Pe, Ne, Me) => ({
        rotation: Ye(ee + (Pe ? -Ne : Ne)),
        flip: Pe !== Me
      }),
      ue = ee => ee && ee[ee.length - 1],
      He = ee => ee >= 0 && ee < 2 ** 32,
      Xe = ee => ee >= -(2 ** 31) && ee < 2 ** 31,
      de = ee => {
        let Pe = 0;
        for (; 0 === ee.readBits(1) && Pe < 32;) Pe++;
        if (Pe >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Pe) - 1 + ee.readBits(Pe)
      },
      Ve = ee => {
        const Pe = de(ee);
        return 0 === (1 & Pe) ? -(Pe >> 1) : Pe + 1 >> 1
      },
      Fe = (ee, Pe, Ne, Me) => {
        for (let qe = Pe; qe < Ne; qe++) {
          const Pe = Math.floor(qe / 8);
          let ye = ee[Pe];
          const Ye = 7 - (7 & qe);
          ye &= ~(1 << Ye), ye |= (Me & 1 << Ne - qe - 1) >> Ne - qe - 1 << Ye, ee[Pe] = ye
        }
      },
      Se = ee => ee.constructor === Uint8Array ? ee : ArrayBuffer.isView(ee) ? new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength) : new Uint8Array(ee),
      Ze = ee => ee.constructor === DataView ? ee : ArrayBuffer.isView(ee) ? new DataView(ee.buffer, ee.byteOffset, ee.byteLength) : new DataView(ee),
      je = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Pe = new Uint8Array(3 * ee.length);
          let Ne = 0;
          for (let Me = 0; Me < ee.length; Me++) {
            let qe = ee.charCodeAt(Me);
            if (qe < 128) Pe[Ne++] = qe;
            else if (qe < 2048) Pe[Ne++] = 192 | qe >> 6, Pe[Ne++] = 128 | 63 & qe;
            else if (qe < 55296 || qe > 57343) Pe[Ne++] = 224 | qe >> 12, Pe[Ne++] = 128 | qe >> 6 & 63, Pe[Ne++] = 128 | 63 & qe;
            else {
              const ye = Me + 1 < ee.length ? ee.charCodeAt(Me + 1) : 0;
              qe < 56320 && ye >= 56320 && ye <= 57343 ? (qe = 65536 + (qe - 55296 << 10) + (ye - 56320), Me++, Pe[Ne++] = 240 | qe >> 18, Pe[Ne++] = 128 | qe >> 12 & 63, Pe[Ne++] = 128 | qe >> 6 & 63, Pe[Ne++] = 128 | 63 & qe) : (Pe[Ne++] = 239, Pe[Ne++] = 191, Pe[Ne++] = 189)
            }
          }
          return Pe.slice(0, Ne)
        }
      },
      Ke = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Pe = ee.trim().toLowerCase();
          if ("utf-8" === Pe || "utf8" === Pe || "unicode-1-1-utf-8" === Pe) this.encoding = "utf-8";
          else if ("utf-16le" === Pe || "utf-16" === Pe) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Pe) throw new RangeError(`The encoding label provided ('${ee}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ee) {
          const Pe = ee ? Se(ee) : new Uint8Array(0),
            Ne = [];
          if ("utf-8" === this.encoding) {
            let ee = Pe.length >= 3 && 239 === Pe[0] && 187 === Pe[1] && 191 === Pe[2] ? 3 : 0;
            for (; ee < Pe.length;) {
              const Me = Pe[ee];
              if (Me < 128) {
                Ne.push(Me), ee++;
                continue
              }
              let qe, ye;
              if (Me >= 194 && Me < 224) qe = 1, ye = 31 & Me;
              else if (Me >= 224 && Me < 240) qe = 2, ye = 15 & Me;
              else {
                if (!(Me >= 240 && Me < 245)) {
                  Ne.push(65533), ee++;
                  continue
                }
                qe = 3, ye = 7 & Me
              }
              let Ye = 224 === Me ? 160 : 240 === Me ? 144 : 128,
                te = 237 === Me ? 159 : 244 === Me ? 143 : 191,
                le = 1;
              for (; le <= qe; le++) {
                const Ne = ee + le < Pe.length ? Pe[ee + le] : 0;
                if (Ne < Ye || Ne > te) break;
                ye = ye << 6 | 63 & Ne, Ye = 128, te = 191
              }
              ee += le, le <= qe ? Ne.push(65533) : ye >= 65536 ? (ye -= 65536, Ne.push(55296 | ye >> 10, 56320 | 1023 & ye)) : Ne.push(ye)
            }
          } else {
            const ee = "utf-16le" === this.encoding,
              Me = ee ? 255 : 254,
              qe = ee ? 254 : 255;
            let ye = Pe.length >= 2 && Pe[0] === Me && Pe[1] === qe ? 2 : 0;
            for (; ye + 1 < Pe.length;) {
              const Me = ee ? Pe[ye] | Pe[ye + 1] << 8 : Pe[ye] << 8 | Pe[ye + 1];
              if (ye += 2, Me >= 55296 && Me <= 56319) {
                const qe = ye + 1 < Pe.length ? ee ? Pe[ye] | Pe[ye + 1] << 8 : Pe[ye] << 8 | Pe[ye + 1] : -1;
                qe >= 56320 && qe <= 57343 ? (Ne.push(Me, qe), ye += 2) : Ne.push(65533)
              } else Me >= 56320 && Me <= 57343 ? Ne.push(65533) : Ne.push(Me)
            }
            ye < Pe.length && Ne.push(65533)
          }
          let Me = "";
          for (let qe = 0; qe < Ne.length; qe += 8192) Me += String.fromCharCode(...Ne.slice(qe, qe + 8192));
          return Me
        }
      },
      ze = new Ke,
      We = new je,
      ke = ee => {
        for (let Pe = 0; Pe < ee.length; Pe++) {
          if (ee.charCodeAt(Pe) > 255) return !1
        }
        return !0
      },
      De = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Je = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      ve = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      pe = ee => !ee || null == ee.primaries && null == ee.transfer && null == ee.matrix && null == ee.fullRange,
      Ae = ee => ee instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ee instanceof SharedArrayBuffer || ArrayBuffer.isView(ee);
    class ne {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ee;
        const Pe = new Promise((Pe => {
            let Ne = !1;
            ee = () => {
              Ne || (Pe(), this.pending--, Ne = !0)
            }
          })),
          Ne = this.currentPromise;
        return this.currentPromise = Pe, this.pending++, await Ne, ee
      }
    }
    const Ue = ee => [...ee].map((ee => ee.toString(16).padStart(2, "0"))).join(""),
      we = ee => (ee = (ee = (ee = (ee = (ee = ee >> 1 & 1431655765 | (1431655765 & ee) << 1) >> 2 & 858993459 | (858993459 & ee) << 2) >> 4 & 252645135 | (252645135 & ee) << 4) >> 8 & 16711935 | (16711935 & ee) << 8) >> 16 & 65535 | (65535 & ee) << 16) >>> 0,
      Ee = (ee, Pe, Ne) => {
        let Me = 0,
          qe = ee.length - 1,
          ye = -1;
        for (; Me <= qe;) {
          const Ye = Me + (qe - Me + 1) / 2 | 0;
          Ne(ee[Ye]) <= Pe ? (ye = Ye, Me = Ye + 1) : qe = Ye - 1
        }
        return ye
      },
      Te = () => {
        let ee, Pe;
        return {
          promise: new Promise(((Ne, Me) => {
            ee = Ne, Pe = Me
          })),
          resolve: ee,
          reject: Pe
        }
      },
      oe = (ee, Pe) => {
        for (let Ne = ee.length - 1; Ne >= 0; Ne--)
          if (Pe(ee[Ne])) return Ne;
        return -1
      },
      ge = ee => {
        throw new Error(`Unexpected value: ${ee}`)
      },
      Ge = (ee, Pe, Ne) => {
        const Me = ee.getUint8(Pe),
          qe = ee.getUint8(Pe + 1),
          ye = ee.getUint8(Pe + 2);
        return Ne ? Me | qe << 8 | ye << 16 : Me << 16 | qe << 8 | ye
      },
      re = (ee, Pe, Ne, Me) => {
        Ne >>>= 0, Ne &= 16777215, Me ? (ee.setUint8(Pe, 255 & Ne), ee.setUint8(Pe + 1, Ne >>> 8 & 255), ee.setUint8(Pe + 2, Ne >>> 16 & 255)) : (ee.setUint8(Pe, Ne >>> 16 & 255), ee.setUint8(Pe + 1, Ne >>> 8 & 255), ee.setUint8(Pe + 2, 255 & Ne))
      },
      Be = (ee, Pe, Ne, Me) => {
        (Ne = fe(Ne, -8388608, 8388607)) < 0 && (Ne = Ne + 16777216 & 16777215), re(ee, Pe, Ne, Me)
      },
      Ce = (ee, Pe, Ne, Me) => {
        Me ? (ee.setUint32(Pe + 0, Ne, !0), ee.setInt32(Pe + 4, Math.floor(Ne / 2 ** 32), !0)) : (ee.setInt32(Pe + 0, Math.floor(Ne / 2 ** 32), !0), ee.setUint32(Pe + 4, Ne, !0))
      },
      fe = (ee, Pe, Ne) => Math.max(Pe, Math.min(Ne, ee)),
      Ie = (ee, Pe, Ne) => ee + (Pe - ee) * Ne,
      ie = (ee, Pe) => ee - Math.floor(ee / Pe) * Pe,
      Oe = "und",
      ce = (ee, Pe) => Math.round(ee / Pe) * Pe,
      ae = (ee, Pe) => Math.round(ee * Pe) / Pe,
      be = (ee, Pe) => Math.floor(ee * Pe) / Pe,
      eP = ee => {
        let Pe = 0;
        for (; ee;) Pe++, ee >>= 1;
        return Pe
      },
      PP = ee => {
        let Pe = 0;
        for (; 0 !== ee;) ee &= ee - 1, Pe++;
        return Pe
      },
      NP = /^[a-z]{3}$/,
      MP = ee => NP.test(ee),
      qP = 1e6 * (1 + Number.EPSILON),
      yP = (ee, Pe) => {
        const Ne = ee < 0 ? -1 : 1;
        let Me = 0,
          qe = 1,
          ye = 1,
          Ye = 0,
          te = ee = Math.abs(ee);
        for (;;) {
          const ee = Math.floor(te),
            le = ee * ye + Me,
            se = ee * Ye + qe;
          if (se > Pe) return {
            num: Ne * ye,
            den: Ye
          };
          if (Me = ye, qe = Ye, ye = le, Ye = se, te = 1 / (te - ee), !isFinite(te)) break
        }
        return {
          num: Ne * ye,
          den: Ye
        }
      };
    class YP {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ee) {
        return this.currentPromise = this.currentPromise.then(ee)
      }
    }
    let tP = null;
    const lP = () => null !== tP ? tP : tP = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let sP = null;
    const QP = () => null !== sP ? sP : sP = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let xP = null;
    const RP = () => null !== xP ? xP : xP = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const LP = ee => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ee} is not available in this environment.` : `${ee} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      mP = ee => ee instanceof DOMException && "QuotaExceededError" === ee.name && /reclaimed/i.test(ee.message),
      hP = (async () => {})().constructor,
      uP = ee => ee instanceof hP || ee instanceof Promise || "function" === typeof ee?.then,
      HP = (ee, Pe) => -1 !== ee ? ee : Pe,
      XP = function*(ee) {
        for (const Pe in ee) {
          const Ne = ee[Pe];
          void 0 !== Ne && (yield {
            key: Pe,
            value: Ne
          })
        }
      },
      dP = ee => {
        switch (ee.toLowerCase()) {
          case "image/jpeg":
          case "image/jpg":
            return ".jpg";
          case "image/png":
            return ".png";
          case "image/gif":
            return ".gif";
          case "image/webp":
            return ".webp";
          case "image/bmp":
            return ".bmp";
          case "image/svg+xml":
            return ".svg";
          case "image/tiff":
            return ".tiff";
          case "image/avif":
            return ".avif";
          case "image/x-icon":
          case "image/vnd.microsoft.icon":
            return ".ico";
          default:
            return null
        }
      },
      VP = ee => {
        let Pe = "";
        for (let Ne = 0; Ne < ee.length; Ne++) Pe += String.fromCharCode(ee[Ne]);
        return btoa(Pe)
      },
      FP = (ee, Pe) => {
        if (ee.length !== Pe.length) return !1;
        for (let Ne = 0; Ne < ee.length; Ne++)
          if (ee[Ne] !== Pe[Ne]) return !1;
        return !0
      },
      SP = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      ZP = ee => "number" === typeof ee && !Number.isNaN(ee),
      jP = (ee, Pe) => {
        if (Pe.includes("://")) return Pe;
        if (ee.includes("://")) {
          const Pe = ee.indexOf("?"); - 1 !== Pe && (ee = ee.slice(0, Pe))
        }
        let Ne;
        if (Pe.startsWith("/")) {
          const Me = ee.indexOf("://");
          if (-1 === Me) Ne = Pe;
          else {
            const qe = ee.indexOf("/", Me + 3);
            Ne = -1 === qe ? ee + Pe : ee.slice(0, qe) + Pe
          }
        } else {
          const Me = ee.lastIndexOf("/");
          Ne = -1 === Me ? Pe : ee.slice(0, Me + 1) + Pe
        }
        let Me = "";
        const qe = Ne.indexOf("://");
        if (-1 !== qe) {
          const ee = Ne.indexOf("/", qe + 3); - 1 !== ee && (Me = Ne.slice(0, ee), Ne = Ne.slice(ee))
        }
        const ye = Ne.split("/"),
          Ye = [];
        for (const te of ye) ".." === te ? Ye.pop() : "." !== te && Ye.push(te);
        return Me + Ye.join("/")
      },
      KP = (ee, Pe) => {
        let Ne = -1,
          Me = 1 / 0;
        for (let qe = 0; qe < ee.length; qe++) {
          const ye = Pe(ee[qe]);
          ye < Me && (Me = ye, Ne = qe)
        }
        return Ne
      },
      zP = (ee, Pe) => {
        let Ne = -1,
          Me = -1 / 0;
        for (let qe = 0; qe < ee.length; qe++) {
          const ye = Pe(ee[qe]);
          ye > Me && (Me = ye, Ne = qe)
        }
        return Ne
      },
      WP = ee => {
        Me(Number.isInteger(ee.num)), Me(Number.isInteger(ee.den)), Me(0 !== ee.den);
        let Pe = Math.abs(ee.num),
          Ne = Math.abs(ee.den);
        for (; 0 !== Ne;) {
          const ee = Pe % Ne;
          Pe = Ne, Ne = ee
        }
        const qe = Pe || 1;
        return {
          num: ee.num / qe,
          den: ee.den / qe
        }
      },
      kP = (ee, Pe) => {
        if ("object" !== typeof ee || !ee) throw new TypeError(`${Pe} must be an object.`);
        if (!Number.isInteger(ee.left) || ee.left < 0) throw new TypeError(`${Pe}.left must be a non-negative integer.`);
        if (!Number.isInteger(ee.top) || ee.top < 0) throw new TypeError(`${Pe}.top must be a non-negative integer.`);
        if (!Number.isInteger(ee.width) || ee.width < 0) throw new TypeError(`${Pe}.width must be a non-negative integer.`);
        if (!Number.isInteger(ee.height) || ee.height < 0) throw new TypeError(`${Pe}.height must be a non-negative integer.`)
      };
    let DP, JP = 1;
    const vP = new Map,
      pP = new Map,
      AP = () => "undefined" === typeof window,
      nP = () => {
        const ee = new Map,
          Pe = new Map;
        self.onmessage = Ne => {
          const Me = Ne.data;
          switch (Me.type) {
            case "set-timeout": {
              const Pe = setTimeout((() => {
                ee.delete(Me.timerId), self.postMessage({
                  type: "fire",
                  timerId: Me.timerId
                })
              }), Me.delay);
              ee.set(Me.timerId, Pe)
            }
            break;
            case "set-interval": {
              const ee = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Me.timerId
                })
              }), Me.delay);
              Pe.set(Me.timerId, ee)
            }
            break;
            case "clear-timeout": {
              const Pe = ee.get(Me.timerId);
              void 0 !== Pe && (clearTimeout(Pe), ee.delete(Me.timerId))
            }
            break;
            case "clear-interval": {
              const ee = Pe.get(Me.timerId);
              void 0 !== ee && (clearInterval(ee), Pe.delete(Me.timerId))
            }
          }
        }
      },
      UP = () => {
        if (DP) return DP;
        const ee = `(${nP.toString()})();`,
          Pe = URL.createObjectURL(new Blob([ee], {
            type: "text/javascript"
          }));
        return DP = new Worker(Pe), URL.revokeObjectURL(Pe), DP.onmessage = ee => {
          const Pe = ee.data,
            Ne = vP.get(Pe.timerId);
          if (Ne) return vP.delete(Pe.timerId), void Ne();
          const Me = pP.get(Pe.timerId);
          Me && Me()
        }, DP
      },
      wP = (ee, Pe) => {
        if (AP()) return {
          id: setInterval(ee, Pe)
        };
        const Ne = JP++;
        return pP.set(Ne, (() => {
          ee()
        })), UP().postMessage({
          type: "set-interval",
          timerId: Ne,
          delay: Pe
        }), {
          id: Ne
        }
      },
      EP = ee => {
        AP() ? clearInterval(ee.id) : (Me("number" === typeof ee.id), pP.delete(ee.id), UP().postMessage({
          type: "clear-interval",
          timerId: ee.id
        }))
      },
      TP = ee => new Promise((Pe => setTimeout(Pe, ee))),
      oP = ee => Array.isArray(ee) ? ee : [ee];
    class gP {
      constructor() {
        this._listeners = new Map
      }
      on(ee, Pe, Ne) {
        this._listeners.has(ee) || this._listeners.set(ee, new Set);
        const Me = {
          Ex: Pe,
          once: Ne?.once ?? !1
        };
        return this._listeners.get(ee).add(Me), () => {
          this._listeners.get(ee)?.delete(Me)
        }
      }
      _emit() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        const [Me, qe] = Pe, ye = this._listeners.get(Me);
        if (ye)
          for (const te of ye) {
            try {
              te.Ex(qe)
            } catch (Ye) {
              console.error(Ye)
            }
            te.once && ye.delete(te)
          }
      }
    }
    const GP = ee => null !== ee && "object" === typeof ee && Object.getPrototypeOf(ee) === Object.prototype && Object.values(ee).every((ee => "string" === typeof ee))
  },
  42554: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => UN,
      g: () => wN,
      i: () => nN,
      m: () => pN,
      n: () => TN
    });
    var Me = Ne(42561),
      qe = Ne(42570);
    var ye;
    ! function(ee) {
      ee[ee.FrameCount = 1] = "FrameCount", ee[ee.FileSize = 2] = "FileSize", ee[ee.Toc = 4] = "Toc"
    }(ye || (ye = {}));
    var Ye = Ne(42581),
      te = Ne(42545);
    class le {
      constructor(ee, Pe, Ne, Me, qe) {
        this.bytes = ee, this.view = Pe, this.offset = Ne, this.start = Me, this.end = qe, this.bufferPos = Me - Ne
      }
      static tempFromBytes(ee) {
        return new le(ee, (0, te.rd)(ee), 0, 0, ee.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ee) {
        this.bufferPos = ee - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ee) {
        this.bufferPos += ee
      }
      slice(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ee;
        if (ee < this.start || ee + Pe > this.end) throw new RangeError("Slicing outside of original slice.");
        return new le(this.bytes, this.view, this.offset, ee, ee + Pe)
      }
    }
    const se = (ee, Pe) => {
        if (ee.filePos < ee.start || ee.filePos + Pe > ee.end) throw new RangeError(`Tried reading [${ee.filePos}, ${ee.filePos+Pe}), but slice is [${ee.start}, ${ee.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Qe = (ee, Pe) => {
        se(ee, Pe);
        const Ne = ee.bytes.subarray(ee.bufferPos, ee.bufferPos + Pe);
        return ee.bufferPos += Pe, Ne
      };
    var xe, Re;
    ! function(ee) {
      ee[ee.Unsynchronisation = 128] = "Unsynchronisation", ee[ee.ExtendedHeader = 64] = "ExtendedHeader", ee[ee.ExperimentalIndicator = 32] = "ExperimentalIndicator", ee[ee.Footer = 16] = "Footer"
    }(xe || (xe = {})),
    function(ee) {
      ee[ee.ISO_8859_1 = 0] = "ISO_8859_1", ee[ee.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ee[ee.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ee[ee.UTF_8 = 3] = "UTF_8"
    }(Re || (Re = {}));
    var Le = Ne(42551);
    class me {
      constructor(ee) {
        this.mutex = new te.c, this.trackTimestampInfo = new WeakMap, this.output = ee
      }
      onTrackClose(ee) {}
      validateTimestamp(ee, Pe, Ne) {
        let Me = this.trackTimestampInfo.get(ee);
        if (Me) {
          if (Ne && (Me.maxTimestampBeforeLastKeyPacket = Me.maxTimestamp), null !== Me.maxTimestampBeforeLastKeyPacket && Pe < Me.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Pe}s, but largest timestamp is ${Me.maxTimestampBeforeLastKeyPacket}s.`);
          Me.maxTimestamp = Math.max(Me.maxTimestamp, Pe)
        } else {
          if (!Ne) throw new Error("First packet must be a key packet.");
          Me = {
            maxTimestamp: Pe,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ee, Me)
        }
      }
    }
    var he = Ne(42576),
      ue = Ne(42566);
    var He = Ne(42589),
      Xe = Ne(42584);
    class de {
      constructor(ee) {
        this.writer = ee, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ee) {
        this.helperView.setUint32(0, ee, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ee) {
        this.helperView.setUint32(0, Math.floor(ee / 2 ** 32), !1), this.helperView.setUint32(4, ee, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ee) {
        for (let Pe = 0; Pe < ee.length; Pe++) this.helperView.setUint8(Pe % 8, ee.charCodeAt(Pe)), Pe % 8 === 7 && this.writer.write(this.helper);
        ee.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ee.length % 8))
      }
      writeBox(ee) {
        if (this.offsets.set(ee, this.writer.getPos()), ee.contents && !ee.children) this.writeBoxHeader(ee, ee.size ?? ee.contents.byteLength + 8), this.writer.write(ee.contents);
        else {
          const Pe = this.writer.getPos();
          if (this.writeBoxHeader(ee, 0), ee.contents && this.writer.write(ee.contents), ee.children)
            for (const qe of ee.children) qe && this.writeBox(qe);
          const Ne = this.writer.getPos(),
            Me = ee.size ?? Ne - Pe;
          this.writer.seek(Pe), this.writeBoxHeader(ee, Me), this.writer.seek(Ne)
        }
      }
      writeBoxHeader(ee, Pe) {
        this.writeU32(ee.largeSize ? 1 : Pe), this.writeAscii(ee.type), ee.largeSize && this.writeU64(Pe)
      }
      measureBoxHeader(ee) {
        return 8 + (ee.largeSize ? 8 : 0)
      }
      patchBox(ee) {
        const Pe = this.offsets.get(ee);
        (0, te.P)(void 0 !== Pe);
        const Ne = this.writer.getPos();
        this.writer.seek(Pe), this.writeBox(ee), this.writer.seek(Ne)
      }
      measureBox(ee) {
        if (ee.contents && !ee.children) {
          return this.measureBoxHeader(ee) + ee.contents.byteLength
        } {
          let Pe = this.measureBoxHeader(ee);
          if (ee.contents && (Pe += ee.contents.byteLength), ee.children)
            for (const Ne of ee.children) Ne && (Pe += this.measureBox(Ne));
          return Pe
        }
      }
    }
    const Ve = new Uint8Array(8),
      Fe = new DataView(Ve.buffer),
      Se = ee => [(ee % 256 + 256) % 256],
      Ze = ee => (Fe.setUint16(0, ee, !1), [Ve[0], Ve[1]]),
      je = ee => (Fe.setInt16(0, ee, !1), [Ve[0], Ve[1]]),
      Ke = ee => (Fe.setUint32(0, ee, !1), [Ve[1], Ve[2], Ve[3]]),
      ze = ee => (Fe.setUint32(0, ee, !1), [Ve[0], Ve[1], Ve[2], Ve[3]]),
      We = ee => (Fe.setInt32(0, ee, !1), [Ve[0], Ve[1], Ve[2], Ve[3]]),
      ke = ee => (Fe.setUint32(0, Math.floor(ee / 2 ** 32), !1), Fe.setUint32(4, ee, !1), [Ve[0], Ve[1], Ve[2], Ve[3], Ve[4], Ve[5], Ve[6], Ve[7]]),
      De = ee => (Fe.setInt32(0, Math.floor(ee / 2 ** 32), !1), Fe.setUint32(4, ee, !1), [Ve[0], Ve[1], Ve[2], Ve[3], Ve[4], Ve[5], Ve[6], Ve[7]]),
      Je = ee => (Fe.setInt16(0, 256 * ee, !1), [Ve[0], Ve[1]]),
      ve = ee => (Fe.setInt32(0, 65536 * ee, !1), [Ve[0], Ve[1], Ve[2], Ve[3]]),
      pe = ee => (Fe.setInt32(0, 2 ** 30 * ee, !1), [Ve[0], Ve[1], Ve[2], Ve[3]]),
      Ae = (ee, Pe) => {
        const Ne = [];
        let Me = ee;
        do {
          let ee = 127 & Me;
          Me >>= 7, Ne.length > 0 && (ee |= 128), Ne.push(ee), void 0 !== Pe && Pe--
        } while (Me > 0 || Pe);
        return Ne.reverse()
      },
      ne = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = Array(ee.length).fill(null).map(((Pe, Ne) => ee.charCodeAt(Ne)));
        return Pe && Ne.push(0), Ne
      },
      Ue = ee => [ve(ee[0]), ve(ee[1]), pe(ee[2]), ve(ee[3]), ve(ee[4]), pe(ee[5]), ve(ee[6]), ve(ee[7]), pe(ee[8])],
      we = (ee, Pe, Ne) => ({
        type: ee,
        contents: Pe && new Uint8Array(Pe.flat(10)),
        children: Ne
      }),
      Ee = (ee, Pe, Ne, Me, qe) => we(ee, [Se(Pe), Ke(Ne), Me ?? []], qe),
      Te = () => we("styp", [ne("iso5"), ze(0), ne("iso5"), ne("iso6"), ne("mp41"), ne("cmfc"), ne("dash")]),
      oe = (ee, Pe) => {
        const Ne = Math.max(0, ee.minWrittenTimestamp);
        let Me = Math.max(0, ee.maxWrittenEndTimestamp - Ne);
        return Number.isFinite(Me) || (Me = 0), Ee("sidx", 1, 0, [ze(1), ze(QN), ke(RN(Ne, QN)), ke(0), Ze(0), Ze(1), ze(2147483647 & Pe), ze(RN(Me, QN)), ze(0)])
      },
      ge = ee => ({
        type: "mdat",
        largeSize: ee
      }),
      Ge = ee => we("moov", void 0, [re(ee.creationTime, ee.trackDatas), ...ee.trackDatas.map((Pe => Be(Pe, ee.creationTime))), ee.isFragmented ? JP(ee.trackDatas) : null, CP(ee)]),
      re = (ee, Pe) => {
        const Ne = Math.max(0, ...Pe.map((ee => Math.max(0, RN(LN(ee), QN) + RN(ee.startTimestampOffset ?? 0, QN))))),
          Me = Math.max(0, ...Pe.map((ee => ee.track.id))) + 1,
          qe = !(0, te._b)(ee) || !(0, te._b)(Ne),
          ye = qe ? ke : ze;
        return Ee("mvhd", +qe, 0, [ye(ee), ye(ee), ze(QN), ye(Ne), ve(1), Je(1), Array(10).fill(0), Ue(te.n), Array(24).fill(0), ze(Me)])
      },
      Be = (ee, Pe) => {
        const Ne = xN(ee),
          Me = null !== ee.startTimestampOffset && 0 !== ee.startTimestampOffset;
        return we("trak", void 0, [Ce(ee, Pe), Me ? fe(ee) : null, Ie(ee, Pe), void 0 !== Ne.name ? we("udta", void 0, [we("name", [...te.jd.encode(Ne.name)])]) : null])
      },
      Ce = (ee, Pe) => {
        const Ne = Math.max(0, RN(LN(ee), QN) + RN(ee.startTimestampOffset ?? 0, QN)),
          Me = !(0, te._b)(Pe) || !(0, te._b)(Ne),
          qe = Me ? ke : ze;
        let ye;
        if ("video" === ee.type && ee.track.metadata.transformationMatrix) ye = ee.track.metadata.transformationMatrix;
        else if ("video" === ee.type) {
          const {
            rotation: Pe,
            flip: Ne
          } = ee.track.metadata, Me = (0, te.vc)((0, te.Nc)(Pe ?? 0), (0, te.Tc)(Ne ? -1 : 1, 1));
          ye = (0, te.Y)(Me, ee.info.width, ee.info.height)
        } else ye = te.n;
        let Ye = 2;
        !1 !== ee.track.metadata.disposition?.default && (Ye |= 1);
        const le = "video" === ee.type ? 0 : "audio" === ee.type ? 1 : "subtitle" === ee.type ? 2 : (0, te.L)(ee);
        return Ee("tkhd", +Me, Ye, [qe(Pe), qe(Pe), ze(ee.track.id), ze(0), qe(Ne), Array(8).fill(0), Ze(0), Ze(le), Je("audio" === ee.type ? 1 : 0), Ze(0), Ue(ye), ve("video" === ee.type ? ee.info.width : 0), ve("video" === ee.type ? ee.info.height : 0)])
      },
      fe = ee => {
        const Pe = ee.startTimestampOffset;
        if ((0, te.P)(null !== Pe), Pe > 0) {
          const Ne = RN(Pe, QN),
            Me = RN(LN(ee), QN),
            qe = !(0, te._b)(Ne) || !(0, te._b)(Me),
            ye = qe ? ke : ze,
            Ye = qe ? De : We;
          return we("edts", void 0, [Ee("elst", qe ? 1 : 0, 0, [ze(2), ye(Ne), Ye(-1), ve(1), ye(Me), Ye(0), ve(1)])])
        } {
          const Ne = RN(-Pe, ee.timescale),
            Me = Math.max(0, RN(LN(ee), QN) + RN(Pe, QN)),
            qe = !(0, te.Ob)(Ne) || !(0, te._b)(Me),
            ye = qe ? ke : ze,
            Ye = qe ? De : We;
          return we("edts", void 0, [Ee("elst", qe ? 1 : 0, 0, [ze(1), ye(Me), Ye(Ne), ve(1)])])
        }
      },
      Ie = (ee, Pe) => we("mdia", void 0, [ie(ee, Pe), ae(!0, Oe[ee.type], ce[ee.type]), be(ee)]),
      ie = (ee, Pe) => {
        const Ne = RN(LN(ee), ee.timescale),
          Me = !(0, te._b)(Pe) || !(0, te._b)(Ne),
          qe = Me ? ke : ze;
        return Ee("mdhd", +Me, 0, [qe(Pe), qe(Pe), ze(ee.timescale), qe(Ne), Ze(YN(ee.track.metadata.languageCode ?? te.A)), Ze(0)])
      },
      Oe = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      ce = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      ae = function(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Ee("hdlr", 0, 0, [ee ? ne("mhlr") : ze(0), ne(Pe), ne(Me), ze(0), ze(0), ne(Ne, !0)])
      },
      be = ee => we("minf", void 0, [eP[ee.type](), PP(), qP(ee)]),
      eP = {
        video: () => Ee("vmhd", 0, 1, [Ze(0), Ze(0), Ze(0), Ze(0)]),
        audio: () => Ee("smhd", 0, 0, [Ze(0), Ze(0)]),
        subtitle: () => Ee("nmhd", 0, 0)
      },
      PP = () => we("dinf", void 0, [NP()]),
      NP = () => Ee("dref", 0, 0, [ze(1)], [MP()]),
      MP = () => Ee("url ", 0, 1),
      qP = ee => {
        const Pe = ee.compositionTimeOffsetTable.length > 1 || ee.compositionTimeOffsetTable.some((ee => 0 !== ee.sampleCompositionTimeOffset));
        return we("stbl", void 0, [yP(ee), ZP(ee), Pe ? kP(ee) : null, Pe ? DP(ee) : null, KP(ee), zP(ee), WP(ee), jP(ee)])
      },
      yP = ee => {
        let Pe;
        if ("video" === ee.type) Pe = YP(eN(ee.track.source._codec, ee.info.decoderConfig.codec), ee);
        else if ("audio" === ee.type) {
          const Ne = NN(ee.track.source._codec, ee.info.decoderConfig.codec, ee.muxer.isQuickTime);
          (0, te.P)(Ne), Pe = xP(Ne, ee)
        } else "subtitle" === ee.type && (Pe = SP(qN[ee.track.source._codec], ee));
        return (0, te.P)(Pe), Ee("stsd", 0, 0, [ze(1)], [Pe])
      },
      YP = (ee, Pe) => we(ee, [Array(6).fill(0), Ze(1), Ze(0), Ze(0), Array(12).fill(0), Ze(Pe.info.width), Ze(Pe.info.height), ze(4718592), ze(4718592), ze(0), Ze(1), Se(Xe.d.length), ne(Xe.d), Array(31 - Xe.d.length).fill(0), Ze(Pe.info.hasAlphaChannel ? 32 : 24), je(65535)], [PN[Pe.track.source._codec]?.(Pe) ?? null, lP(Pe), (0, te.fb)(Pe.info.decoderConfig.colorSpace) ? null : sP(Pe), tP(Pe)]),
      tP = ee => 0 === ee.avgBitrate && 0 === ee.maxBitrate ? null : we("btrt", [ze(0), ze(ee.maxBitrate), ze(ee.avgBitrate)]),
      lP = ee => ee.info.pixelAspectRatio.num === ee.info.pixelAspectRatio.den ? null : we("pasp", [ze(ee.info.pixelAspectRatio.num), ze(ee.info.pixelAspectRatio.den)]),
      sP = ee => {
        const Pe = ee.info.decoderConfig.colorSpace;
        return we("colr", [ne(ee.muxer.isQuickTime ? "nclc" : "nclx"), Ze(null != Pe?.primaries ? te.f[Pe.primaries] : 2), Ze(null != Pe?.transfer ? te.x[Pe.transfer] : 2), Ze(null != Pe?.matrix ? te.r[Pe.matrix] : 2), ee.muxer.isQuickTime ? [] : Se((Pe?.fullRange ? 1 : 0) << 7)])
      },
      QP = ee => {
        if (!ee.info.decoderConfig) return null;
        const Pe = ee.info.decoderConfig,
          Ne = Pe.codec.split("."),
          Me = Number(Ne[1]),
          qe = Number(Ne[2]),
          ye = (Number(Ne[3]) << 4) + ((Ne[4] ? Number(Ne[4]) : 1) << 1) + (Ne[8] ? Number(Ne[8]) : Number(Pe.colorSpace?.fullRange ?? 0)),
          Ye = Ne[5] ? Number(Ne[5]) : Pe.colorSpace?.primaries ? te.f[Pe.colorSpace.primaries] : 1,
          le = Ne[6] ? Number(Ne[6]) : Pe.colorSpace?.transfer ? te.x[Pe.colorSpace.transfer] : 1,
          se = Ne[7] ? Number(Ne[7]) : Pe.colorSpace?.matrix ? te.r[Pe.colorSpace.matrix] : 1;
        return Ee("vpcC", 1, 0, [Se(Me), Se(qe), Se(ye), Se(Ye), Se(le), Se(se), Ze(0)])
      },
      xP = (ee, Pe) => {
        let Ne, Me = 0,
          ye = 16;
        const Ye = qe.m.includes(Pe.track.source._codec);
        if (Ye) {
          const ee = Pe.track.source._codec,
            {
              sampleSize: Ne
            } = (0, qe.U)(ee);
          ye = 8 * Ne, ye > 16 && (Me = 1)
        }
        if (Pe.muxer.isQuickTime && (Me = 1), 0 === Me) Ne = [Array(6).fill(0), Ze(1), Ze(Me), Ze(0), ze(0), Ze(Pe.info.numberOfChannels), Ze(ye), Ze(0), Ze(0), Ze(Pe.info.sampleRate < 65536 ? Pe.info.sampleRate : 0), Ze(0)];
        else {
          const ee = Ye ? 0 : -2;
          Ne = [Array(6).fill(0), Ze(1), Ze(Me), Ze(0), ze(0), Ze(Pe.info.numberOfChannels), Ze(Math.min(ye, 16)), je(ee), Ze(0), Ze(Pe.info.sampleRate < 65536 ? Pe.info.sampleRate : 0), Ze(0), Ye ? [ze(1), ze(ye / 8), ze(Pe.info.numberOfChannels * ye / 8)] : [ze(0), ze(0), ze(0)], ze(2)]
        }
        return we(ee, Ne, [MN(Pe.track.source._codec, Pe.muxer.isQuickTime)?.(Pe) ?? null, tP(Pe)])
      },
      RP = ee => {
        let Pe;
        switch (ee.track.source._codec) {
          case "aac":
            Pe = 64;
            break;
          case "mp3":
            Pe = 107;
            break;
          case "vorbis":
            Pe = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ee.track.source._codec}`)
        }
        let Ne = [...Se(Pe), ...Se(21), ...Ke(0), ...ze(ee.maxBitrate), ...ze(ee.avgBitrate)];
        if (ee.info.decoderConfig.description) {
          const Pe = (0, te.ud)(ee.info.decoderConfig.description);
          Ne = [...Ne, ...Se(5), ...Ae(Pe.byteLength), ...Pe]
        }
        return Ne = [...Ze(1), ...Se(0), ...Se(4), ...Ae(Ne.length), ...Ne, ...Se(6), ...Se(1), ...Se(2)], Ne = [...Se(3), ...Ae(Ne.length), ...Ne], Ee("esds", 0, 0, Ne)
      },
      LP = ee => we("wave", void 0, [mP(ee), hP(ee), we("\0\0\0\0")]),
      mP = ee => we("frma", [ne(NN(ee.track.source._codec, ee.info.decoderConfig.codec, ee.muxer.isQuickTime))]),
      hP = ee => {
        const {
          littleEndian: Pe
        } = (0, qe.U)(ee.track.source._codec);
        return we("enda", [Ze(+Pe)])
      },
      uP = ee => {
        let Pe = ee.info.numberOfChannels,
          Ne = 3840,
          Me = ee.info.sampleRate,
          qe = 0,
          ye = 0,
          Ye = new Uint8Array(0);
        const le = ee.info.decoderConfig?.description;
        if (le) {
          (0, te.P)(le.byteLength >= 18);
          const ee = (0, te.ud)(le),
            se = (0, he.jb)(ee);
          Pe = se.outputChannelCount, Ne = se.preSkip, Me = se.inputSampleRate, qe = se.outputGain, ye = se.channelMappingFamily, se.channelMappingTable && (Ye = se.channelMappingTable)
        }
        return we("dOps", [Se(0), Se(Pe), Ze(Ne), ze(Me), je(qe), Se(ye), ...Ye])
      },
      HP = ee => {
        const Pe = ee.info.decoderConfig?.description;
        (0, te.P)(Pe);
        const Ne = (0, te.ud)(Pe);
        return Ee("dfLa", 0, 0, [...Ne.subarray(4)])
      },
      XP = ee => {
        const {
          littleEndian: Pe,
          sampleSize: Ne
        } = (0, qe.U)(ee.track.source._codec);
        return Ee("pcmC", 0, 0, [Se(+Pe), Se(8 * Ne)])
      },
      dP = ee => {
        (0, te.P)(ee.info.primingPacket);
        const Pe = (0, he.V)(ee.info.primingPacket.data);
        if (!Pe) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Ne = new Uint8Array(3),
          Me = new ue.b(Ne);
        return Me.writeBits(2, Pe.fscod), Me.writeBits(5, Pe.bsid), Me.writeBits(3, Pe.bsmod), Me.writeBits(3, Pe.acmod), Me.writeBits(1, Pe.lfeon), Me.writeBits(5, Pe.bitRateCode), Me.writeBits(5, 0), we("dac3", [...Ne])
      },
      VP = ee => {
        (0, te.P)(ee.info.primingPacket);
        const Pe = (0, he.bb)(ee.info.primingPacket.data);
        if (!Pe) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Ne = 16;
        for (const Ye of Pe.substreams) Ne += 23, Ye.numDepSub > 0 ? Ne += 9 : Ne += 1;
        const Me = Math.ceil(Ne / 8),
          qe = new Uint8Array(Me),
          ye = new ue.b(qe);
        ye.writeBits(13, Pe.dataRate), ye.writeBits(3, Pe.substreams.length - 1);
        for (const Ye of Pe.substreams) ye.writeBits(2, Ye.fscod), ye.writeBits(5, Ye.bsid), ye.writeBits(1, 0), ye.writeBits(1, 0), ye.writeBits(3, Ye.bsmod), ye.writeBits(3, Ye.acmod), ye.writeBits(1, Ye.lfeon), ye.writeBits(3, 0), ye.writeBits(4, Ye.numDepSub), Ye.numDepSub > 0 ? ye.writeBits(9, Ye.chanLoc) : ye.writeBits(1, 0);
        return we("dec3", [...qe])
      },
      FP = ee => {
        (0, te.P)(ee.info.primingPacket);
        const Pe = (0, he.Z)(ee.info.primingPacket.data);
        if (!Pe) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return we("ddts", [...(0, he.n)(Pe)])
      },
      SP = (ee, Pe) => we(ee, [Array(6).fill(0), Ze(1)], [yN[Pe.track.source._codec](Pe), tP(Pe)]),
      ZP = ee => Ee("stts", 0, 0, [ze(ee.timeToSampleTable.length), ee.timeToSampleTable.map((ee => [ze(ee.sampleCount), ze(ee.sampleDelta)]))]),
      jP = ee => {
        if (ee.samples.every((ee => "key" === ee.type))) return null;
        const Pe = [...ee.samples.entries()].filter((ee => {
          let [, Pe] = ee;
          return "key" === Pe.type
        }));
        return Ee("stss", 0, 0, [ze(Pe.length), Pe.map((ee => {
          let [Pe] = ee;
          return ze(Pe + 1)
        }))])
      },
      KP = ee => Ee("stsc", 0, 0, [ze(ee.compactlyCodedChunkTable.length), ee.compactlyCodedChunkTable.map((ee => [ze(ee.firstChunk), ze(ee.samplesPerChunk), ze(1)]))]),
      zP = ee => {
        if ("audio" === ee.type && ee.info.requiresPcmTransformation) {
          const {
            sampleSize: Pe
          } = (0, qe.U)(ee.track.source._codec);
          return Ee("stsz", 0, 0, [ze(Pe * ee.info.numberOfChannels), ze(ee.samples.reduce(((Pe, Ne) => Pe + RN(Ne.duration, ee.timescale)), 0))])
        }
        return Ee("stsz", 0, 0, [ze(0), ze(ee.samples.length), ee.samples.map((ee => ze(ee.size)))])
      },
      WP = ee => ee.finalizedChunks.length > 0 && (0, te.gc)(ee.finalizedChunks).offset >= 2 ** 32 ? Ee("co64", 0, 0, [ze(ee.finalizedChunks.length), ee.finalizedChunks.map((ee => ke(ee.offset)))]) : Ee("stco", 0, 0, [ze(ee.finalizedChunks.length), ee.finalizedChunks.map((ee => ze(ee.offset)))]),
      kP = ee => Ee("ctts", 1, 0, [ze(ee.compositionTimeOffsetTable.length), ee.compositionTimeOffsetTable.map((ee => [ze(ee.sampleCount), We(ee.sampleCompositionTimeOffset)]))]),
      DP = ee => {
        let Pe = 1 / 0,
          Ne = -1 / 0,
          Me = 1 / 0,
          qe = -1 / 0;
        (0, te.P)(ee.compositionTimeOffsetTable.length > 0), (0, te.P)(ee.samples.length > 0);
        for (let Ye = 0; Ye < ee.compositionTimeOffsetTable.length; Ye++) {
          const Me = ee.compositionTimeOffsetTable[Ye];
          Pe = Math.min(Pe, Me.sampleCompositionTimeOffset), Ne = Math.max(Ne, Me.sampleCompositionTimeOffset)
        }
        for (let Ye = 0; Ye < ee.samples.length; Ye++) {
          const Pe = ee.samples[Ye];
          Me = Math.min(Me, RN(Pe.timestamp, ee.timescale)), qe = Math.max(qe, RN(Pe.timestamp + Pe.duration, ee.timescale))
        }
        const ye = Math.max(-Pe, 0);
        return qe >= 2 ** 31 ? null : Ee("cslg", 0, 0, [We(ye), We(Pe), We(Ne), We(Me), We(qe)])
      },
      JP = ee => we("mvex", void 0, ee.map(vP)),
      vP = ee => Ee("trex", 0, 0, [ze(ee.track.id), ze(1), ze(0), ze(0), ze(0)]),
      pP = (ee, Pe) => we("moof", void 0, [AP(ee), ...Pe.map(UP)]),
      AP = ee => Ee("mfhd", 0, 0, [ze(ee)]),
      nP = ee => {
        let Pe = 0,
          Ne = 0;
        const Me = "delta" === ee.type;
        return Ne |= +Me, Pe |= Me ? 1 : 2, Pe << 24 | Ne << 16
      },
      UP = ee => we("traf", void 0, [wP(ee), EP(ee), TP(ee)]),
      wP = ee => {
        (0, te.P)(ee.currentChunk);
        let Pe = 0;
        Pe |= 8, Pe |= 16, Pe |= 32, Pe |= 131072;
        const Ne = ee.currentChunk.samples[1] ?? ee.currentChunk.samples[0],
          Me = {
            duration: Ne.timescaleUnitsToNextSample,
            size: Ne.size,
            flags: nP(Ne)
          };
        return Ee("tfhd", 0, 131128, [ze(ee.track.id), ze(Me.duration), ze(Me.size), ze(Me.flags)])
      },
      EP = ee => ((0, te.P)(ee.currentChunk), Ee("tfdt", 1, 0, [ke(RN(ee.currentChunk.startTimestamp, ee.timescale))])),
      TP = ee => {
        (0, te.P)(ee.currentChunk);
        const Pe = ee.currentChunk.samples.map((ee => ee.timescaleUnitsToNextSample)),
          Ne = ee.currentChunk.samples.map((ee => ee.size)),
          Me = ee.currentChunk.samples.map(nP),
          qe = ee.currentChunk.samples.map((Pe => RN(Pe.timestamp - Pe.decodeTimestamp, ee.timescale))),
          ye = new Set(Pe),
          Ye = new Set(Ne),
          le = new Set(Me),
          se = new Set(qe),
          Qe = 2 === le.size && Me[0] !== Me[1],
          xe = ye.size > 1,
          Re = Ye.size > 1,
          Le = !Qe && le.size > 1,
          me = se.size > 1 || [...se].some((ee => 0 !== ee));
        let he = 0;
        return he |= 1, he |= 4 * +Qe, he |= 256 * +xe, he |= 512 * +Re, he |= 1024 * +Le, he |= 2048 * +me, Ee("trun", 1, he, [ze(ee.currentChunk.samples.length), ze(ee.currentChunk.offset - ee.currentChunk.moofOffset || 0), Qe ? ze(Me[0]) : [], ee.currentChunk.samples.map(((ee, ye) => [xe ? ze(Pe[ye]) : [], Re ? ze(Ne[ye]) : [], Le ? ze(Me[ye]) : [], me ? We(qe[ye]) : []]))])
      },
      oP = ee => Ee("tfra", 1, 0, [ze(ee.track.id), ze(63), ze(ee.finalizedChunks.length), ee.finalizedChunks.map((Pe => [ke(RN(Pe.samples[0].timestamp, ee.timescale)), ke(Pe.moofOffset), ze(Pe.trafIndex + 1), ze(1), ze(1)]))]),
      gP = () => Ee("mfro", 0, 0, [ze(0)]),
      GP = () => we("vtte"),
      rP = (ee, Pe, Ne, Me, qe) => we("vttc", void 0, [null !== qe ? we("vsid", [We(qe)]) : null, null !== Ne ? we("iden", [...te.jd.encode(Ne)]) : null, null !== Pe ? we("ctim", [...te.jd.encode((0, He.g)(Pe))]) : null, null !== Me ? we("sttg", [...te.jd.encode(Me)]) : null, we("payl", [...te.jd.encode(ee)])]),
      BP = ee => we("vtta", [...te.jd.encode(ee)]),
      CP = ee => {
        const Pe = [],
          Ne = ee.format._options.metadataFormat ?? "auto",
          Me = ee.output._metadataTags;
        if ("mdir" === Ne || "auto" === Ne && !ee.isQuickTime) {
          const ee = cP(Me);
          ee && Pe.push(ee)
        } else if ("mdta" === Ne) {
          const ee = aP(Me);
          ee && Pe.push(ee)
        } else("udta" === Ne || "auto" === Ne && ee.isQuickTime) && fP(Pe, ee.output._metadataTags);
        return 0 === Pe.length ? null : we("udta", void 0, Pe)
      },
      fP = (ee, Pe) => {
        for (const {
            key: Ne,
            value: Me
          }
          of(0, te.fc)(Pe)) switch (Ne) {
          case "title":
            ee.push(IP("\xa9nam", Me));
            break;
          case "description":
            ee.push(IP("\xa9des", Me));
            break;
          case "artist":
            ee.push(IP("\xa9ART", Me));
            break;
          case "album":
            ee.push(IP("\xa9alb", Me));
            break;
          case "albumArtist":
            ee.push(IP("albr", Me));
            break;
          case "genre":
            ee.push(IP("\xa9gen", Me));
            break;
          case "date":
            ee.push(IP("\xa9day", Me.toISOString().slice(0, 10)));
            break;
          case "comment":
            ee.push(IP("\xa9cmt", Me));
            break;
          case "lyrics":
            ee.push(IP("\xa9lyr", Me));
            break;
          case "raw":
          case "discNumber":
          case "discsTotal":
          case "trackNumber":
          case "tracksTotal":
          case "beatsPerMinute":
          case "images":
            break;
          default:
            (0, te.L)(Ne)
        }
        if (Pe.raw)
          for (const Ne in Pe.raw) {
            const Me = Pe.raw[Ne];
            null == Me || 4 !== Ne.length || ee.some((ee => ee.type === Ne)) || ("string" === typeof Me ? ee.push(IP(Ne, Me)) : Me instanceof Uint8Array && ee.push(we(Ne, Array.from(Me))))
          }
      },
      IP = (ee, Pe) => {
        const Ne = te.jd.encode(Pe);
        return we(ee, [Ze(Ne.length), Ze(YN("und")), Array.from(Ne)])
      },
      iP = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      OP = (ee, Pe) => {
        const Ne = [];
        for (const {
            key: Me,
            value: qe
          }
          of(0, te.fc)(ee)) switch (Me) {
          case "title":
            Ne.push({
              key: Pe ? "title" : "\xa9nam",
              value: bP(qe)
            });
            break;
          case "description":
            Ne.push({
              key: Pe ? "description" : "\xa9des",
              value: bP(qe)
            });
            break;
          case "artist":
            Ne.push({
              key: Pe ? "artist" : "\xa9ART",
              value: bP(qe)
            });
            break;
          case "album":
            Ne.push({
              key: Pe ? "album" : "\xa9alb",
              value: bP(qe)
            });
            break;
          case "albumArtist":
            Ne.push({
              key: Pe ? "album_artist" : "aART",
              value: bP(qe)
            });
            break;
          case "comment":
            Ne.push({
              key: Pe ? "comment" : "\xa9cmt",
              value: bP(qe)
            });
            break;
          case "genre":
            Ne.push({
              key: Pe ? "genre" : "\xa9gen",
              value: bP(qe)
            });
            break;
          case "beatsPerMinute":
            Pe || Ne.push({
              key: "tmpo",
              value: we("data", [ze(21), ze(0), Ze(qe)])
            });
            break;
          case "lyrics":
            Ne.push({
              key: Pe ? "lyrics" : "\xa9lyr",
              value: bP(qe)
            });
            break;
          case "date":
            Ne.push({
              key: Pe ? "date" : "\xa9day",
              value: bP(qe.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ee of qe) "coverFront" === ee.kind && Ne.push({
              key: "covr",
              value: we("data", [ze(iP[ee.mimeType] ?? 0), ze(0), Array.from(ee.data)])
            });
            break;
          case "trackNumber":
            if (Pe) {
              const Pe = void 0 !== ee.tracksTotal ? `${qe}/${ee.tracksTotal}` : qe.toString();
              Ne.push({
                key: "track",
                value: bP(Pe)
              })
            } else Ne.push({
              key: "trkn",
              value: we("data", [ze(0), ze(0), Ze(0), Ze(qe), Ze(ee.tracksTotal ?? 0), Ze(0)])
            });
            break;
          case "discNumber":
            Pe || Ne.push({
              key: "disc",
              value: we("data", [ze(0), ze(0), Ze(0), Ze(qe), Ze(ee.discsTotal ?? 0), Ze(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, te.L)(Me)
        }
        if (ee.raw)
          for (const Me in ee.raw) {
            const qe = ee.raw[Me];
            null == qe || !Pe && 4 !== Me.length || Ne.some((ee => ee.key === Me)) || ("string" === typeof qe ? Ne.push({
              key: Me,
              value: bP(qe)
            }) : qe instanceof Uint8Array ? Ne.push({
              key: Me,
              value: we("data", [ze(0), ze(0), Array.from(qe)])
            }) : qe instanceof Le.j && Ne.push({
              key: Me,
              value: we("data", [ze(iP[qe.mimeType] ?? 0), ze(0), Array.from(qe.data)])
            }))
          }
        return Ne
      },
      cP = ee => {
        const Pe = OP(ee, !1);
        return 0 === Pe.length ? null : Ee("meta", 0, 0, void 0, [ae(!1, "mdir", "", "appl"), we("ilst", void 0, Pe.map((ee => we(ee.key, void 0, [ee.value]))))])
      },
      aP = ee => {
        const Pe = OP(ee, !0);
        return 0 === Pe.length ? null : we("meta", void 0, [ae(!1, "mdta", ""), Ee("keys", 0, 0, [ze(Pe.length)], Pe.map((ee => we("mdta", [...te.jd.encode(ee.key)])))), we("ilst", void 0, Pe.map(((ee, Pe) => {
          const Ne = String.fromCharCode(...ze(Pe + 1));
          return we(Ne, void 0, [ee.value])
        })))])
      },
      bP = ee => we("data", [ze(1), ze(0), ...te.jd.encode(ee)]),
      eN = (ee, Pe) => {
        switch (ee) {
          case "avc":
            return Pe.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Pe
        }
      },
      PN = {
        avc: ee => ee.info.decoderConfig && we("avcC", [...(0, te.ud)(ee.info.decoderConfig.description)]),
        hevc: ee => ee.info.decoderConfig && we("hvcC", [...(0, te.ud)(ee.info.decoderConfig.description)]),
        vp8: QP,
        vp9: QP,
        av1: ee => we("av1C", (0, qe.E)(ee.info.decoderConfig.codec)),
        prores: null
      },
      NN = (ee, Pe, Ne) => {
        switch (ee) {
          case "aac":
          case "mp3":
          case "vorbis":
            return "mp4a";
          case "opus":
            return "Opus";
          case "flac":
            return "fLaC";
          case "ulaw":
            return "ulaw";
          case "alaw":
            return "alaw";
          case "pcm-u8":
            return "raw ";
          case "pcm-s8":
            return "sowt";
          case "ac3":
            return "ac-3";
          case "eac3":
            return "ec-3";
          case "dts":
            return Pe
        }
        if (Ne) switch (ee) {
          case "pcm-s16":
            return "sowt";
          case "pcm-s16be":
            return "twos";
          case "pcm-s24":
          case "pcm-s24be":
            return "in24";
          case "pcm-s32":
          case "pcm-s32be":
            return "in32";
          case "pcm-f32":
          case "pcm-f32be":
            return "fl32";
          case "pcm-f64":
          case "pcm-f64be":
            return "fl64"
        } else switch (ee) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
            return "ipcm";
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return "fpcm"
        }
      },
      MN = (ee, Pe) => {
        switch (ee) {
          case "aac":
          case "mp3":
          case "vorbis":
            return RP;
          case "opus":
            return uP;
          case "flac":
            return HP;
          case "ac3":
            return dP;
          case "eac3":
            return VP;
          case "dts":
            return FP
        }
        if (Pe) switch (ee) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return LP
        } else switch (ee) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return XP
        }
        return null
      },
      qN = {
        webvtt: "wvtt"
      },
      yN = {
        webvtt: ee => we("vttC", [...te.jd.encode(ee.info.config.description)])
      },
      YN = ee => {
        (0, te.P)(3 === ee.length);
        let Pe = 0;
        for (let Ne = 0; Ne < 3; Ne++) Pe <<= 5, Pe += ee.charCodeAt(Ne) - 96;
        return Pe
      };
    var tN = Ne(42595),
      lN = Ne(42601);
    const sN = ee => {
        const Pe = ee.filePos,
          Ne = Qe(ee, 9),
          Me = new ue.b(Ne);
        if (4095 !== Me.readBits(12)) return null;
        Me.skipBits(1);
        if (0 !== Me.readBits(2)) return null;
        const qe = Me.readBits(1),
          ye = Me.readBits(2) + 1,
          Ye = Me.readBits(4);
        if (15 === Ye) return null;
        Me.skipBits(1);
        const te = Me.readBits(3);
        if (0 === te) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Me.skipBits(1), Me.skipBits(1), Me.skipBits(1), Me.skipBits(1);
        const le = Me.readBits(13);
        Me.skipBits(11);
        const se = Me.readBits(2) + 1;
        if (1 !== se) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let xe = null;
        return 1 === qe ? ee.filePos -= 2 : xe = Me.readBits(16), {
          objectType: ye,
          samplingFrequencyIndex: Ye,
          channelConfiguration: te,
          frameLength: le,
          numberOfAacFrames: se,
          crcCheck: xe,
          startPos: Pe
        }
      },
      QN = 57600,
      xN = ee => {
        const Pe = {},
          Ne = ee.track;
        return void 0 !== Ne.metadata.name && (Pe.name = Ne.metadata.name), Pe
      },
      RN = function(ee, Pe) {
        const Ne = ee * Pe;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Ne) : Ne
      },
      LN = ee => {
        if (0 === ee.samples.length) return 0;
        let Pe = 1 / 0,
          Ne = -1 / 0;
        for (let Me = 0; Me < ee.samples.length; Me++) {
          const qe = ee.samples[Me];
          qe.timestamp < Pe && (Pe = qe.timestamp), qe.timestamp + qe.duration > Ne && (Ne = qe.timestamp + qe.duration)
        }
        return Pe === 1 / 0 ? 0 : Ne - Pe
      };
    class mN extends me {
      constructor(ee, Pe) {
        super(ee), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new lN.d, this.auxWriter = new tN.c(this.auxTarget, !1), this.auxBoxWriter = new de(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, te.Cc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Pe, this.formatOptions = {
          ...Pe._options
        }, this.isQuickTime = Pe instanceof wN, this.isCmaf = Pe instanceof UN, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Pe instanceof UN ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ee = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ee => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ee instanceof lN.d)), this.boxWriter = new de(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof lN.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ee = await this.output._getInitTarget(),
            Pe = new tN.c(ee, !0);
          Pe.start(), this.initWriter = Pe, this.initBoxWriter = new de(Pe)
        }
        const Pe = this.output.tracks.some((ee => ee.isVideoTrack() && "avc" === ee.source._codec));
        {
          const ee = this.initBoxWriter ?? this.boxWriter;
          if ((0, te.P)(ee), this.formatOptions.onFtyp && ee.writer.startTrackingWrites(), ee.writeBox((ee => {
              const Pe = 512;
              return ee.isQuickTime ? we("ftyp", [ne("qt  "), ze(Pe), ne("qt  ")]) : ee.fragmented ? ee.cmaf ? we("ftyp", [ne("iso5"), ze(Pe), ne("iso5"), ne("iso6"), ne("mp41"), ne("cmfc"), ne("dash")]) : we("ftyp", [ne("iso5"), ze(Pe), ne("iso5"), ne("iso6"), ne("mp41")]) : we("ftyp", [ne("isom"), ze(Pe), ne("isom"), ee.holdsAvc ? ne("avc1") : [], ne("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Pe,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Pe,
              start: Ne
            } = ee.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Pe, Ne)
          }
          this.ftypSize = ee.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Ne of this.output.tracks)
            if (void 0 === Ne.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, te.P)(this.writer), (0, te.P)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ge(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Ne of this.output.tracks) Ne.isVideoTrack() && Ne.metadata.decoderConfig ? this.getVideoTrackData(Ne, Ne.metadata.primingPacket ?? null, {
          decoderConfig: Ne.metadata.decoderConfig
        }) : Ne.isAudioTrack() && Ne.metadata.decoderConfig && this.getAudioTrackData(Ne, Ne.metadata.primingPacket ?? null, {
          decoderConfig: Ne.metadata.decoderConfig
        });
        ee()
      }
      allTracksAreKnown() {
        for (const ee of this.output.tracks)
          if (!ee.source._closed && !this.trackDatas.some((Pe => Pe.track === ee))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ee = this.trackDatas.map((ee => {
          if ("video" === ee.type) return ee.info.decoderConfig.codec;
          if ("audio" === ee.type) return ee.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ee.track.source._codec]
        }));
        return (ee => {
          let Pe = (ee.hasVideo ? "video/" : ee.hasAudio ? "audio/" : "application/") + (ee.isQuickTime ? "quicktime" : "mp4");
          ee.codecStrings.length > 0 && (Pe += `; codecs="${[...new Set(ee.codecStrings)].join(", ")}"`);
          return Pe
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ee => "video" === ee.type)),
          hasAudio: this.trackDatas.some((ee => "audio" === ee.type)),
          codecStrings: ee
        })
      }
      getVideoTrackData(ee, Pe, Ne) {
        const Me = this.trackDatas.find((Pe => Pe.track === ee));
        if (Me) return Me;
        (0, qe.ab)(Ne, ee.source._codec), (0, te.P)(Ne), (0, te.P)(Ne.decoderConfig);
        const ye = {
          ...Ne.decoderConfig
        };
        (0, te.P)(void 0 !== ye.codedWidth), (0, te.P)(void 0 !== ye.codedHeight);
        let Ye = !1;
        if ("avc" !== ee.source._codec || ye.description) {
          if ("hevc" === ee.source._codec && !ye.description) {
            if (!Pe) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ee = (0, he.J)(Pe.data);
            if (!ee) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            ye.description = (0, he.pb)(ee), Ye = !0
          }
        } else {
          if (!Pe) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ee = (0, he.F)(Pe.data);
          if (!ee) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          ye.description = (0, he.lb)(ee), Ye = !0
        }
        const le = (0, te.lb)(1 / (ee.metadata.frameRate ?? QN), 1e6).den,
          se = ye.displayAspectWidth,
          Qe = ye.displayAspectHeight,
          xe = void 0 === se || void 0 === Qe ? {
            num: 1,
            den: 1
          } : (0, te.cd)({
            num: se * ye.codedHeight,
            den: Qe * ye.codedWidth
          }),
          Re = "ap4h" === ye.codec || "ap4x" === ye.codec,
          Le = {
            muxer: this,
            track: ee,
            type: "video",
            info: {
              width: ye.codedWidth,
              height: ye.codedHeight,
              pixelAspectRatio: xe,
              decoderConfig: ye,
              requiresAnnexBTransformation: Ye,
              hasAlphaChannel: Re
            },
            timescale: le,
            samples: [],
            sampleQueue: [],
            timestampProcessingQueue: [],
            timeToSampleTable: [],
            compositionTimeOffsetTable: [],
            lastTimescaleUnits: null,
            lastSample: null,
            startTimestampOffset: null,
            finalizedChunks: [],
            currentChunk: null,
            compactlyCodedChunkTable: [],
            closed: !1,
            avgBitrate: ee.source._nominalBitrate ?? ee.metadata.averageBitrate ?? 0,
            maxBitrate: ee.source._nominalBitrate ?? ee.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Le), this.trackDatas.sort(((ee, Pe) => ee.track.id - Pe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Le
      }
      getAudioTrackData(ee, Pe, Ne) {
        const ye = this.trackDatas.find((Pe => Pe.track === ee));
        if (ye) return ye;
        (0, qe.Y)(Ne, ee.source._codec), (0, te.P)(Ne), (0, te.P)(Ne.decoderConfig);
        const Ye = {
          ...Ne.decoderConfig
        };
        let se = !1;
        if ("aac" === ee.source._codec && !Ye.description) {
          if (!Pe) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ee = sN(le.tempFromBytes(Pe.data));
          if (!ee) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ne = Me.e[ee.samplingFrequencyIndex],
            qe = Me.c[ee.channelConfiguration];
          if (void 0 === Ne || void 0 === qe) throw new Error("Invalid ADTS frame header.");
          Ye.description = (0, Me.h)({
            objectType: ee.objectType,
            outputSampleRate: Ne,
            outputNumberOfChannels: qe
          }), se = !0
        }
        if (!Pe) {
          if ("ac3" === ee.source._codec || "eac3" === ee.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ee.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Qe = {
          muxer: this,
          track: ee,
          type: "audio",
          info: {
            numberOfChannels: Ne.decoderConfig.numberOfChannels,
            sampleRate: Ne.decoderConfig.sampleRate,
            decoderConfig: Ye,
            requiresPcmTransformation: !this.isFragmented && qe.m.includes(ee.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: se,
            primingPacket: Pe
          },
          timescale: Ye.sampleRate,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: ee.source._nominalBitrate ?? ee.metadata.averageBitrate ?? 0,
          maxBitrate: ee.source._nominalBitrate ?? ee.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Qe), this.trackDatas.sort(((ee, Pe) => ee.track.id - Pe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Qe
      }
      getSubtitleTrackData(ee, Pe) {
        const Ne = this.trackDatas.find((Pe => Pe.track === ee));
        if (Ne) return Ne;
        (0, qe._)(Pe), (0, te.P)(Pe), (0, te.P)(Pe.config);
        const Me = {
          muxer: this,
          track: ee,
          type: "subtitle",
          info: {
            config: Pe.config
          },
          timescale: 1e3,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: ee.source._nominalBitrate ?? ee.metadata.averageBitrate ?? 0,
          maxBitrate: ee.source._nominalBitrate ?? ee.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Me), this.trackDatas.sort(((ee, Pe) => ee.track.id - Pe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Me
      }
      async addEncodedVideoPacket(ee, Pe, Ne) {
        const Me = await this.mutex.acquire();
        try {
          const Me = this.getVideoTrackData(ee, Pe, Ne);
          let qe = Pe.data;
          if (Me.info.requiresAnnexBTransformation) {
            const ee = [...(0, he.T)(qe)].map((ee => qe.subarray(ee.offset, ee.offset + ee.length)));
            if (0 === ee.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            qe = (0, he.u)(ee, 4)
          }
          this.validateTimestamp(Me.track, Pe.timestamp, "key" === Pe.type);
          const ye = this.createSampleForTrack(Me, qe, Pe.timestamp, Pe.duration, Pe.type);
          await this.registerSample(Me, ye)
        } finally {
          Me()
        }
      }
      async addEncodedAudioPacket(ee, Pe, Ne) {
        const Me = await this.mutex.acquire();
        try {
          const Me = this.getAudioTrackData(ee, Pe, Ne);
          let ye = Pe.data;
          if (Me.info.requiresAdtsStripping) {
            const ee = sN(le.tempFromBytes(ye));
            if (!ee) throw new Error("Expected ADTS frame, didn't get one.");
            const Pe = null === ee.crcCheck ? 7 : 9;
            ye = ye.subarray(Pe)
          }
          this.validateTimestamp(Me.track, Pe.timestamp, "key" === Pe.type);
          let Ye = Pe.timestamp,
            te = Pe.duration;
          if (Me.info.requiresPcmTransformation) {
            const ee = (0, qe.U)(Me.info.decoderConfig.codec).sampleSize * Me.info.numberOfChannels;
            if (te = ye.byteLength / ee / Me.info.sampleRate, null !== Me.info.expectedNextPcmPacketTimestamp) {
              const ee = Ye - Me.info.expectedNextPcmPacketTimestamp;
              if (ee < .01) Ye = Me.info.expectedNextPcmPacketTimestamp;
              else {
                const Pe = await this.padWithSilence(Me, Me.info.expectedNextPcmPacketTimestamp, ee);
                Ye = Me.info.expectedNextPcmPacketTimestamp + Pe
              }
            }
            Me.info.expectedNextPcmPacketTimestamp = Ye + te
          }
          const se = this.createSampleForTrack(Me, ye, Ye, te, Pe.type);
          await this.registerSample(Me, se)
        } finally {
          Me()
        }
      }
      async padWithSilence(ee, Pe, Ne) {
        const Me = RN(Ne, ee.timescale);
        if (Ne = Me / ee.timescale, Me > 0) {
          const {
            sampleSize: ye,
            silentValue: Ye
          } = (0, qe.U)(ee.info.decoderConfig.codec), te = Me * ee.info.numberOfChannels, le = new Uint8Array(ye * te).fill(Ye), se = this.createSampleForTrack(ee, new Uint8Array(le.buffer), Pe, Ne, "key");
          await this.registerSample(ee, se)
        }
        return Ne
      }
      async addSubtitleCue(ee, Pe, Ne) {
        const Me = await this.mutex.acquire();
        try {
          const Me = this.getSubtitleTrackData(ee, Ne);
          this.validateTimestamp(Me.track, Pe.timestamp, !0), "webvtt" === ee.source._codec && (Me.cueQueue.push(Pe), await this.processWebVTTCues(Me, Pe.timestamp))
        } finally {
          Me()
        }
      }
      async processWebVTTCues(ee, Pe) {
        for (; ee.cueQueue.length > 0;) {
          ee.lastCueEndTimestamp ??= Math.min(0, ee.cueQueue[0].timestamp);
          const Ne = new Set([]);
          for (const se of ee.cueQueue)(0, te.P)(se.timestamp <= Pe), (0, te.P)(ee.lastCueEndTimestamp <= se.timestamp + se.duration), Ne.add(Math.max(se.timestamp, ee.lastCueEndTimestamp)), Ne.add(se.timestamp + se.duration);
          const Me = [...Ne].sort(((ee, Pe) => ee - Pe)),
            qe = Me[0],
            ye = Me[1] ?? qe;
          if (Pe < ye) break;
          if (ee.lastCueEndTimestamp < qe) {
            this.auxWriter.seek(0);
            const Pe = GP();
            this.auxBoxWriter.writeBox(Pe);
            const Ne = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Me = this.createSampleForTrack(ee, Ne, ee.lastCueEndTimestamp, qe - ee.lastCueEndTimestamp, "key");
            await this.registerSample(ee, Me), ee.lastCueEndTimestamp = qe
          }
          this.auxWriter.seek(0);
          for (let Pe = 0; Pe < ee.cueQueue.length; Pe++) {
            const Ne = ee.cueQueue[Pe];
            if (Ne.timestamp >= ye) break;
            He.j.lastIndex = 0;
            const Me = He.j.test(Ne.text),
              Ye = Ne.timestamp + Ne.duration;
            let te = ee.cueToSourceId.get(Ne);
            if (void 0 === te && ye < Ye && (te = ee.nextSourceId++, ee.cueToSourceId.set(Ne, te)), Ne.notes) {
              const ee = BP(Ne.notes);
              this.auxBoxWriter.writeBox(ee)
            }
            const le = rP(Ne.text, Me ? qe : null, Ne.identifier ?? null, Ne.settings ?? null, te ?? null);
            this.auxBoxWriter.writeBox(le), Ye === ye && ee.cueQueue.splice(Pe--, 1)
          }
          const Ye = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            le = this.createSampleForTrack(ee, Ye, qe, ye - qe, "key");
          await this.registerSample(ee, le), ee.lastCueEndTimestamp = ye
        }
      }
      createSampleForTrack(ee, Pe, Ne, Me, qe) {
        return {
          timestamp: Ne,
          decodeTimestamp: Ne,
          duration: Me,
          data: Pe,
          size: Pe.byteLength,
          type: qe,
          timescaleUnitsToNextSample: RN(Me, ee.timescale)
        }
      }
      processTimestamps(ee, Pe) {
        if (0 === ee.timestampProcessingQueue.length) return;
        if ("audio" === ee.type && ee.info.requiresPcmTransformation) {
          (0, te.P)(!this.isFragmented), ee.startTimestampOffset ??= ee.timestampProcessingQueue[0].timestamp;
          let Pe = 0;
          for (let Ne = 0; Ne < ee.timestampProcessingQueue.length; Ne++) {
            const Me = ee.timestampProcessingQueue[Ne];
            Pe += RN(Me.duration, ee.timescale)
          }
          if (0 === ee.timeToSampleTable.length) ee.timeToSampleTable.push({
            sampleCount: Pe,
            sampleDelta: 1
          });
          else {
            (0, te.gc)(ee.timeToSampleTable).sampleCount += Pe
          }
          return void(ee.timestampProcessingQueue.length = 0)
        }
        const Ne = ee.timestampProcessingQueue.map((ee => ee.timestamp)).sort(((ee, Pe) => ee - Pe));
        this.isFragmented ? ee.startTimestampOffset ??= Math.min(Ne[0], 0) : ee.startTimestampOffset ??= Ne[0];
        for (let Me = 0; Me < ee.timestampProcessingQueue.length; Me++) {
          const Pe = ee.timestampProcessingQueue[Me];
          Pe.decodeTimestamp = Ne[Me];
          const qe = RN(Pe.timestamp - Pe.decodeTimestamp, ee.timescale),
            ye = RN(Pe.duration, ee.timescale);
          if (null !== ee.lastTimescaleUnits) {
            (0, te.P)(ee.lastSample);
            const Ne = RN(Pe.decodeTimestamp, ee.timescale, !1),
              Me = Math.round(Ne - ee.lastTimescaleUnits);
            if ((0, te.P)(Me >= 0), ee.lastTimescaleUnits += Me, ee.lastSample.timescaleUnitsToNextSample = Me, !this.isFragmented) {
              let Pe = (0, te.gc)(ee.timeToSampleTable);
              if ((0, te.P)(Pe), 1 === Pe.sampleCount) {
                Pe.sampleDelta = Me;
                const Ne = ee.timeToSampleTable[ee.timeToSampleTable.length - 2];
                Ne && Ne.sampleDelta === Me && (Ne.sampleCount++, ee.timeToSampleTable.pop(), Pe = Ne)
              } else Pe.sampleDelta !== Me && (Pe.sampleCount--, ee.timeToSampleTable.push(Pe = {
                sampleCount: 1,
                sampleDelta: Me
              }));
              Pe.sampleDelta === ye ? Pe.sampleCount++ : ee.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: ye
              });
              const Ne = (0, te.gc)(ee.compositionTimeOffsetTable);
              (0, te.P)(Ne), Ne.sampleCompositionTimeOffset === qe ? Ne.sampleCount++ : ee.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: qe
              })
            }
          } else ee.lastTimescaleUnits = RN(Pe.decodeTimestamp, ee.timescale, !1), this.isFragmented || (ee.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: ye
          }), ee.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: qe
          }));
          ee.lastSample = Pe
        }
        if (ee.timestampProcessingQueue.length = 0, (0, te.P)(ee.lastSample), (0, te.P)(null !== ee.lastTimescaleUnits), void 0 !== Pe && 0 === ee.lastSample.timescaleUnitsToNextSample) {
          (0, te.P)("key" === Pe.type);
          const Ne = RN(Pe.timestamp, ee.timescale, !1),
            Me = Math.round(Ne - ee.lastTimescaleUnits);
          ee.lastSample.timescaleUnitsToNextSample = Me
        }
      }
      async registerSample(ee, Pe) {
        "key" === Pe.type && this.processTimestamps(ee, Pe), ee.timestampProcessingQueue.push(Pe), this.isFragmented ? (ee.sampleQueue.push(Pe), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ee, Pe) : await this.addSampleToTrack(ee, Pe)
      }
      async addSampleToTrack(ee, Pe) {
        if (!this.isFragmented && (ee.samples.push(Pe), "reserve" === this.fastStart)) {
          const Pe = ee.track.metadata.maximumPacketCount;
          if ((0, te.P)(void 0 !== Pe), ee.samples.length > Pe) throw new Error(`Track #${ee.track.id} has already reached the maximum packet count (${Pe}). Either add less packets or increase the maximum packet count.`)
        }
        let Ne = !1;
        if (ee.currentChunk) {
          ee.currentChunk.startTimestamp = Math.min(ee.currentChunk.startTimestamp, Pe.timestamp);
          const Me = Pe.timestamp - ee.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const qe = this.trackDatas.every((Ne => {
              if (ee === Ne) return "key" === Pe.type;
              const Me = Ne.sampleQueue[0];
              return Me ? "key" === Me.type : Ne.closed
            }));
            Me >= this.minimumFragmentDuration && qe && Pe.timestamp > this.maxWrittenTimestamp && (Ne = !0, await this.finalizeFragment())
          } else Ne = Me >= .5
        } else Ne = !0;
        Ne && (ee.currentChunk && await this.finalizeCurrentChunk(ee), ee.currentChunk = {
          startTimestamp: Pe.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, te.P)(ee.currentChunk), ee.currentChunk.samples.push(Pe), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Pe.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Pe.timestamp + Pe.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Pe.timestamp))
      }
      async finalizeCurrentChunk(ee) {
        if ((0, te.P)(!this.isFragmented), (0, te.P)(this.writer), !ee.currentChunk) return;
        ee.finalizedChunks.push(ee.currentChunk), this.finalizedChunks.push(ee.currentChunk);
        let Pe = ee.currentChunk.samples.length;
        if ("audio" === ee.type && ee.info.requiresPcmTransformation && (Pe = ee.currentChunk.samples.reduce(((Pe, Ne) => Pe + RN(Ne.duration, ee.timescale)), 0)), 0 !== ee.compactlyCodedChunkTable.length && (0, te.gc)(ee.compactlyCodedChunkTable).samplesPerChunk === Pe || ee.compactlyCodedChunkTable.push({
            firstChunk: ee.finalizedChunks.length,
            samplesPerChunk: Pe
          }), "in-memory" !== this.fastStart) {
          ee.currentChunk.offset = this.writer.getPos();
          for (const Pe of ee.currentChunk.samples)(0, te.P)(Pe.data), this.writer.write(Pe.data), Pe.data = null;
          await this.writer.flush()
        } else ee.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, te.P)(this.isFragmented), ee || this.allTracksAreKnown()) ee: for (;;) {
          let Pe = null,
            Ne = 1 / 0;
          for (const qe of this.trackDatas) {
            if (!ee && 0 === qe.sampleQueue.length && !qe.closed) break ee;
            qe.sampleQueue.length > 0 && qe.sampleQueue[0].timestamp < Ne && (Pe = qe, Ne = qe.sampleQueue[0].timestamp)
          }
          if (!Pe) break;
          const Me = Pe.sampleQueue.shift();
          await this.addSampleToTrack(Pe, Me)
        }
      }
      async finalizeFragment() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, te.P)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ee = this.initBoxWriter ?? this.boxWriter;
          (0, te.P)(ee), this.formatOptions.onMoov && ee.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Pe = Ge(this);
          if (ee.writeBox(Pe), this.formatOptions.onMoov) {
            const {
              data: Pe,
              start: Ne
            } = ee.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Pe, Ne)
          }
          if (this.isCmaf) {
            (0, te.P)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new de(this.writer);
            const ee = this.boxWriter.measureBox(Te()),
              Pe = this.boxWriter.measureBox(oe(this, 0));
            this.segmentHeaderSize = ee + Pe, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, te.P)(this.writer), (0, te.P)(this.boxWriter);
        const Pe = this.trackDatas.filter((ee => ee.currentChunk));
        if (0 === Pe.length) return void(ee && await this.writer.flush());
        const Ne = this.nextFragmentNumber++,
          Me = pP(Ne, Pe),
          qe = this.writer.getPos(),
          ye = qe + this.boxWriter.measureBox(Me);
        let Ye = ye + 8,
          le = 1 / 0;
        for (let Le = 0; Le < Pe.length; Le++) {
          const ee = Pe[Le];
          (0, te.P)(ee.currentChunk), (0, te.P)(null !== ee.startTimestampOffset), ee.currentChunk.offset = Ye, ee.currentChunk.moofOffset = qe, ee.currentChunk.trafIndex = Le, ee.currentChunk.startTimestamp -= ee.startTimestampOffset;
          for (const Pe of ee.currentChunk.samples) Ye += Pe.size, Pe.timestamp -= ee.startTimestampOffset, Pe.decodeTimestamp -= ee.startTimestampOffset;
          le = Math.min(le, ee.currentChunk.startTimestamp)
        }
        const se = Ye - ye,
          Qe = se >= 2 ** 32;
        if (Qe)
          for (const te of Pe) te.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const xe = pP(Ne, Pe);
        if (this.boxWriter.writeBox(xe), this.formatOptions.onMoof) {
          const {
            data: ee,
            start: Pe
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ee, Pe, le)
        }(0, te.P)(this.writer.getPos() === ye), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Re = ge(Qe);
        Re.size = se, this.boxWriter.writeBox(Re), this.writer.seek(ye + (Qe ? 16 : 8));
        for (const te of Pe)
          for (const ee of te.currentChunk.samples) this.writer.write(ee.data), ee.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ee,
            start: Pe
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ee, Pe)
        }
        for (const te of Pe) te.finalizedChunks.push(te.currentChunk), this.finalizedChunks.push(te.currentChunk), te.currentChunk = null;
        ee && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ee, Pe) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ee, Pe)) : ee.sampleQueue.push(Pe)
      }
      async createFastStartReserveMdat() {
        (0, te.P)(this.writer), (0, te.P)(this.boxWriter), this.ensureOneEnabledTrack();
        const ee = Ge(this),
          Pe = this.boxWriter.measureBox(ee) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, te.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Pe), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ge(!0), this.boxWriter.writeBox(this.mdat);
        for (const Ne of this.trackDatas) {
          for (const ee of Ne.sampleQueue) await this.addSampleToTrack(Ne, ee);
          Ne.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, te.P)("reserve" === this.fastStart);
        let ee = 0;
        for (const Pe of this.trackDatas) {
          const Ne = Pe.track.metadata.maximumPacketCount;
          (0, te.P)(void 0 !== Ne), ee += 8 * Math.ceil(2 / 3 * Ne), ee += 4 * Ne, ee += 8 * Math.ceil(2 / 3 * Ne), ee += 12 * Math.ceil(2 / 3 * Ne), ee += 4 * Ne, ee += 8 * Ne
        }
        return ee
      }
      async onTrackClose(ee) {
        const Pe = await this.mutex.acquire(),
          Ne = this.trackDatas.find((Pe => Pe.track === ee));
        Ne && (Ne.closed = !0, "subtitle" === Ne.type && "webvtt" === ee.source._codec && await this.processWebVTTCues(Ne, 1 / 0), this.processTimestamps(Ne)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Pe()
      }
      ensureOneEnabledTrack() {
        for (const ee of ["video", "audio", "subtitle"]) {
          const Pe = this.trackDatas.filter((Pe => Pe.type === ee));
          if (0 === Pe.length) continue;
          if (!Pe.some((ee => !1 !== ee.track.metadata.disposition?.default))) {
            const ee = Pe[0];
            ee.track.metadata.disposition = {
              ...ee.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, te.P)(this.isFragmented);
        const ee = await this.mutex.acquire();
        try {
          for (const ee of this.trackDatas) "subtitle" === ee.type && "webvtt" === ee.track.source._codec && await this.processWebVTTCues(ee, 1 / 0), this.processTimestamps(ee);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ee()
        }
      }
      async finalize() {
        const ee = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Ne of this.trackDatas) Ne.closed = !0, "subtitle" === Ne.type && "webvtt" === Ne.track.source._codec && await this.processWebVTTCues(Ne, 1 / 0), this.processTimestamps(Ne);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Ne of this.trackDatas) {
            await this.finalizeCurrentChunk(Ne);
            const ee = LN(Ne);
            if (ee > 0) {
              let Pe = 0;
              for (const ee of Ne.samples) Pe += ee.size;
              Ne.avgBitrate = Math.round(8 * Pe / ee)
            } else Ne.avgBitrate = 0;
            let Pe = 0,
              Me = 0,
              qe = 0;
            for (let ye = 0; ye < Ne.samples.length; ye++) {
              const ee = Ne.samples[ye];
              for (Me += ee.size; ee.decodeTimestamp - Ne.samples[Pe].decodeTimestamp >= 1;) Me -= Ne.samples[Pe].size, Pe++;
              qe = Math.max(qe, Me)
            }
            if (Ne.maxBitrate = 8 * qe, null !== Ne.startTimestampOffset)
              for (let ye = 0; ye < Ne.samples.length; ye++) {
                const ee = Ne.samples[ye];
                ee.timestamp -= Ne.startTimestampOffset, ee.decodeTimestamp -= Ne.startTimestampOffset
              }
          }
        if ((0, te.P)(this.writer), (0, te.P)(this.boxWriter), "in-memory" === this.fastStart) {
          let ee;
          this.mdat = ge(!1);
          for (let Ne = 0; Ne < 2; Ne++) {
            const Pe = Ge(this),
              Ne = this.boxWriter.measureBox(Pe);
            ee = this.boxWriter.measureBox(this.mdat);
            let Me = this.writer.getPos() + Ne + ee;
            for (const qe of this.finalizedChunks) {
              qe.offset = Me;
              for (const {
                  data: Pe
                }
                of qe.samples)(0, te.P)(Pe), Me += Pe.byteLength, ee += Pe.byteLength
            }
            if (Me < 2 ** 32) break;
            ee >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Pe = Ge(this);
          if (this.boxWriter.writeBox(Pe), this.formatOptions.onMoov) {
            const {
              data: ee,
              start: Pe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ee, Pe)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ee, this.boxWriter.writeBox(this.mdat);
          for (const Ne of this.finalizedChunks)
            for (const ee of Ne.samples)(0, te.P)(ee.data), this.writer.write(ee.data), ee.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ee,
              start: Pe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ee, Pe)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ee = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Te()), this.boxWriter.writeBox(oe(this, ee))
          } else {
            const ee = this.writer.getPos(),
              Ne = (Pe = this.trackDatas, we("mfra", void 0, [...Pe.map(oP), gP()]));
            this.boxWriter.writeBox(Ne);
            const Me = this.writer.getPos() - ee;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Me)
          }
        else {
          (0, te.P)(this.mdat);
          const ee = this.boxWriter.offsets.get(this.mdat);
          (0, te.P)(void 0 !== ee);
          const Pe = this.writer.getPos() - ee;
          if (this.mdat.size = Pe, this.mdat.largeSize = Pe >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ee,
              start: Pe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ee, Pe)
          }
          const Ne = Ge(this);
          if ("reserve" === this.fastStart) {
            (0, te.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ne);
            const ee = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ee
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ne);
          if (this.formatOptions.onMoov) {
            const {
              data: ee,
              start: Pe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ee, Pe)
          }
        }
        var Pe;
        ee()
      }
    }
    class hN {
      constructor(ee) {
        this.value = ee
      }
    }
    class uN {
      constructor(ee) {
        this.value = ee
      }
    }
    class HN {
      constructor(ee) {
        this.value = ee
      }
    }
    class XN {
      constructor(ee) {
        this.value = ee
      }
    }
    var dN;
    ! function(ee) {
      ee[ee.EBML = 440786851] = "EBML", ee[ee.EBMLVersion = 17030] = "EBMLVersion", ee[ee.EBMLReadVersion = 17143] = "EBMLReadVersion", ee[ee.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ee[ee.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ee[ee.DocType = 17026] = "DocType", ee[ee.DocTypeVersion = 17031] = "DocTypeVersion", ee[ee.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ee[ee.Void = 236] = "Void", ee[ee.Segment = 408125543] = "Segment", ee[ee.SeekHead = 290298740] = "SeekHead", ee[ee.Seek = 19899] = "Seek", ee[ee.SeekID = 21419] = "SeekID", ee[ee.SeekPosition = 21420] = "SeekPosition", ee[ee.Duration = 17545] = "Duration", ee[ee.Info = 357149030] = "Info", ee[ee.TimestampScale = 2807729] = "TimestampScale", ee[ee.MuxingApp = 19840] = "MuxingApp", ee[ee.WritingApp = 22337] = "WritingApp", ee[ee.Tracks = 374648427] = "Tracks", ee[ee.TrackEntry = 174] = "TrackEntry", ee[ee.TrackNumber = 215] = "TrackNumber", ee[ee.TrackUID = 29637] = "TrackUID", ee[ee.TrackType = 131] = "TrackType", ee[ee.FlagEnabled = 185] = "FlagEnabled", ee[ee.FlagDefault = 136] = "FlagDefault", ee[ee.FlagForced = 21930] = "FlagForced", ee[ee.FlagOriginal = 21934] = "FlagOriginal", ee[ee.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ee[ee.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ee[ee.FlagCommentary = 21935] = "FlagCommentary", ee[ee.FlagLacing = 156] = "FlagLacing", ee[ee.Name = 21358] = "Name", ee[ee.Language = 2274716] = "Language", ee[ee.LanguageBCP47 = 2274717] = "LanguageBCP47", ee[ee.CodecID = 134] = "CodecID", ee[ee.CodecPrivate = 25506] = "CodecPrivate", ee[ee.CodecDelay = 22186] = "CodecDelay", ee[ee.SeekPreRoll = 22203] = "SeekPreRoll", ee[ee.DefaultDuration = 2352003] = "DefaultDuration", ee[ee.Video = 224] = "Video", ee[ee.PixelWidth = 176] = "PixelWidth", ee[ee.PixelHeight = 186] = "PixelHeight", ee[ee.DisplayWidth = 21680] = "DisplayWidth", ee[ee.DisplayHeight = 21690] = "DisplayHeight", ee[ee.DisplayUnit = 21682] = "DisplayUnit", ee[ee.AlphaMode = 21440] = "AlphaMode", ee[ee.Audio = 225] = "Audio", ee[ee.SamplingFrequency = 181] = "SamplingFrequency", ee[ee.Channels = 159] = "Channels", ee[ee.BitDepth = 25188] = "BitDepth", ee[ee.SimpleBlock = 163] = "SimpleBlock", ee[ee.BlockGroup = 160] = "BlockGroup", ee[ee.Block = 161] = "Block", ee[ee.BlockAdditions = 30113] = "BlockAdditions", ee[ee.BlockMore = 166] = "BlockMore", ee[ee.BlockAdditional = 165] = "BlockAdditional", ee[ee.BlockAddID = 238] = "BlockAddID", ee[ee.BlockDuration = 155] = "BlockDuration", ee[ee.ReferenceBlock = 251] = "ReferenceBlock", ee[ee.Cluster = 524531317] = "Cluster", ee[ee.Timestamp = 231] = "Timestamp", ee[ee.Cues = 475249515] = "Cues", ee[ee.CuePoint = 187] = "CuePoint", ee[ee.CueTime = 179] = "CueTime", ee[ee.CueTrackPositions = 183] = "CueTrackPositions", ee[ee.CueTrack = 247] = "CueTrack", ee[ee.CueClusterPosition = 241] = "CueClusterPosition", ee[ee.Colour = 21936] = "Colour", ee[ee.MatrixCoefficients = 21937] = "MatrixCoefficients", ee[ee.TransferCharacteristics = 21946] = "TransferCharacteristics", ee[ee.Primaries = 21947] = "Primaries", ee[ee.Range = 21945] = "Range", ee[ee.Projection = 30320] = "Projection", ee[ee.ProjectionType = 30321] = "ProjectionType", ee[ee.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ee[ee.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ee[ee.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ee[ee.Attachments = 423732329] = "Attachments", ee[ee.AttachedFile = 24999] = "AttachedFile", ee[ee.FileDescription = 18046] = "FileDescription", ee[ee.FileName = 18030] = "FileName", ee[ee.FileMediaType = 18016] = "FileMediaType", ee[ee.FileData = 18012] = "FileData", ee[ee.FileUID = 18094] = "FileUID", ee[ee.Chapters = 272869232] = "Chapters", ee[ee.Tags = 307544935] = "Tags", ee[ee.Tag = 29555] = "Tag", ee[ee.Targets = 25536] = "Targets", ee[ee.TargetTypeValue = 26826] = "TargetTypeValue", ee[ee.TargetType = 25546] = "TargetType", ee[ee.TagTrackUID = 25541] = "TagTrackUID", ee[ee.TagEditionUID = 25545] = "TagEditionUID", ee[ee.TagChapterUID = 25540] = "TagChapterUID", ee[ee.TagAttachmentUID = 25542] = "TagAttachmentUID", ee[ee.SimpleTag = 26568] = "SimpleTag", ee[ee.TagName = 17827] = "TagName", ee[ee.TagLanguage = 17530] = "TagLanguage", ee[ee.TagString = 17543] = "TagString", ee[ee.TagBinary = 17541] = "TagBinary", ee[ee.ContentEncodings = 28032] = "ContentEncodings", ee[ee.ContentEncoding = 25152] = "ContentEncoding", ee[ee.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ee[ee.ContentEncodingScope = 20530] = "ContentEncodingScope", ee[ee.ContentCompression = 20532] = "ContentCompression", ee[ee.ContentCompAlgo = 16980] = "ContentCompAlgo", ee[ee.ContentCompSettings = 16981] = "ContentCompSettings", ee[ee.ContentEncryption = 20533] = "ContentEncryption"
    }(dN || (dN = {}));
    dN.EBML, dN.Segment, dN.SeekHead, dN.Info, dN.Cluster, dN.Tracks, dN.Cues, dN.Attachments, dN.Chapters, dN.Tags;
    const VN = ee => ee < 256 ? 1 : ee < 65536 ? 2 : ee < 1 << 24 ? 3 : ee < 2 ** 32 ? 4 : ee < 2 ** 40 ? 5 : 6,
      FN = ee => ee < 256n ? 1 : ee < 65536n ? 2 : ee < 1n << 24n ? 3 : ee < 1n << 32n ? 4 : ee < 1n << 40n ? 5 : ee < 1n << 48n ? 6 : ee < 1n << 56n ? 7 : 8,
      SN = ee => ee >= -64 && ee < 64 ? 1 : ee >= -8192 && ee < 8192 ? 2 : ee >= -1048576 && ee < 1 << 20 ? 3 : ee >= -(1 << 27) && ee < 1 << 27 ? 4 : ee >= -(2 ** 34) && ee < 2 ** 34 ? 5 : 6;
    class ZN {
      constructor(ee) {
        this.writer = ee, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ee) {
        this.helperView.setUint8(0, ee), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ee) {
        this.helperView.setFloat32(0, ee, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ee) {
        this.helperView.setFloat64(0, ee, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN(ee),
          Ne = 0;
        switch (Pe) {
          case 6:
            this.helperView.setUint8(Ne++, ee / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Ne++, ee / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Ne++, ee >> 24);
          case 3:
            this.helperView.setUint8(Ne++, ee >> 16);
          case 2:
            this.helperView.setUint8(Ne++, ee >> 8);
          case 1:
            this.helperView.setUint8(Ne++, ee);
            break;
          default:
            throw new Error("Bad unsigned int size " + Pe)
        }
        this.writer.write(this.helper.subarray(0, Ne))
      }
      writeUnsignedBigInt(ee) {
        let Pe = 0;
        for (let Ne = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FN(ee)) - 1; Ne >= 0; Ne--) this.helperView.setUint8(Pe++, Number(ee >> BigInt(8 * Ne) & 0xffn));
        this.writer.write(this.helper.subarray(0, Pe))
      }
      writeSignedInt(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SN(ee);
        ee < 0 && (ee += 2 ** (8 * Pe)), this.writeUnsignedInt(ee, Pe)
      }
      writeVarInt(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ee => {
            if (ee < 127) return 1;
            if (ee < 16383) return 2;
            if (ee < 2097151) return 3;
            if (ee < 268435455) return 4;
            if (ee < 2 ** 35 - 1) return 5;
            if (ee < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ee)
          })(ee),
          Ne = 0;
        switch (Pe) {
          case 1:
            this.helperView.setUint8(Ne++, 128 | ee);
            break;
          case 2:
            this.helperView.setUint8(Ne++, 64 | ee >> 8), this.helperView.setUint8(Ne++, ee);
            break;
          case 3:
            this.helperView.setUint8(Ne++, 32 | ee >> 16), this.helperView.setUint8(Ne++, ee >> 8), this.helperView.setUint8(Ne++, ee);
            break;
          case 4:
            this.helperView.setUint8(Ne++, 16 | ee >> 24), this.helperView.setUint8(Ne++, ee >> 16), this.helperView.setUint8(Ne++, ee >> 8), this.helperView.setUint8(Ne++, ee);
            break;
          case 5:
            this.helperView.setUint8(Ne++, 8 | ee / 2 ** 32 & 7), this.helperView.setUint8(Ne++, ee >> 24), this.helperView.setUint8(Ne++, ee >> 16), this.helperView.setUint8(Ne++, ee >> 8), this.helperView.setUint8(Ne++, ee);
            break;
          case 6:
            this.helperView.setUint8(Ne++, 4 | ee / 2 ** 40 & 3), this.helperView.setUint8(Ne++, ee / 2 ** 32 | 0), this.helperView.setUint8(Ne++, ee >> 24), this.helperView.setUint8(Ne++, ee >> 16), this.helperView.setUint8(Ne++, ee >> 8), this.helperView.setUint8(Ne++, ee);
            break;
          default:
            throw new Error("Bad EBML varint size " + Pe)
        }
        this.writer.write(this.helper.subarray(0, Ne))
      }
      writeAsciiString(ee) {
        this.writer.write(new Uint8Array(ee.split("").map((ee => ee.charCodeAt(0)))))
      }
      writeEBML(ee) {
        if (null !== ee)
          if (ee instanceof Uint8Array) this.writer.write(ee);
          else if (Array.isArray(ee))
          for (const Pe of ee) this.writeEBML(Pe);
        else if (this.offsets.set(ee, this.writer.getPos()), this.writeUnsignedInt(ee.id), Array.isArray(ee.data)) {
          const Pe = this.writer.getPos(),
            Ne = -1 === ee.size ? 1 : ee.size ?? 4; - 1 === ee.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Ne);
          const Me = this.writer.getPos();
          if (this.dataOffsets.set(ee, Me), this.writeEBML(ee.data), -1 !== ee.size) {
            const ee = this.writer.getPos() - Me,
              qe = this.writer.getPos();
            this.writer.seek(Pe), this.writeVarInt(ee, Ne), this.writer.seek(qe)
          }
        } else if ("number" === typeof ee.data) {
          const Pe = ee.size ?? VN(ee.data);
          this.writeVarInt(Pe), this.writeUnsignedInt(ee.data, Pe)
        } else if ("bigint" === typeof ee.data) {
          const Pe = ee.size ?? FN(ee.data);
          this.writeVarInt(Pe), this.writeUnsignedBigInt(ee.data, Pe)
        } else if ("string" === typeof ee.data) this.writeVarInt(ee.data.length), this.writeAsciiString(ee.data);
        else if (ee.data instanceof Uint8Array) this.writeVarInt(ee.data.byteLength, ee.size), this.writer.write(ee.data);
        else if (ee.data instanceof hN) this.writeVarInt(4), this.writeFloat32(ee.data.value);
        else if (ee.data instanceof uN) this.writeVarInt(8), this.writeFloat64(ee.data.value);
        else if (ee.data instanceof HN) {
          const Pe = ee.size ?? SN(ee.data.value);
          this.writeVarInt(Pe), this.writeSignedInt(ee.data.value, Pe)
        } else if (ee.data instanceof XN) {
          const Pe = te.jd.encode(ee.data.value);
          this.writeVarInt(Pe.length), this.writer.write(Pe)
        } else(0, te.L)(ee.data)
      }
    }
    const jN = {
      avc: "V_MPEG4/ISO/AVC",
      hevc: "V_MPEGH/ISO/HEVC",
      vp8: "V_VP8",
      vp9: "V_VP9",
      av1: "V_AV1",
      prores: "V_PRORES",
      aac: "A_AAC",
      mp3: "A_MPEG/L3",
      opus: "A_OPUS",
      vorbis: "A_VORBIS",
      flac: "A_FLAC",
      ac3: "A_AC3",
      eac3: "A_EAC3",
      dts: "A_DTS",
      "pcm-u8": "A_PCM/INT/LIT",
      "pcm-s16": "A_PCM/INT/LIT",
      "pcm-s16be": "A_PCM/INT/BIG",
      "pcm-s24": "A_PCM/INT/LIT",
      "pcm-s24be": "A_PCM/INT/BIG",
      "pcm-s32": "A_PCM/INT/LIT",
      "pcm-s32be": "A_PCM/INT/BIG",
      "pcm-f32": "A_PCM/FLOAT/IEEE",
      "pcm-f64": "A_PCM/FLOAT/IEEE",
      webvtt: "S_TEXT/WEBVTT"
    };
    const KN = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class zN extends me {
      constructor(ee, Pe) {
        super(ee), this.trackDatas = [], this.allTracksKnown = (0, te.Cc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Pe
      }
      async start() {
        const ee = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new ZN(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Pe of this.output.tracks) Pe.isVideoTrack() && Pe.metadata.decoderConfig ? this.getVideoTrackData(Pe, Pe.metadata.primingPacket ?? null, {
          decoderConfig: Pe.metadata.decoderConfig
        }) : Pe.isAudioTrack() && Pe.metadata.decoderConfig && this.getAudioTrackData(Pe, Pe.metadata.primingPacket ?? null, {
          decoderConfig: Pe.metadata.decoderConfig
        });
        ee()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ee = {
          id: dN.EBML,
          data: [{
            id: dN.EBMLVersion,
            data: 1
          }, {
            id: dN.EBMLReadVersion,
            data: 1
          }, {
            id: dN.EBMLMaxIDLength,
            data: 4
          }, {
            id: dN.EBMLMaxSizeLength,
            data: 8
          }, {
            id: dN.DocType,
            data: this.format instanceof TN ? "webm" : "matroska"
          }, {
            id: dN.DocTypeVersion,
            data: 4
          }, {
            id: dN.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ee), this.format._options.onEbmlHeader) {
          const {
            data: ee,
            start: Pe
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ee, Pe)
        }
      }
      maybeCreateSeekHead(ee) {
        if (this.format._options.appendOnly) return;
        const Pe = new Uint8Array([28, 83, 187, 107]),
          Ne = new Uint8Array([21, 73, 169, 102]),
          Me = new Uint8Array([22, 84, 174, 107]),
          qe = new Uint8Array([25, 65, 164, 105]),
          ye = new Uint8Array([18, 84, 195, 103]),
          Ye = {
            id: dN.SeekHead,
            data: [{
              id: dN.Seek,
              data: [{
                id: dN.SeekID,
                data: Ne
              }, {
                id: dN.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: dN.Seek,
              data: [{
                id: dN.SeekID,
                data: Me
              }, {
                id: dN.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: dN.Seek,
              data: [{
                id: dN.SeekID,
                data: qe
              }, {
                id: dN.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: dN.Seek,
              data: [{
                id: dN.SeekID,
                data: ye
              }, {
                id: dN.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: dN.Seek,
              data: [{
                id: dN.SeekID,
                data: Pe
              }, {
                id: dN.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Ye
      }
      createSegmentInfo() {
        const ee = {
          id: dN.Duration,
          data: new uN(0)
        };
        this.segmentDuration = ee;
        const Pe = {
          id: dN.Info,
          data: [{
            id: dN.TimestampScale,
            data: 1e6
          }, {
            id: dN.MuxingApp,
            data: Xe.d
          }, {
            id: dN.WritingApp,
            data: Xe.d
          }, this.format._options.appendOnly ? null : ee]
        };
        this.segmentInfo = Pe
      }
      createTracks() {
        const ee = {
          id: dN.Tracks,
          data: []
        };
        this.tracksElement = ee;
        for (const Pe of this.trackDatas) {
          let Ne = jN[Pe.track.source._codec];
          (0, te.P)(Ne), "audio" === Pe.type && "dts" === Pe.track.source._codec && ("dtse" === Pe.info.decoderConfig.codec ? Ne = "A_DTS/EXPRESS" : "dtsl" === Pe.info.decoderConfig.codec && (Ne = "A_DTS/LOSSLESS"));
          let Me = 0;
          if ("audio" === Pe.type && "opus" === Pe.track.source._codec) {
            Me = 8e7;
            const ee = Pe.info.decoderConfig.description;
            if (ee) {
              const Pe = (0, te.ud)(ee),
                Ne = (0, he.jb)(Pe);
              Me = Math.round(Ne.preSkip / qe.k * 1e9)
            }
          }
          ee.data.push({
            id: dN.TrackEntry,
            data: [{
              id: dN.TrackNumber,
              data: Pe.track.id
            }, {
              id: dN.TrackUID,
              data: Pe.track.id
            }, {
              id: dN.TrackType,
              data: KN[Pe.type]
            }, !1 === Pe.track.metadata.disposition?.default ? {
              id: dN.FlagDefault,
              data: 0
            } : null, Pe.track.metadata.disposition?.forced ? {
              id: dN.FlagForced,
              data: 1
            } : null, Pe.track.metadata.disposition?.hearingImpaired ? {
              id: dN.FlagHearingImpaired,
              data: 1
            } : null, Pe.track.metadata.disposition?.visuallyImpaired ? {
              id: dN.FlagVisualImpaired,
              data: 1
            } : null, Pe.track.metadata.disposition?.original ? {
              id: dN.FlagOriginal,
              data: 1
            } : null, Pe.track.metadata.disposition?.commentary ? {
              id: dN.FlagCommentary,
              data: 1
            } : null, {
              id: dN.FlagLacing,
              data: 0
            }, {
              id: dN.Language,
              data: Pe.track.metadata.languageCode ?? te.A
            }, {
              id: dN.CodecID,
              data: Ne
            }, Pe.codecPrivate ? {
              id: dN.CodecPrivate,
              data: (0, te.ud)(Pe.codecPrivate)
            } : null, Me > 0 ? {
              id: dN.SeekPreRoll,
              data: Me
            } : null, void 0 !== Pe.track.metadata.name ? {
              id: dN.Name,
              data: new XN(Pe.track.metadata.name)
            } : null, "video" === Pe.type ? this.videoSpecificTrackInfo(Pe) : null, "audio" === Pe.type ? this.audioSpecificTrackInfo(Pe) : null, "subtitle" === Pe.type ? this.subtitleSpecificTrackInfo(Pe) : null]
          })
        }
      }
      videoSpecificTrackInfo(ee) {
        const {
          frameRate: Pe,
          transformationMatrix: Ne
        } = ee.track.metadata, Me = [Pe ? {
          id: dN.DefaultDuration,
          data: 1e9 / Pe
        } : null];
        let qe, ye, Ye;
        if (Ne) {
          qe = (0, te.ob)(Ne);
          const ee = (0, te.vc)((0, te.Nc)(-qe), Ne);
          ye = Math.sign(ee[0]), Ye = Math.sign(ee[4]), -1 === Ye && (Ye = 1, ye = -ye, qe = (0, te.wc)(qe + 180))
        } else qe = ee.track.metadata.rotation ?? 0, ye = ee.track.metadata.flip ? -1 : 1, Ye = 1;
        const le = qe ? (0, te.wc)(-1 === ye ? qe : -qe) : 0,
          se = Math.round(Math.acos(ye) * te.u),
          Qe = Math.round(Math.acos(Ye) * te.u),
          xe = !!ee.info.aspectRatio && ee.info.aspectRatio.num * ee.info.height !== ee.info.aspectRatio.den * ee.info.width,
          Re = ee.info.decoderConfig.colorSpace,
          Le = {
            id: dN.Video,
            data: [{
              id: dN.PixelWidth,
              data: ee.info.width
            }, {
              id: dN.PixelHeight,
              data: ee.info.height
            }, xe ? {
              id: dN.DisplayWidth,
              data: ee.info.aspectRatio.num
            } : null, xe ? {
              id: dN.DisplayHeight,
              data: ee.info.aspectRatio.den
            } : null, xe ? {
              id: dN.DisplayUnit,
              data: 3
            } : null, ee.info.alphaMode ? {
              id: dN.AlphaMode,
              data: 1
            } : null, (0, te.fb)(Re) ? null : {
              id: dN.Colour,
              data: [{
                id: dN.MatrixCoefficients,
                data: null != Re?.matrix ? te.r[Re.matrix] : 2
              }, {
                id: dN.TransferCharacteristics,
                data: null != Re?.transfer ? te.x[Re.transfer] : 2
              }, {
                id: dN.Primaries,
                data: null != Re?.primaries ? te.f[Re.primaries] : 2
              }, {
                id: dN.Range,
                data: null != Re?.fullRange ? Re.fullRange ? 2 : 1 : 0
              }]
            }, le || se || Qe ? {
              id: dN.Projection,
              data: [{
                id: dN.ProjectionType,
                data: 0
              }, se ? {
                id: dN.ProjectionPoseYaw,
                data: new hN(se)
              } : null, Qe ? {
                id: dN.ProjectionPosePitch,
                data: new hN(Qe)
              } : null, le ? {
                id: dN.ProjectionPoseRoll,
                data: new hN((le + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Me.push(Le), Me
      }
      audioSpecificTrackInfo(ee) {
        const Pe = qe.m.includes(ee.track.source._codec) ? (0, qe.U)(ee.track.source._codec) : null;
        return [{
          id: dN.Audio,
          data: [{
            id: dN.SamplingFrequency,
            data: new hN(ee.info.sampleRate)
          }, {
            id: dN.Channels,
            data: ee.info.numberOfChannels
          }, Pe ? {
            id: dN.BitDepth,
            data: 8 * Pe.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ee) {
        return []
      }
      maybeCreateTags() {
        const ee = [],
          Pe = (Pe, Ne) => {
            ee.push({
              id: dN.SimpleTag,
              data: [{
                id: dN.TagName,
                data: new XN(Pe)
              }, "string" === typeof Ne ? {
                id: dN.TagString,
                data: new XN(Ne)
              } : {
                id: dN.TagBinary,
                data: Ne
              }]
            })
          },
          Ne = this.output._metadataTags,
          Me = new Set;
        for (const {
            key: qe,
            value: ye
          }
          of(0, te.fc)(Ne)) switch (qe) {
          case "title":
            Pe("TITLE", ye), Me.add("TITLE");
            break;
          case "description":
            Pe("DESCRIPTION", ye), Me.add("DESCRIPTION");
            break;
          case "artist":
            Pe("ARTIST", ye), Me.add("ARTIST");
            break;
          case "album":
            Pe("ALBUM", ye), Me.add("ALBUM");
            break;
          case "albumArtist":
            Pe("ALBUM_ARTIST", ye), Me.add("ALBUM_ARTIST");
            break;
          case "genre":
            Pe("GENRE", ye), Me.add("GENRE");
            break;
          case "beatsPerMinute":
            Pe("BPM", ye.toString()), Me.add("BPM");
            break;
          case "comment":
            Pe("COMMENT", ye), Me.add("COMMENT");
            break;
          case "lyrics":
            Pe("LYRICS", ye), Me.add("LYRICS");
            break;
          case "date":
            Pe("DATE", ye.toISOString().slice(0, 10)), Me.add("DATE");
            break;
          case "trackNumber":
            Pe("PART_NUMBER", void 0 !== Ne.tracksTotal ? `${ye}/${Ne.tracksTotal}` : ye.toString()), Me.add("PART_NUMBER");
            break;
          case "discNumber":
            Pe("DISC", void 0 !== Ne.discsTotal ? `${ye}/${Ne.discsTotal}` : ye.toString()), Me.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, te.L)(qe)
        }
        if (Ne.raw)
          for (const qe in Ne.raw) {
            const ee = Ne.raw[qe];
            null == ee || Me.has(qe) || ("string" === typeof ee || ee instanceof Uint8Array) && Pe(qe, ee)
          }
        0 !== ee.length && (this.tagsElement = {
          id: dN.Tags,
          data: [{
            id: dN.Tag,
            data: [{
              id: dN.Targets,
              data: [{
                id: dN.TargetTypeValue,
                data: 50
              }, {
                id: dN.TargetType,
                data: "MOVIE"
              }]
            }, ...ee]
          }]
        })
      }
      maybeCreateAttachments() {
        const ee = this.output._metadataTags,
          Pe = [],
          Ne = new Set,
          Me = ee.images ?? [];
        for (const qe of Me) {
          let ee, Me = qe.name;
          if (void 0 === Me) {
            Me = ("coverFront" === qe.kind ? "cover" : "coverBack" === qe.kind ? "back" : "image") + ((0, te.yb)(qe.mimeType) ?? "")
          }
          for (;;) {
            ee = 0n;
            for (let Pe = 0; Pe < 8; Pe++) ee <<= 8n, ee |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ee && !Ne.has(ee)) break
          }
          Ne.add(ee), Pe.push({
            id: dN.AttachedFile,
            data: [void 0 !== qe.description ? {
              id: dN.FileDescription,
              data: new XN(qe.description)
            } : null, {
              id: dN.FileName,
              data: new XN(Me)
            }, {
              id: dN.FileMediaType,
              data: qe.mimeType
            }, {
              id: dN.FileData,
              data: qe.data
            }, {
              id: dN.FileUID,
              data: ee
            }]
          })
        }
        for (const [qe, ye] of Object.entries(ee.raw ?? {})) {
          if (!(ye instanceof Le.c)) continue;
          /^\d+$/.test(qe) && (Me.find((ee => ee.mimeType === ye.mimeType && (0, te.yd)(ee.data, ye.data))) || Pe.push({
            id: dN.AttachedFile,
            data: [void 0 !== ye.description ? {
              id: dN.FileDescription,
              data: new XN(ye.description)
            } : null, {
              id: dN.FileName,
              data: new XN(ye.name ?? "")
            }, {
              id: dN.FileMediaType,
              data: ye.mimeType ?? ""
            }, {
              id: dN.FileData,
              data: ye.data
            }, {
              id: dN.FileUID,
              data: BigInt(qe)
            }]
          }))
        }
        0 !== Pe.length && (this.attachmentsElement = {
          id: dN.Attachments,
          data: Pe
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ee = {
          id: dN.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ee, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ee), this.format._options.onSegmentHeader) {
          const {
            data: ee,
            start: Pe
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ee, Pe)
        }
      }
      createCues() {
        this.cues = {
          id: dN.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, te.P)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ee of this.output.tracks)
          if (!ee.source._closed && !this.trackDatas.some((Pe => Pe.track === ee))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ee = this.trackDatas.map((ee => {
          if ("video" === ee.type) return ee.info.decoderConfig.codec;
          if ("audio" === ee.type) return ee.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ee.track.source._codec]
        }));
        return (ee => {
          let Pe = (ee.hasVideo ? "video/" : ee.hasAudio ? "audio/" : "application/") + (ee.isWebM ? "webm" : "x-matroska");
          ee.codecStrings.length > 0 && (Pe += `; codecs="${[...new Set(ee.codecStrings.filter(Boolean))].join(", ")}"`);
          return Pe
        })({
          isWebM: this.format instanceof TN,
          hasVideo: this.trackDatas.some((ee => "video" === ee.type)),
          hasAudio: this.trackDatas.some((ee => "audio" === ee.type)),
          codecStrings: ee
        })
      }
      getVideoTrackData(ee, Pe, Ne) {
        const Me = this.trackDatas.find((Pe => Pe.track === ee));
        if (Me) return Me;
        (0, qe.ab)(Ne, ee.source._codec), (0, te.P)(Ne), (0, te.P)(Ne.decoderConfig), (0, te.P)(void 0 !== Ne.decoderConfig.codedWidth), (0, te.P)(void 0 !== Ne.decoderConfig.codedHeight);
        const ye = Ne.decoderConfig.displayAspectWidth,
          Ye = Ne.decoderConfig.displayAspectHeight,
          le = void 0 === ye || void 0 === Ye ? null : (0, te.cd)({
            num: ye,
            den: Ye
          }),
          se = {
            track: ee,
            type: "video",
            info: {
              width: Ne.decoderConfig.codedWidth,
              height: Ne.decoderConfig.codedHeight,
              aspectRatio: le,
              decoderConfig: Ne.decoderConfig,
              alphaMode: ee.metadata.canBeTransparent || (Pe ? !!Pe.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Ne.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ee.source._codec ? se.codecPrivate = new Uint8Array((0, qe.H)(se.info.decoderConfig.codec)) : "av1" === ee.source._codec ? se.codecPrivate = new Uint8Array((0, qe.E)(se.info.decoderConfig.codec)) : "prores" === ee.source._codec && (se.codecPrivate = te.jd.encode(Ne.decoderConfig.codec)), this.trackDatas.push(se), this.trackDatas.sort(((ee, Pe) => ee.track.id - Pe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), se
      }
      getAudioTrackData(ee, Pe, Ne) {
        const ye = this.trackDatas.find((Pe => Pe.track === ee));
        if (ye) return ye;
        (0, qe.Y)(Ne, ee.source._codec), (0, te.P)(Ne), (0, te.P)(Ne.decoderConfig);
        const Ye = {
          ...Ne.decoderConfig
        };
        let se = !1;
        if ("aac" === ee.source._codec && !Ye.description) {
          if (!Pe) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ee = sN(le.tempFromBytes(Pe.data));
          if (!ee) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ne = Me.e[ee.samplingFrequencyIndex],
            qe = Me.c[ee.channelConfiguration];
          if (void 0 === Ne || void 0 === qe) throw new Error("Invalid ADTS frame header.");
          Ye.description = (0, Me.h)({
            objectType: ee.objectType,
            outputSampleRate: Ne,
            outputNumberOfChannels: qe
          }), se = !0
        }
        const Qe = {
          track: ee,
          type: "audio",
          info: {
            numberOfChannels: Ne.decoderConfig.numberOfChannels,
            sampleRate: Ne.decoderConfig.sampleRate,
            decoderConfig: Ye,
            requiresAdtsStripping: se
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ye.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Qe), this.trackDatas.sort(((ee, Pe) => ee.track.id - Pe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Qe
      }
      getSubtitleTrackData(ee, Pe) {
        const Ne = this.trackDatas.find((Pe => Pe.track === ee));
        if (Ne) return Ne;
        (0, qe._)(Pe), (0, te.P)(Pe), (0, te.P)(Pe.config);
        const Me = {
          track: ee,
          type: "subtitle",
          info: {
            config: Pe.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: te.jd.encode(Pe.config.description),
          closed: !1
        };
        return this.trackDatas.push(Me), this.trackDatas.sort(((ee, Pe) => ee.track.id - Pe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Me
      }
      async addEncodedVideoPacket(ee, Pe, Ne) {
        const Me = await this.mutex.acquire();
        try {
          const Me = this.getVideoTrackData(ee, Pe, Ne);
          Me.info.alphaMode ??= !!Pe.sideData.alpha;
          let qe = Pe.data;
          if ("prores" === ee.source._codec) {
            if (qe.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            qe = qe.subarray(8)
          }
          const ye = "key" === Pe.type;
          this.validateTimestamp(Me.track, Pe.timestamp, ye);
          let Ye = Pe.timestamp,
            le = Pe.duration;
          void 0 !== ee.metadata.frameRate && (Ye = (0, te.Qc)(Ye, ee.metadata.frameRate), le = (0, te.Qc)(le, ee.metadata.frameRate));
          const se = Me.info.alphaMode ? Pe.sideData.alpha ?? null : null,
            Qe = this.createInternalChunk(qe, Ye, le, Pe.type, se);
          "vp9" === ee.source._codec && this.fixVP9ColorSpace(Me, Qe), Me.chunkQueue.push(Qe), await this.interleaveChunks()
        } finally {
          Me()
        }
      }
      async addEncodedAudioPacket(ee, Pe, Ne) {
        const Me = await this.mutex.acquire();
        try {
          const Me = this.getAudioTrackData(ee, Pe, Ne);
          let qe = Pe.data;
          if (Me.info.requiresAdtsStripping) {
            const ee = sN(le.tempFromBytes(qe));
            if (!ee) throw new Error("Expected ADTS frame, didn't get one.");
            const Pe = null === ee.crcCheck ? 7 : 9;
            qe = qe.subarray(Pe)
          }
          const ye = "key" === Pe.type;
          this.validateTimestamp(Me.track, Pe.timestamp, ye);
          const Ye = this.createInternalChunk(qe, Pe.timestamp, Pe.duration, Pe.type);
          Me.chunkQueue.push(Ye), await this.interleaveChunks()
        } finally {
          Me()
        }
      }
      async addSubtitleCue(ee, Pe, Ne) {
        const Me = await this.mutex.acquire();
        try {
          const Me = this.getSubtitleTrackData(ee, Ne);
          this.validateTimestamp(Me.track, Pe.timestamp, !0);
          let qe = Pe.text;
          const ye = Math.round(1e3 * Pe.timestamp);
          He.j.lastIndex = 0, qe = qe.replace(He.j, (ee => {
            const Pe = (0, He.m)(ee.slice(1, -1)) - ye;
            return `<${(0,He.g)(Pe)}>`
          }));
          const Ye = te.jd.encode(qe),
            le = `${Pe.settings??""}\n${Pe.identifier??""}\n${Pe.notes??""}`,
            se = this.createInternalChunk(Ye, Pe.timestamp, Pe.duration, "key", le.trim() ? te.jd.encode(le) : null);
          Me.chunkQueue.push(se), await this.interleaveChunks()
        } finally {
          Me()
        }
      }
      async interleaveChunks() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ee || this.allTracksAreKnown()) {
          ee: for (;;) {
            let Pe = null,
              Ne = 1 / 0;
            for (const qe of this.trackDatas) {
              if (!ee && 0 === qe.chunkQueue.length && !qe.closed) break ee;
              qe.chunkQueue.length > 0 && qe.chunkQueue[0].timestamp < Ne && (Pe = qe, Ne = qe.chunkQueue[0].timestamp)
            }
            if (!Pe) break;
            const Me = Pe.chunkQueue.shift();
            this.writeBlock(Pe, Me)
          }
          ee || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ee, Pe) {
        if ("key" !== Pe.type) return;
        if (!ee.info.decoderConfig.colorSpace || !ee.info.decoderConfig.colorSpace.matrix) return;
        const Ne = new ue.b(Pe.data);
        Ne.skipBits(2);
        const Me = Ne.readBits(1),
          qe = (Ne.readBits(1) << 1) + Me;
        3 === qe && Ne.skipBits(1);
        if (Ne.readBits(1)) return;
        if (0 !== Ne.readBits(1)) return;
        Ne.skipBits(2);
        if (4817730 !== Ne.readBits(24)) return;
        qe >= 2 && Ne.skipBits(1);
        const ye = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ee.info.decoderConfig.colorSpace.matrix];
        (0, te.Ed)(Pe.data, Ne.pos, Ne.pos + 3, ye)
      }
      createInternalChunk(ee, Pe, Ne, Me) {
        return {
          data: ee,
          type: Me,
          timestamp: Pe,
          duration: Ne,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ee, Pe) {
        this.segment || this.createSegment();
        const Ne = Math.round(1e3 * Pe.timestamp),
          Me = this.trackDatas.every((Ne => {
            if (ee === Ne) return "key" === Pe.type;
            const Me = Ne.chunkQueue[0];
            return Me ? "key" === Me.type : Ne.closed
          }));
        let qe = !1;
        if (this.currentCluster) {
          (0, te.P)(null !== this.currentClusterStartMsTimestamp), (0, te.P)(null !== this.currentClusterMaxMsTimestamp);
          const ee = Ne - this.currentClusterStartMsTimestamp;
          qe = Me && Ne > this.currentClusterMaxMsTimestamp && ee >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ee > 32767
        } else qe = !0;
        qe && this.createNewCluster(Ne);
        const ye = Ne - this.currentClusterStartMsTimestamp;
        if (ye < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ee = this.format instanceof TN ? "WebM" : "Matroska";
            Ye.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ee}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const le = new Uint8Array(4),
          se = new DataView(le.buffer);
        se.setUint8(0, 128 | ee.track.id), se.setInt16(1, ye, !1);
        const Qe = Math.round(1e3 * Pe.duration);
        if (!!Pe.additions || "subtitle" === ee.type) {
          const Me = {
            id: dN.BlockGroup,
            data: [{
              id: dN.Block,
              data: [le, Pe.data]
            }, "delta" === Pe.type ? {
              id: dN.ReferenceBlock,
              data: new HN(ee.lastWrittenMsTimestamp - Ne)
            } : null, Pe.additions ? {
              id: dN.BlockAdditions,
              data: [{
                id: dN.BlockMore,
                data: [{
                  id: dN.BlockAddID,
                  data: 1
                }, {
                  id: dN.BlockAdditional,
                  data: Pe.additions
                }]
              }]
            } : null, Qe > 0 ? {
              id: dN.BlockDuration,
              data: Qe
            } : null]
          };
          this.ebmlWriter.writeEBML(Me)
        } else {
          se.setUint8(3, Number("key" === Pe.type) << 7);
          const ee = {
            id: dN.SimpleBlock,
            data: [le, Pe.data]
          };
          this.ebmlWriter.writeEBML(ee)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Ne), this.endTimestamp = Math.max(this.endTimestamp, Ne + Qe), ee.lastWrittenMsTimestamp = Ne, this.trackDatasInCurrentCluster.has(ee) || this.trackDatasInCurrentCluster.set(ee, {
          firstMsTimestamp: Ne
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Ne)
      }
      createNewCluster(ee) {
        ee = Math.max(0, ee), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: dN.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: dN.Timestamp,
            data: ee
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ee, this.currentClusterMaxMsTimestamp = ee, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, te.P)(this.currentCluster), !this.format._options.appendOnly) {
          const ee = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Pe = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ee, 5), this.writer.seek(Pe)
        }
        if (this.format._options.onCluster) {
          (0, te.P)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ee,
            start: Pe
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ee, Pe, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ee = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Pe = new Map;
        for (const [Me, {
            firstMsTimestamp: qe
          }] of this.trackDatasInCurrentCluster) Pe.has(qe) || Pe.set(qe, []), Pe.get(qe).push(Me);
        const Ne = [...Pe.entries()].sort(((ee, Pe) => ee[0] - Pe[0]));
        for (const [Me, qe] of Ne)(0, te.P)(this.cues), this.cues.data.push({
          id: dN.CuePoint,
          data: [{
            id: dN.CueTime,
            data: Math.max(0, Me)
          }, ...qe.map((Pe => ({
            id: dN.CueTrackPositions,
            data: [{
              id: dN.CueTrack,
              data: Pe.track.id
            }, {
              id: dN.CueClusterPosition,
              data: ee
            }]
          })))]
        })
      }
      async onTrackClose(ee) {
        const Pe = await this.mutex.acquire(),
          Ne = this.trackDatas.find((Pe => Pe.track === ee));
        Ne && (Ne.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Pe()
      }
      async finalize() {
        const ee = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Pe of this.trackDatas) Pe.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, te.P)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ee = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ee, 6);
          const Pe = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new uN(Pe), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, te.P)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ee()
      }
    }
    const WN = new Uint32Array(256);
    for (let oN = 0; oN < 256; oN++) {
      let ee = oN << 24;
      for (let Pe = 0; Pe < 8; Pe++) ee = 2147483648 & ee ? ee << 1 ^ 79764919 : ee << 1;
      WN[oN] = ee >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const kN = new Uint32Array(256);
    for (let oN = 0; oN < 256; oN++) {
      let ee = oN << 24;
      for (let Pe = 0; Pe < 8; Pe++) ee = 2147483648 & ee ? ee << 1 ^ 79764919 : ee << 1;
      kN[oN] = ee >>> 0 & 4294967295
    }
    const DN = ee => {
        let Pe = 4294967295;
        for (let Ne = 0; Ne < ee.length; Ne++) {
          const Me = ee[Ne];
          Pe = (Pe << 8 ^ kN[Pe >>> 24 ^ Me]) >>> 0
        }
        return Pe
      },
      JN = new Uint8Array(16);
    {
      const ee = (0, te.rd)(JN);
      JN[0] = 0, ee.setUint16(1, 45069, !1), ee.setUint16(3, 1, !1), JN[5] = 193, JN[6] = 0, JN[7] = 0, ee.setUint16(8, 1, !1), ee.setUint16(10, 61440, !1), ee.setUint32(12, DN(JN.subarray(0, 12)), !1)
    }
    var vN;
    Ne(42606);
    ! function(ee) {
      ee[ee.PCM = 1] = "PCM", ee[ee.IEEE_FLOAT = 3] = "IEEE_FLOAT", ee[ee.ALAW = 6] = "ALAW", ee[ee.MULAW = 7] = "MULAW", ee[ee.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(vN || (vN = {}));
    Ne(42614), Ne(42621), Ne(42537);
    class pN {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ee => qe.q.includes(ee)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ee => qe.e.includes(ee)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ee => qe.o.includes(ee)))
      }
      _codecUnsupportedHint(ee) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class AN extends pN {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ee.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ee.minimumFragmentDuration && (!(0, te.Sb)(ee.minimumFragmentDuration) || ee.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ee.onFtyp && "function" !== typeof ee.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ee.onMoov && "function" !== typeof ee.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ee.onMdat && "function" !== typeof ee.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ee.onMoof && "function" !== typeof ee.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ee.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ee.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ee
      }
      getSupportedTrackCounts() {
        const ee = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ee
          },
          audio: {
            min: 0,
            max: ee
          },
          subtitle: {
            min: 0,
            max: ee
          },
          total: {
            min: 0,
            max: ee
          }
        }
      }
      get supportsVideoTransformationMetadata() {
        return !0
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "full"
      }
      _createMuxer(ee) {
        return new mN(ee, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class nN extends AN {
      constructor(ee) {
        super(ee)
      }
      get _name() {
        return "MP4"
      }
      get fileExtension() {
        return ".mp4"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...qe.q, ...qe.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...qe.o]
      }
      _codecUnsupportedHint(ee) {
        return (new wN).getSupportedCodecs().includes(ee) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class UN extends AN {
      constructor(ee) {
        super(ee)
      }
      get _name() {
        return "CMAF"
      }
      get fileExtension() {
        return ".m4s"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...qe.q, ...qe.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...qe.o]
      }
    }
    class wN extends AN {
      constructor(ee) {
        super(ee)
      }
      get _name() {
        return "MOV"
      }
      get fileExtension() {
        return ".mov"
      }
      get mimeType() {
        return "video/quicktime"
      }
      getSupportedCodecs() {
        return [...qe.q, ...qe.e]
      }
      _codecUnsupportedHint(ee) {
        return (new nN).getSupportedCodecs().includes(ee) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class EN extends pN {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.appendOnly && "boolean" !== typeof ee.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ee.minimumClusterDuration && (!(0, te.Sb)(ee.minimumClusterDuration) || ee.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ee.onEbmlHeader && "function" !== typeof ee.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ee.onSegmentHeader && "function" !== typeof ee.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ee.onCluster && "function" !== typeof ee.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ee
      }
      _createMuxer(ee) {
        return new zN(ee, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ee = 127;
        return {
          video: {
            min: 0,
            max: ee
          },
          audio: {
            min: 0,
            max: ee
          },
          subtitle: {
            min: 0,
            max: ee
          },
          total: {
            min: 0,
            max: ee
          }
        }
      }
      get fileExtension() {
        return ".mkv"
      }
      get mimeType() {
        return "video/x-matroska"
      }
      getSupportedCodecs() {
        return [...qe.q, ...qe.i, ...qe.m.filter((ee => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ee))), ...qe.o]
      }
      get supportsVideoTransformationMetadata() {
        return !1
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "prefer-non-negative"
      }
    }
    class TN extends EN {
      constructor(ee) {
        super(ee)
      }
      getSupportedCodecs() {
        return [...qe.q.filter((ee => ["vp8", "vp9", "av1"].includes(ee))), ...qe.e.filter((ee => ["opus", "vorbis"].includes(ee))), ...qe.o]
      }
      get _name() {
        return "WebM"
      }
      get fileExtension() {
        return ".webm"
      }
      get mimeType() {
        return "video/webm"
      }
      _codecUnsupportedHint(ee) {
        return (new EN).getSupportedCodecs().includes(ee) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42537: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => de
    });
    var Me = Ne(42545),
      qe = Ne(42551),
      ye = Ne(42554),
      Ye = Ne(42621),
      te = Ne(42601),
      le = Ne(42595),
      se = Ne(42581),
      Qe = Ne(42606),
      xe = Ne(42570);
    const Re = ["video", "audio", "subtitle"];
    class Le {
      constructor(ee, Pe, Ne, Me, qe) {
        this.id = ee, this.output = Pe, this.type = Ne, this.source = Me, this.metadata = qe
      }
      isVideoTrack() {
        return "video" === this.type
      }
      isAudioTrack() {
        return "audio" === this.type
      }
      isSubtitleTrack() {
        return "subtitle" === this.type
      }
      canBePairedWith(ee) {
        if (!(ee instanceof Le)) throw new TypeError("other must be an OutputTrack.");
        if (this === ee) return !1;
        const Pe = (0, Me.nd)(this.metadata.group),
          Ne = (0, Me.nd)(ee.metadata.group);
        for (const Me of Pe) {
          if (this.type !== ee.type && Ne.some((ee => Me === ee))) return !0;
          if (Ne.some((ee => Me._pairedGroups.has(ee)))) return !0
        }
        return !1
      }
    }
    class me extends Le {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Pe, "video", Ne, Me)
      }
    }
    class he extends Le {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Pe, "audio", Ne, Me)
      }
    }
    class ue extends Le {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Pe, "subtitle", Ne, Me)
      }
    }
    class He {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ee) {
        if (!(ee instanceof He)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ee) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ee), ee._pairedGroups.add(this)
      }
    }
    const Xe = ee => {
      if (!ee || "object" !== typeof ee) throw new TypeError("metadata must be an object.");
      if (void 0 !== ee.languageCode && !(0, Me.Kb)(ee.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ee.name && "string" !== typeof ee.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ee.disposition && (0, qe.r)(ee.disposition), void 0 !== ee.maximumPacketCount && (!Number.isInteger(ee.maximumPacketCount) || ee.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ee.bitrate && (!Number.isFinite(ee.bitrate) || ee.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ee.averageBitrate && (!Number.isFinite(ee.averageBitrate) || ee.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ee.group && !(ee.group instanceof He) && (!Array.isArray(ee.group) || ee.group.some((ee => !(ee instanceof He))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class de extends Me.k {
      get target() {
        const ee = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ee);
        const Pe = this._getRootTarget();
        if ((0, Me.Wb)(Pe)) throw new TypeError(ee);
        return Pe
      }
      constructor(ee) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new He, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Me.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (!(ee.format instanceof ye.m)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ee.target instanceof te.m || ee.target instanceof te.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ee.target instanceof te.m && this._rememberTarget(ee.target), void 0 !== ee.initTarget && !(ee.initTarget instanceof te.m) && "function" !== typeof ee.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ee.onFinalize && "function" !== typeof ee.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ee.format, this.lR = ee.target, this._onFinalize = ee.onFinalize ?? null, this._initTarget = ee.initTarget ?? null, this._initTarget instanceof te.m && this._rememberTarget(this._initTarget), this._muxer = ee.format._createMuxer(this)
      }
      _getTargetValidated(ee) {
        (0, Me.P)(this.lR instanceof te.j);
        const Pe = this.lR.getTarget(ee),
          Ne = ee => {
            if (!(ee instanceof te.m)) throw new TypeError("getTarget must return a Target.");
            return ee
          };
        return (0, Me.Wb)(Pe) ? Pe.then(Ne) : Ne(Pe)
      }
      async _getTarget(ee) {
        (0, Me.P)(this.lR instanceof te.j);
        const Pe = await this._getTargetValidated(ee);
        return this._emit("target", {
          target: Pe,
          request: ee,
          isRoot: ee.isRoot
        }), "canceled" === this.state ? await Pe._close() : this._rememberTarget(Pe), Pe
      }
      _rememberTarget(ee) {
        this._unfinalizedTargets.add(ee), ee.on("finalized", (() => this._unfinalizedTargets.delete(ee)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Me.P)(null !== this._initTarget), this._initTarget instanceof te.m) return this._initTarget;
        const ee = await this._initTarget();
        return "canceled" === this.state ? await ee._close() : this._rememberTarget(ee), ee
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.lR instanceof te.m) return this._emit("target", {
          target: this.lR,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.lR, this.lR;
        const ee = {
            path: this.lR.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Pe = this._getTargetValidated(ee),
          Ne = Pe => ("canceled" === this.state ? Pe._close() : this._rememberTarget(Pe), this._emit("target", {
            target: Pe,
            request: ee,
            isRoot: !0
          }), this._rootTarget = Pe, Pe);
        return (0, Me.Wb)(Pe) ? this._rootTargetPromise = Pe.then(Ne) : Ne(Pe)
      }
      _getRootWriter(ee) {
        return this._rootWriterPromise ??= (async () => {
          const Pe = await this._getRootTarget(),
            Ne = new le.c(Pe, "boolean" === typeof ee ? ee : ee(Pe));
          return Ne.start(), Ne
        })()
      }
      addVideoTrack(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Ye.n)) throw new TypeError("source must be a VideoSource.");
        if (Xe(Pe), void 0 !== Pe.rotation && ![0, 90, 180, 270].includes(Pe.rotation)) throw new TypeError(`Invalid video rotation: ${Pe.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Pe.flip && "boolean" !== typeof Pe.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Pe.transformationMatrix && (!Array.isArray(Pe.transformationMatrix) || 9 !== Pe.transformationMatrix.length || !Pe.transformationMatrix.every((ee => Number.isFinite(ee))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Pe.frameRate && (!Number.isFinite(Pe.frameRate) || Pe.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Pe.frameRate}. Must be a positive number.`);
        if (void 0 !== Pe.hasOnlyKeyPackets && "boolean" !== typeof Pe.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Pe.canBeTransparent && "boolean" !== typeof Pe.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Pe.decoderConfig && (0, xe.ab)({
            decoderConfig: Pe.decoderConfig
          }, ee._codec), void 0 !== Pe.primingPacket) {
          if (!(Pe.primingPacket instanceof Qe.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Pe.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ne = {
          ...Pe
        };
        return Ne.group ??= this.defaultTrackGroup, this._addTrack(new me(this.tracks.length + 1, this, ee, Ne))
      }
      addAudioTrack(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Ye.e)) throw new TypeError("source must be an AudioSource.");
        if (Xe(Pe), void 0 !== Pe.decoderConfig && (0, xe.Y)({
            decoderConfig: Pe.decoderConfig
          }, ee._codec), void 0 !== Pe.primingPacket) {
          if (!(Pe.primingPacket instanceof Qe.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Pe.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ne = {
          ...Pe
        };
        return Ne.group ??= this.defaultTrackGroup, this._addTrack(new he(this.tracks.length + 1, this, ee, Ne))
      }
      addSubtitleTrack(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Ye.l)) throw new TypeError("source must be a SubtitleSource.");
        Xe(Pe);
        const Ne = {
          ...Pe
        };
        return Ne.group ??= this.defaultTrackGroup, this._addTrack(new ue(this.tracks.length + 1, this, ee, Ne))
      }
      setMetadataTags(ee) {
        if ((0, qe.p)(ee), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ee
      }
      _addTrack(ee) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ee.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Pe = this.format.getSupportedTrackCounts(),
          Ne = this.tracks.reduce(((Pe, Ne) => Pe + (Ne.type === ee.type ? 1 : 0)), 0),
          Me = Pe[ee.type].max;
        if (Ne === Me) throw new Error(0 === Me ? `${this.format._name} does not support ${ee.type} tracks.` : `${this.format._name} does not support more than ${Me} ${ee.type} track` + (1 === Me ? "" : "s") + ".");
        const qe = Pe.total.max;
        if (this.tracks.length === qe) throw new Error(`${this.format._name} does not support more than ${qe} tracks` + (1 === qe ? "" : "s") + " in total.");
        if (ee.isVideoTrack()) {
          const Pe = this.format.getSupportedVideoCodecs();
          if (0 === Pe.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Pe.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Pe.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        } else if (ee.isAudioTrack()) {
          const Pe = this.format.getSupportedAudioCodecs();
          if (0 === Pe.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Pe.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Pe.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        } else if (ee.isSubtitleTrack()) {
          const Pe = this.format.getSupportedSubtitleCodecs();
          if (0 === Pe.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Pe.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Pe.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        }
        return this.tracks.push(ee), ee.source._connectedTrack = ee, ee
      }
      hasEnoughTracks() {
        const ee = this.format.getSupportedTrackCounts();
        for (const Ne of Re) {
          if (this.tracks.reduce(((ee, Pe) => ee + (Pe.type === Ne ? 1 : 0)), 0) < ee[Ne].min) return !1
        }
        const Pe = ee.total.min;
        return !(this.tracks.length < Pe)
      }
      async start() {
        const ee = this.format.getSupportedTrackCounts();
        for (const Ne of Re) {
          const Pe = this.tracks.reduce(((ee, Pe) => ee + (Pe.type === Ne ? 1 : 0)), 0),
            Me = ee[Ne].min;
          if (Pe < Me) throw new Error(Me === ee[Ne].max ? `${this.format._name} requires exactly ${Me} ${Ne} track${1===Me?"":"s"}.` : `${this.format._name} requires at least ${Me} ${Ne} track${1===Me?"":"s"}.`)
        }
        const Pe = ee.total.min;
        if (this.tracks.length < Pe) throw new Error(Pe === ee.total.max ? `${this.format._name} requires exactly ${Pe} track` + (1 === Pe ? "" : "s") + "." : `${this.format._name} requires at least ${Pe} track` + (1 === Pe ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (se.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ee = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ee = this.tracks.map((ee => ee.source._start()));
            await Promise.all(ee)
          } finally {
            (await ee)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ee = await this._mutex.acquire();
          try {
            const ee = this.tracks.map((ee => ee.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ee), await Promise.all([...this._unfinalizedTargets].map((ee => ee._close()))), this._unfinalizedTargets.clear()
          } finally {
            ee()
          }
        })() : void("finalized" === this.state && se.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (se.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ee = await this._mutex.acquire();
          try {
            const ee = this.tracks.map((ee => ee.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ee), await this._muxer.finalize(), this._rootWriterPromise) {
              const ee = await this._rootWriterPromise;
              ee.finalized || (await ee.flush(), await ee.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Pe) {
            throw this.state = "canceled", Pe
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ee => ee._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ee()
          }
        })()
      }
    }
  },
  42606: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      f: () => qe
    });
    var Me = Ne(42545);
    const qe = new Uint8Array(0);
    class ye {
      constructor(ee, Pe, Ne, Me) {
        let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ye = arguments.length > 5 ? arguments[5] : void 0,
          te = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ee, this.type = Pe, this.timestamp = Ne, this.duration = Me, this.sequenceNumber = ye, ee === qe && void 0 === Ye) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Ye && (Ye = ee.byteLength), !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Pe && "delta" !== Pe) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Ne)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Me) || Me < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(ye)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Ye) || Ye < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== te && ("object" !== typeof te || !te)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== te?.alpha && !(te.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== te?.alphaByteLength && (!Number.isInteger(te.alphaByteLength) || te.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Ye, this.sideData = te ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === qe
      }
      get microsecondTimestamp() {
        return Math.trunc(Me.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Me.v * this.duration)
      }
      toEncodedVideoChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      alphaToEncodedVideoChunk() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ee,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      toEncodedAudioChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");
        if ("undefined" === typeof EncodedAudioChunk) throw new Error("EncodedAudioChunk is not available in this environment.");
        return new EncodedAudioChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      static fromEncodedChunk(ee, Pe) {
        if (!(ee instanceof EncodedVideoChunk || ee instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Ne = new Uint8Array(ee.byteLength);
        return ee.copyTo(Ne), new ye(Ne, ee.type, ee.timestamp / 1e6, (ee.duration ?? 0) / 1e6, void 0, void 0, Pe)
      }
      clone(ee) {
        if (void 0 !== ee && ("object" !== typeof ee || null === ee)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ee?.data && !(ee.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ee?.type && "key" !== ee.type && "delta" !== ee.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ee?.timestamp && !Number.isFinite(ee.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ee?.duration && !Number.isFinite(ee.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ee?.sequenceNumber && !Number.isFinite(ee.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ee?.sideData && ("object" !== typeof ee.sideData || null === ee.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new ye(ee?.data ?? this.data, ee?.type ?? this.type, ee?.timestamp ?? this.timestamp, ee?.duration ?? this.duration, ee?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ee?.sideData ?? this.sideData)
      }
    }
  },
  42616: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ve,
      d: () => Le,
      e: () => oe,
      h: () => Ee,
      l: () => Fe
    });
    var Me = Ne(42545),
      qe = Ne(42581),
      ye = function(ee, Pe, Ne) {
        if (null !== Pe && void 0 !== Pe) {
          if ("object" !== typeof Pe && "function" !== typeof Pe) throw new TypeError("Object expected.");
          var Me, qe;
          if (Ne) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Me = Pe[Symbol.asyncDispose]
          }
          if (void 0 === Me) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Me = Pe[Symbol.dispose], Ne && (qe = Me)
          }
          if ("function" !== typeof Me) throw new TypeError("Object not disposable.");
          qe && (Me = function() {
            try {
              qe.call(this)
            } catch (ee) {
              return Promise.reject(ee)
            }
          }), ee.stack.push({
            value: Pe,
            dispose: Me,
            async: Ne
          })
        } else Ne && ee.stack.push({
          async: !0
        });
        return Pe
      },
      Ye = function(ee) {
        return function(Pe) {
          function Ne(Ne) {
            Pe.error = Pe.hasError ? new ee(Ne, Pe.error, "An error was suppressed during disposal.") : Ne, Pe.hasError = !0
          }
          var Me, qe = 0;
          return function ee() {
            for (; Me = Pe.stack.pop();) try {
              if (!Me.async && 1 === qe) return qe = 0, Pe.stack.push(Me), Promise.resolve().then(ee);
              if (Me.dispose) {
                var ye = Me.dispose.call(Me.value);
                if (Me.async) return qe |= 2, Promise.resolve(ye).then(ee, (function(Pe) {
                  return Ne(Pe), ee()
                }))
              } else qe |= 1
            } catch (Ye) {
              Ne(Ye)
            }
            if (1 === qe) return Pe.hasError ? Promise.reject(Pe.error) : Promise.resolve();
            if (Pe.hasError) throw Pe.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ee, Pe, Ne) {
        var Me = new Error(Ne);
        return Me.name = "SuppressedError", Me.error = ee, Me.suppressed = Pe, Me
      });
    (0, Me.xc)();
    let te = -1 / 0,
      le = -1 / 0,
      se = null;
    "undefined" !== typeof FinalizationRegistry && (se = new FinalizationRegistry((ee => {
      const Pe = performance.now();
      "video" === ee.type ? (Pe - te >= 1e3 && (qe.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), te = Pe), "undefined" !== typeof VideoFrame && ee.data instanceof VideoFrame && ee.data.close()) : (Pe - le >= 1e3 && (qe.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), le = Pe), "undefined" !== typeof AudioData && ee.data instanceof AudioData && ee.data.close())
    })));
    class Qe {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const xe = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Re = new Set(xe);
    class Le {
      get codedWidth() {
        return this.visibleRect.width
      }
      get codedHeight() {
        return this.visibleRect.height
      }
      get displayWidth() {
        return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
      }
      get displayHeight() {
        return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
      }
      get microsecondTimestamp() {
        return Math.trunc(Me.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Me.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ee, Pe) {
        if (this._closed = !1, ee instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ee instanceof SharedArrayBuffer || ArrayBuffer.isView(ee)) {
          if (!Pe || "object" !== typeof Pe) throw new TypeError("init must be an object.");
          if (void 0 === Pe.format || !Re.has(Pe.format)) throw new TypeError("init.format must be one of: " + xe.join(", "));
          if (!Number.isInteger(Pe.codedWidth) || Pe.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Pe.codedHeight) || Pe.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Pe.rotation && ![0, 90, 180, 270].includes(Pe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pe.flip && "boolean" !== typeof Pe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Pe.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Pe.duration && (!Number.isFinite(Pe.duration) || Pe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Pe.layout) {
            if (!Array.isArray(Pe.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ee of Pe.layout) {
              if (!ee || "object" !== typeof ee || Array.isArray(ee)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ee.offset) || ee.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ee.stride) || ee.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Pe.visibleRect && (0, Me.Bd)(Pe.visibleRect, "init.visibleRect"), void 0 !== Pe.displayWidth && (!Number.isInteger(Pe.displayWidth) || Pe.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Pe.displayHeight && (!Number.isInteger(Pe.displayHeight) || Pe.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Pe.displayWidth !== (void 0 !== Pe.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Pe.format, this.rotation = Pe.rotation ?? 0, this.flip = Pe.flip ?? !1, this.timestamp = Pe.timestamp, this.duration = Pe.duration ?? 0;
          const Ne = Pe.layout ?? Ze(Pe.format, Pe.codedWidth, Pe.codedHeight);
          let qe = Pe.colorSpace ?? null;
          null === qe && (qe = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
            primaries: "bt709",
            transfer: "iec61966-2-1",
            matrix: "rgb",
            fullRange: !0
          } : {
            primaries: "bt709",
            transfer: "bt709",
            matrix: "bt709",
            fullRange: !1
          }), this.visibleRect = {
            left: Pe.visibleRect?.left ?? 0,
            top: Pe.visibleRect?.top ?? 0,
            width: Pe.visibleRect?.width ?? Pe.codedWidth,
            height: Pe.visibleRect?.height ?? Pe.codedHeight
          }, void 0 !== Pe.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Pe.displayWidth : Pe.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Pe.displayHeight : Pe.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Pe._doNotCopy ? (0, Me.ud)(ee) : (0, Me.ud)(ee).slice(), this._layout = Ne, this.colorSpace = new Xe(qe)
        } else if ("undefined" !== typeof VideoFrame && ee instanceof VideoFrame) {
          if (void 0 !== Pe?.rotation && ![0, 90, 180, 270].includes(Pe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pe?.flip && "boolean" !== typeof Pe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Pe?.timestamp && !Number.isFinite(Pe?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Pe?.duration && (!Number.isFinite(Pe.duration) || Pe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Pe?.visibleRect && (0, Me.Bd)(Pe.visibleRect, "init.visibleRect"), this._data = ee, this._layout = null, this.format = ee.format, this.visibleRect = {
            left: ee.visibleRect?.x ?? 0,
            top: ee.visibleRect?.y ?? 0,
            width: ee.visibleRect?.width ?? ee.codedWidth,
            height: ee.visibleRect?.height ?? ee.codedHeight
          }, this.rotation = Pe?.rotation ?? 0, this.flip = Pe?.flip ?? !1, this.squarePixelWidth = ee.displayWidth, this.squarePixelHeight = ee.displayHeight, this.timestamp = Pe?.timestamp ?? ee.timestamp / 1e6, this.duration = Pe?.duration ?? (ee.duration ?? 0) / 1e6, this.colorSpace = new Xe(ee.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ee instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ee instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ee instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ee instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ee instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ee instanceof OffscreenCanvas) {
          if (!Pe || "object" !== typeof Pe) throw new TypeError("init must be an object.");
          if (void 0 !== Pe.rotation && ![0, 90, 180, 270].includes(Pe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pe.flip && "boolean" !== typeof Pe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Pe.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Pe.duration && (!Number.isFinite(Pe.duration) || Pe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Pe.visibleRect && (0, Me.Bd)(Pe.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Le(new VideoFrame(ee, {
            timestamp: Math.trunc(Pe.timestamp * Me.v),
            duration: Math.trunc((Pe.duration ?? 0) * Me.v) || void 0,
            visibleRect: Pe.visibleRect && {
              x: Pe.visibleRect.left,
              y: Pe.visibleRect.top,
              width: Pe.visibleRect.width,
              height: Pe.visibleRect.height
            }
          }), Pe);
          let Ne = 0,
            qe = 0;
          if ("naturalWidth" in ee ? (Ne = ee.naturalWidth, qe = ee.naturalHeight) : "videoWidth" in ee ? (Ne = ee.videoWidth, qe = ee.videoHeight) : "width" in ee && (Ne = Number(ee.width), qe = Number(ee.height)), !Ne || !qe) throw new TypeError("Could not determine dimensions.");
          const ye = Pe.visibleRect ?? {
              left: 0,
              top: 0,
              width: Ne,
              height: qe
            },
            Ye = new OffscreenCanvas(ye.width, ye.height),
            te = Ye.getContext("2d", {
              alpha: (0, Me.Jb)(),
              willReadFrequently: !0
            });
          if (!te) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          te.drawImage(ee, -ye.left, -ye.top), this._data = Ye, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: ye.width,
            height: ye.height
          }, this.squarePixelWidth = ye.width, this.squarePixelHeight = ye.height, this.rotation = Pe.rotation ?? 0, this.flip = Pe.flip ?? !1, this.timestamp = Pe.timestamp, this.duration = Pe.duration ?? 0, this.colorSpace = new Xe({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ee instanceof Qe)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Pe || "object" !== typeof Pe) throw new TypeError("init must be an object.");
          if (void 0 !== Pe.rotation && ![0, 90, 180, 270].includes(Pe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Pe.flip && "boolean" !== typeof Pe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Pe.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Pe.duration && (!Number.isFinite(Pe.duration) || Pe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ee, ee._referenceCount++, this.format = ee.getFormat(), null !== this.format && !xe.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ee.getCodedWidth(),
              height: ee.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ee.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ee.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Pe.rotation ?? 0, this.flip = Pe.flip ?? !1, this.timestamp = Pe.timestamp, this.duration = Pe.duration ?? 0, this.colorSpace = ee.getColorSpace()
        }
        this.encodeOptions = Pe?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Me.cd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), se?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Me.P)(null !== this._data), this._data instanceof Qe ? new Le(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : de(this._data) ? new Le(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Me.P)(this._layout), new Le(this._data, {
          format: this.format,
          layout: this._layout,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions,
          _doNotCopy: !0
        })) : new Le(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions
        })
      }
      close() {
        this._closed || (se?.unregister(this), this._data instanceof Qe ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : de(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Se(ee), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ee.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (de(this._data)) return this._data.allocationSize(ee);
        return Ke(this, ee).allocationSize
      }
      async copyTo(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Me.Bb)(ee)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Se(Pe), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Pe.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Me.P)(null !== this._data), de(this._data)) return this._data.copyTo(ee, Pe);
        if (Pe.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Pe.format)) {
          if (!(this._data instanceof Qe)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Ne = this.toVideoFrame(),
              Me = await Ne.copyTo(ee, Pe);
            return Ne.close(), Me
          } {
            const Ne = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Me = ye(Ne, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Pe.colorSpace ?? "srgb"), !1);
              if (!(Me instanceof Le)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Me.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Me.format}' instead.`);
              return await Me.copyTo(ee, Pe)
            } catch (Re) {
              Ne.error = Re, Ne.hasError = !0
            } finally {
              Ye(Ne)
            }
          }
        }
        const Ne = Ke(this, Pe);
        (0, Me.P)(this.format);
        const qe = (0, Me.ud)(ee);
        if (qe.byteLength < Ne.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Ne.allocationSize}, Available: ${qe.byteLength}`);
        const te = je(this.format);
        let le;
        if (this._data instanceof Qe) {
          let ee = this._data.getDataPlanes();
          if ((0, Me.Wb)(ee) && (ee = await ee), !Array.isArray(ee) || ee.some((ee => !(ee.data instanceof Uint8Array) || !Number.isInteger(ee.stride) || ee.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          le = ee
        } else if (this._data instanceof Uint8Array)(0, Me.P)(this._layout), (0, Me.P)(this._layout.length === te.length), le = this._layout.map(((ee, Pe) => {
          const Ne = Math.ceil(this.codedHeight / te[Pe].heightDivisor);
          return {
            data: this._data.subarray(ee.offset, ee.offset + ee.stride * Ne),
            stride: ee.stride
          }
        }));
        else {
          const ee = this._data.getContext("2d");
          (0, Me.P)(ee);
          const Pe = ee.getImageData(0, 0, this.codedWidth, this.codedHeight);
          le = [{
            data: (0, Me.ud)(Pe.data),
            stride: 4 * this.codedWidth
          }]
        }
        const se = [],
          xe = te.length;
        for (let Me = 0; Me < xe; Me++) {
          const ee = Ne.computedLayouts[Me],
            Pe = le[Me].stride,
            ye = le[Me].data;
          let Ye = ee.sourceTop * Pe;
          Ye += ee.sourceLeftBytes;
          let te = ee.destinationOffset;
          const Qe = ee.sourceWidthBytes,
            xe = {
              offset: te,
              stride: ee.destinationStride
            };
          for (let Ne = 0; Ne < ee.sourceHeight; Ne++) {
            if (Ye + Qe > ye.byteLength) throw new Error("Source buffer OOB read.");
            if (te + Qe > qe.byteLength) throw new Error("Destination buffer OOB write.");
            const Ne = ye.subarray(Ye, Ye + Qe);
            qe.set(Ne, te), Ye += Pe, te += ee.destinationStride
          }
          se.push(xe)
        }
        if (void 0 !== Pe.format) {
          const ee = this.format.startsWith("RGB") !== Pe.format.startsWith("RGB"),
            Me = this.format.includes("X") && Pe.format.includes("A");
          if (ee || Me)
            for (let Pe = 0; Pe < Ne.allocationSize; Pe += 4) {
              if (ee) {
                const ee = qe[Pe],
                  Ne = qe[Pe + 2];
                qe[Pe] = Ne, qe[Pe + 2] = ee
              }
              Me && (qe[Pe + 3] = 255)
            }
        }
        return se
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Me.P)(null !== this._data), this._data instanceof Qe) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ee = this._data.getDataPlanes();
          if ((0, Me.Wb)(ee)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Pe = ee.reduce(((ee, Pe) => ee + Pe.data.byteLength), 0),
            Ne = new Uint8Array(Pe);
          let qe = 0;
          const ye = [];
          for (const Me of ee) Ne.set(Me.data, qe), ye.push(qe), qe += Me.data.byteLength;
          return new VideoFrame(Ne, {
            format: this.format,
            layout: ee.map(((ee, Pe) => ({
              offset: ye[Pe],
              stride: ee.stride
            }))),
            codedWidth: this.codedWidth,
            codedHeight: this.codedHeight,
            timestamp: this.microsecondTimestamp,
            duration: this.microsecondDuration,
            colorSpace: this.colorSpace,
            visibleRect: this.visibleRect,
            displayWidth: this.squarePixelWidth,
            displayHeight: this.squarePixelHeight
          })
        }
        return de(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Me.P)(this._layout), new VideoFrame(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          layout: this._layout,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0,
          colorSpace: this.colorSpace,
          visibleRect: this.visibleRect,
          displayWidth: this.squarePixelWidth,
          displayHeight: this.squarePixelHeight
        })) : new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        })
      }
      draw(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        let se = 0,
          Qe = 0,
          xe = this.displayWidth,
          Re = this.displayHeight,
          Le = 0,
          me = 0,
          he = this.displayWidth,
          ue = this.displayHeight;
        if (void 0 !== ye ? (se = Pe, Qe = Ne, xe = Me, Re = qe, Le = ye, me = Ye, void 0 !== te ? (he = te, ue = le) : (he = xe, ue = Re)) : (Le = Pe, me = Ne, void 0 !== Me && (he = Me, ue = qe)), !("undefined" !== typeof CanvasRenderingContext2D && ee instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ee instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(se)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Qe)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(xe) || xe < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Re) || Re < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Le)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(me)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(he) || he < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(ue) || ue < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: se,
          sy: Qe,
          sWidth: xe,
          sHeight: Re
        } = this._unmapSourceRegion(se, Qe, xe, Re, this.rotation, this.flip));
        const He = this.toCanvasImageSource();
        ee.save();
        const Xe = Le + he / 2,
          de = me + ue / 2;
        ee.translate(Xe, de), this.flip && ee.scale(-1, 1), ee.rotate(this.rotation * Math.PI / 180);
        const Ve = this.rotation % 180 === 0 ? 1 : he / ue;
        ee.scale(1 / Ve, Ve), ee.drawImage(He, se, Qe, xe, Re, -he / 2, -ue / 2, he, ue), ee.restore()
      }
      drawWithFit(ee, Pe) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ee instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ee instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Pe || "object" !== typeof Pe) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Pe.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Pe.rotation && ![0, 90, 180, 270].includes(Pe.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Pe.flip && "boolean" !== typeof Pe.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Pe.crop && Fe(Pe.crop, "options.");
        const Ne = ee.canvas.width,
          Me = ee.canvas.height,
          qe = Pe.rotation ?? this.rotation,
          ye = Pe.flip ?? this.flip,
          [Ye, te] = qe % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let le, se, Qe, xe, Re = Pe.crop;
        Re && (Re = Ve(Re, Ye, te));
        const {
          sx: Le,
          sy: me,
          sWidth: he,
          sHeight: ue
        } = this._unmapSourceRegion(Pe.crop?.left ?? 0, Pe.crop?.top ?? 0, Pe.crop?.width ?? Ye, Pe.crop?.height ?? te, qe, ye);
        if ("fill" === Pe.fit) le = 0, se = 0, Qe = Ne, xe = Me;
        else {
          const [ee, qe] = Pe.crop ? [Pe.crop.width, Pe.crop.height] : [Ye, te], ye = "contain" === Pe.fit ? Math.min(Ne / ee, Me / qe) : Math.max(Ne / ee, Me / qe);
          Qe = ee * ye, xe = qe * ye, le = (Ne - Qe) / 2, se = (Me - xe) / 2
        }
        ee.save();
        const He = qe % 180 === 0 ? 1 : Qe / xe;
        ee.translate(Ne / 2, Me / 2), ye && ee.scale(-1, 1), ee.rotate(qe * Math.PI / 180), ee.scale(1 / He, He), ee.translate(-Ne / 2, -Me / 2), ee.drawImage(this.toCanvasImageSource(), Le, me, he, ue, le, se, Qe, xe), ee.restore()
      }
      _unmapSourceRegion(ee, Pe, Ne, Me, qe, ye) {
        if (ye) {
          ee = (qe % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ee - Ne
        }
        return 90 === qe ? [ee, Pe, Ne, Me] = [Pe, this.squarePixelHeight - ee - Ne, Me, Ne] : 180 === qe ? [ee, Pe] = [this.squarePixelWidth - ee - Ne, this.squarePixelHeight - Pe - Me] : 270 === qe && ([ee, Pe, Ne, Me] = [this.squarePixelWidth - Pe - Me, ee, Me, Ne]), {
          sx: ee,
          sy: Pe,
          sWidth: Ne,
          sHeight: Me
        }
      }
      _drawWithFitAndMipmapping(ee, Pe, Ne) {
        const Me = ee.width,
          qe = ee.height,
          [ye, Ye] = Ne.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          te = Ne.crop ? Ne.crop.width : ye,
          le = Ne.crop ? Ne.crop.height : Ye;
        let se = 0;
        2 * Me < te && 2 * qe < le && (se = Math.floor(Math.log2(Math.min(te / Me, le / qe))));
        const Qe = Me * 2 ** se,
          xe = qe * 2 ** se,
          {
            canvas: Re,
            context: Le,
            isNew: me
          } = se > 0 ? He(Qe, xe) : {
            canvas: ee,
            context: Pe,
            isNew: Ne.targetIsFresh
          };
        Le.imageSmoothingQuality = "high", Ne.fillBlack ? (Le.fillStyle = "black", Le.fillRect(0, 0, Qe, xe)) : me || Le.clearRect(0, 0, Qe, xe), this.drawWithFit(Le, {
          fit: Ne.fit,
          rotation: Ne.rotation,
          flip: Ne.flip,
          crop: Ne.crop
        }), Le.globalCompositeOperation = "copy";
        for (let he = se; he > 1; he--) {
          const ee = Me * 2 ** he,
            Pe = qe * 2 ** he;
          Le.drawImage(Re, 0, 0, ee, Pe, 0, 0, ee / 2, Pe / 2)
        }
        Le.globalCompositeOperation = "source-over", se > 0 && (Pe.imageSmoothingQuality = "high", Pe.globalCompositeOperation = "copy", Pe.drawImage(Re, 0, 0, 2 * Me, 2 * qe, 0, 0, Me, qe), Pe.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Me.P)(null !== this._data), this._data instanceof Qe || this._data instanceof Uint8Array) {
          const ee = this.toVideoFrame();
          return queueMicrotask((() => ee.close())), ee
        }
        return this._data
      }
      async transform(ee) {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.width && (!Number.isInteger(ee.width) || ee.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ee.height && (!Number.isInteger(ee.height) || ee.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ee.roundDimensionsTo && (!Number.isInteger(ee.roundDimensionsTo) || ee.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ee.fit && !["fill", "contain", "cover"].includes(ee.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ee.width && void 0 !== ee.height && void 0 === ee.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ee.rotate && ![0, 90, 180, 270].includes(ee.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ee.flip && "boolean" !== typeof ee.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ee.crop && Fe(ee.crop, "options."), void 0 !== ee.alpha && !["keep", "discard"].includes(ee.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Pe,
          flip: Ne
        } = (0, Me.ib)(this.rotation, this.flip, ee.rotate ?? 0, ee.flip ?? !1), [qe, ye] = Pe % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ye = ee.crop;
        Ye && (Ye = Ve(Ye, qe, ye));
        const te = Ye ? Ye.width : qe,
          le = Ye ? Ye.height : ye,
          se = te / le;
        let Qe, xe;
        void 0 !== ee.width && void 0 === ee.height ? (Qe = ee.width, xe = Qe / se) : void 0 === ee.width && void 0 !== ee.height ? (xe = ee.height, Qe = xe * se) : void 0 !== ee.width && void 0 !== ee.height ? (Qe = ee.width, xe = ee.height) : (Qe = te, xe = le), Qe = (0, Me.Rc)(Qe, ee.roundDimensionsTo ?? 1), xe = (0, Me.Rc)(xe, ee.roundDimensionsTo ?? 1);
        const Re = {
          width: Qe,
          height: xe,
          fit: ee.fit ?? "fill",
          rotation: Pe,
          flip: Ne,
          crop: Ye ?? {
            left: 0,
            top: 0,
            width: qe,
            height: ye
          },
          alpha: ee.alpha ?? "keep"
        };
        for (const Le of me) {
          let ee = Le(this, Re);
          if ((0, Me.Wb)(ee) && (ee = await ee), null !== ee) return ee
        }
        const {
          canvas: he,
          context: ue,
          isNew: Xe
        } = He(Re.width, Re.height);
        return this._drawWithFitAndMipmapping(he, ue, {
          fit: Re.fit,
          rotation: Re.rotation,
          flip: Re.flip,
          crop: Re.crop,
          targetIsFresh: Xe,
          fillBlack: "discard" === Re.alpha
        }), new Le(he, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ee) {
        if (![0, 90, 180, 270].includes(ee)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ee
      }
      setFlip(ee) {
        if ("boolean" !== typeof ee) throw new TypeError("newFlip must be a boolean.");
        this.flip = ee
      }
      setTimestamp(ee) {
        if (!Number.isFinite(ee)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ee
      }
      setDuration(ee) {
        if (!Number.isFinite(ee) || ee < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ee
      }
      setEncodeOptions(ee) {
        if (!ee || "object" !== typeof ee) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ee
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const me = [],
      he = [];
    let ue = 0;
    const He = (ee, Pe) => {
      for (const Me of he)
        if (Me.canvas.width === ee && Me.canvas.height === Pe) return Me.age = ue++, {
          canvas: Me.canvas,
          context: Me.context,
          isNew: !1
        };
      let Ne;
      if ("undefined" !== typeof OffscreenCanvas) Ne = new OffscreenCanvas(ee, Pe);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Ne = document.createElement("canvas"), Ne.width = ee, Ne.height = Pe
      }
      const qe = Ne.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!qe) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return he.length >= 3 && he.splice((0, Me.I)(he, (ee => ee.age)), 1), he.push({
        canvas: Ne,
        context: qe,
        age: ue++
      }), {
        canvas: Ne,
        context: qe,
        isNew: !0
      }
    };
    class Xe {
      constructor(ee) {
        if (void 0 !== ee) {
          if (!ee || "object" !== typeof ee) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Pe = Object.keys(Me.f);
          if (null != ee.primaries && !Pe.includes(ee.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Pe.join(", ")}.`);
          const Ne = Object.keys(Me.x);
          if (null != ee.transfer && !Ne.includes(ee.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Ne.join(", ")}.`);
          const qe = Object.keys(Me.r);
          if (null != ee.matrix && !qe.includes(ee.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${qe.join(", ")}.`);
          if (null != ee.fullRange && "boolean" !== typeof ee.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ee?.primaries ?? null, this.transfer = ee?.transfer ?? null, this.matrix = ee?.matrix ?? null, this.fullRange = ee?.fullRange ?? null
      }
      toJSON() {
        return {
          primaries: this.primaries,
          transfer: this.transfer,
          matrix: this.matrix,
          fullRange: this.fullRange
        }
      }
    }
    const de = ee => "undefined" !== typeof VideoFrame && ee instanceof VideoFrame,
      Ve = (ee, Pe, Ne) => {
        const qe = Math.min(ee.left, Pe),
          ye = Math.min(ee.top, Ne),
          Ye = Math.min(ee.width, Pe - qe),
          te = Math.min(ee.height, Ne - ye);
        return (0, Me.P)(Ye >= 0), (0, Me.P)(te >= 0), {
          left: qe,
          top: ye,
          width: Ye,
          height: te
        }
      },
      Fe = (ee, Pe) => {
        if (!ee || "object" !== typeof ee) throw new TypeError(Pe + "crop, when provided, must be an object.");
        if (!Number.isInteger(ee.left) || ee.left < 0) throw new TypeError(Pe + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ee.top) || ee.top < 0) throw new TypeError(Pe + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ee.width) || ee.width < 0) throw new TypeError(Pe + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ee.height) || ee.height < 0) throw new TypeError(Pe + "crop.height must be a non-negative integer.")
      },
      Se = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.colorSpace && !["display-p3", "srgb"].includes(ee.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ee.format && "string" !== typeof ee.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ee.layout) {
          if (!Array.isArray(ee.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Pe of ee.layout) {
            if (!Pe || "object" !== typeof Pe) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Pe.offset) || Pe.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Pe.stride) || Pe.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ee.rect) {
          if (!ee.rect || "object" !== typeof ee.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ee.rect.x && (!Number.isInteger(ee.rect.x) || ee.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ee.rect.y && (!Number.isInteger(ee.rect.y) || ee.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ee.rect.width && (!Number.isInteger(ee.rect.width) || ee.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ee.rect.height && (!Number.isInteger(ee.rect.height) || ee.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Ze = (ee, Pe, Ne) => {
        const Me = je(ee),
          qe = [];
        let ye = 0;
        for (const Ye of Me) {
          const ee = Math.ceil(Pe / Ye.widthDivisor),
            Me = Math.ceil(Ne / Ye.heightDivisor),
            te = ee * Ye.sampleBytes,
            le = te * Me;
          qe.push({
            offset: ye,
            stride: te
          }), ye += le
        }
        return qe
      },
      je = ee => {
        const Pe = (ee, Pe, Ne, Me, qe) => {
          const ye = [{
            sampleBytes: ee,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Pe,
            widthDivisor: Ne,
            heightDivisor: Me
          }, {
            sampleBytes: Pe,
            widthDivisor: Ne,
            heightDivisor: Me
          }];
          return qe && ye.push({
            sampleBytes: ee,
            widthDivisor: 1,
            heightDivisor: 1
          }), ye
        };
        switch (ee) {
          case "I420":
            return Pe(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Pe(2, 2, 2, 2, !1);
          case "I420A":
            return Pe(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Pe(2, 2, 2, 2, !0);
          case "I422":
            return Pe(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Pe(2, 2, 2, 1, !1);
          case "I422A":
            return Pe(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Pe(2, 2, 2, 1, !0);
          case "I444":
            return Pe(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Pe(2, 2, 1, 1, !1);
          case "I444A":
            return Pe(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Pe(2, 2, 1, 1, !0);
          case "NV12":
            return [{
              sampleBytes: 1,
              widthDivisor: 1,
              heightDivisor: 1
            }, {
              sampleBytes: 2,
              widthDivisor: 2,
              heightDivisor: 2
            }];
          case "RGBA":
          case "RGBX":
          case "BGRA":
          case "BGRX":
            return [{
              sampleBytes: 4,
              widthDivisor: 1,
              heightDivisor: 1
            }];
          default:
            (0, Me.L)(ee), (0, Me.P)(!1)
        }
      },
      Ke = (ee, Pe) => {
        const Ne = {
            left: 0,
            top: 0,
            width: ee.codedWidth,
            height: ee.codedHeight
          },
          Me = Pe.rect,
          qe = ze(Ne, Me, ee.codedWidth, ee.codedHeight, ee.format),
          ye = Pe.layout;
        let Ye;
        if (Pe.format && Pe.format !== ee.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Pe.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Ye = Pe.format
        } else Ye = ee.format;
        return ke(qe, Ye, ye)
      },
      ze = (ee, Pe, Ne, Me, qe) => {
        const ye = {
          ...ee
        };
        if (void 0 !== Pe) {
          if (0 === Pe.width || 0 === Pe.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Pe.x || 0) + (Pe.width || 0) > Ne) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Pe.y || 0) + (Pe.height || 0) > Me) throw new TypeError("visibleRect exceeds codedHeight.");
          ye.x = Pe.x || 0, ye.y = Pe.y || 0, ye.width = Pe.width || 0, ye.height = Pe.height || 0
        }
        if (!We(qe, ye)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return ye
      },
      We = (ee, Pe) => {
        if (null === ee) return !0;
        const Ne = je(ee);
        for (let Me = 0; Me < Ne.length; Me++) {
          const ee = Ne[Me],
            qe = ee.widthDivisor,
            ye = ee.heightDivisor;
          if ((Pe.x || 0) % qe !== 0) return !1;
          if ((Pe.y || 0) % ye !== 0) return !1
        }
        return !0
      },
      ke = (ee, Pe, Ne) => {
        const Me = je(Pe),
          qe = Me.length;
        if (void 0 !== Ne && Ne.length !== qe) throw new TypeError(`Layout must have ${qe} planes.`);
        let ye = 0;
        const Ye = [],
          te = [];
        for (let le = 0; le < qe; le++) {
          const Pe = Me[le],
            qe = Pe.sampleBytes,
            se = Pe.widthDivisor,
            Qe = Pe.heightDivisor,
            xe = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (xe.sourceTop = Math.ceil(Math.trunc(ee.y || 0) / Qe), xe.sourceHeight = Math.ceil(Math.trunc(ee.height || 0) / Qe), xe.sourceLeftBytes = Math.floor(Math.trunc(ee.x || 0) / se) * qe, xe.sourceWidthBytes = Math.floor(Math.trunc(ee.width || 0) / se) * qe, void 0 !== Ne) {
            const ee = Ne[le];
            if (ee.stride < xe.sourceWidthBytes) throw new TypeError(`Stride for plane ${le} is too small.`);
            xe.destinationOffset = ee.offset, xe.destinationStride = ee.stride
          } else xe.destinationOffset = ye, xe.destinationStride = xe.sourceWidthBytes;
          const Re = xe.destinationStride * xe.sourceHeight + xe.destinationOffset;
          if (Re > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          te.push(Re), ye = Math.max(ye, Re);
          for (let ee = 0; ee < le; ee++) {
            const Pe = Ye[ee];
            if (!(te[le] <= Pe.destinationOffset || te[ee] <= xe.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Ye.push(xe)
        }
        return {
          allocationSize: ye,
          computedLayouts: Ye
        }
      },
      De = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Je {
      constructor() {
        this._referenceCount = 0
      }
    }
    class ve {
      get microsecondTimestamp() {
        return Math.trunc(Me.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Me.v * this.duration)
      }
      constructor(ee) {
        if (this._closed = !1, we(ee)) {
          if (null === ee.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ee, this.format = ee.format, this.sampleRate = ee.sampleRate, this.numberOfFrames = ee.numberOfFrames, this.numberOfChannels = ee.numberOfChannels, this.timestamp = ee.timestamp / 1e6, this.duration = ee.numberOfFrames / ee.sampleRate
        } else if (ee instanceof Je) {
          if (this._data = ee, ee._referenceCount++, this.format = ee.getFormat(), !De.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ee.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ee.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ee.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ee.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ee || "object" !== typeof ee) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!De.has(ee.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ee.sampleRate) || ee.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ee.numberOfChannels) || 0 === ee.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ee?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Pe = ee.data.byteLength / (pe(ee.format) * ee.numberOfChannels);
          if (!Number.isInteger(Pe)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Ne;
          if (this.format = ee.format, this.sampleRate = ee.sampleRate, this.numberOfFrames = Pe, this.numberOfChannels = ee.numberOfChannels, this.timestamp = ee.timestamp, this.duration = Pe / ee.sampleRate, ee.data instanceof ArrayBuffer) Ne = new Uint8Array(ee.data);
          else {
            if (!ArrayBuffer.isView(ee.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Ne = new Uint8Array(ee.data.buffer, ee.data.byteOffset, ee.data.byteLength)
          }
          const Me = this.numberOfFrames * this.numberOfChannels * pe(this.format);
          if (Ne.byteLength < Me) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Ne
        }
        se?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ee) {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ee.planeIndex) || ee.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ee.format && !De.has(ee.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ee.frameOffset && (!Number.isInteger(ee.frameOffset) || ee.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ee.frameCount && (!Number.isInteger(ee.frameCount) || ee.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Pe = ee.format ?? this.format,
          Ne = ee.frameOffset ?? 0;
        if (Ne >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Me = void 0 !== ee.frameCount ? ee.frameCount : this.numberOfFrames - Ne;
        if (Me > this.numberOfFrames - Ne) throw new RangeError("frameCount out of range");
        const qe = pe(Pe),
          ye = Ae(Pe);
        if (ye && ee.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!ye && 0 !== ee.planeIndex) throw new RangeError("planeIndex out of range");
        return (ye ? Me : Me * this.numberOfChannels) * qe
      }
      copyTo(ee, Pe) {
        if (!(0, Me.Bb)(ee)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Pe || "object" !== typeof Pe) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Pe.planeIndex) || Pe.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Pe.format && !De.has(Pe.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Pe.frameOffset && (!Number.isInteger(Pe.frameOffset) || Pe.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Pe.frameCount && (!Number.isInteger(Pe.frameCount) || Pe.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Ne,
          frameCount: qe,
          frameOffset: ye
        } = Pe;
        let {
          planeIndex: Ye
        } = Pe, te = this.format;
        const le = Ne ?? this.format;
        if (!le) throw new Error("Destination format not determined");
        const se = this.numberOfFrames,
          Qe = this.numberOfChannels,
          xe = ye ?? 0;
        if (xe >= se) throw new RangeError("frameOffset out of range");
        const Re = void 0 !== qe ? qe : se - xe;
        if (Re > se - xe) throw new RangeError("frameCount out of range");
        const Le = pe(le),
          me = Ae(le);
        if (me && Ye >= Qe) throw new RangeError("planeIndex out of range");
        if (!me && 0 !== Ye) throw new RangeError("planeIndex out of range");
        const he = (me ? Re : Re * Qe) * Le;
        if (ee.byteLength < he) throw new RangeError("Destination buffer is too small");
        const ue = (0, Me.rd)(ee),
          He = Ue(le);
        if (we(this._data)) {
          if ((0, Me.ac)() && Qe > 2 && le !== te) return void Te(this._data, ue, te, le, Qe, Ye, xe, Re);
          try {
            return void this._data.copyTo(ee, {
              planeIndex: Ye,
              frameOffset: xe,
              frameCount: Re,
              format: le
            })
          } catch (Ze) {
            if ("f32-planar" === le) throw Ze;
            te = "f32-planar"
          }
        }
        const Xe = ne(te),
          de = pe(te),
          Ve = Ae(te);
        let Fe;
        if (this._data instanceof Je) {
          const ee = ee => {
            const Pe = this._data.getDataPlane(ee);
            if (!(Pe instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Ne = se * de * (Ve ? 1 : Qe);
            if (Pe.byteLength !== Ne) throw new TypeError(`Data plane ${ee} has invalid size. Expected exactly ${Ne} bytes, got ${Pe.byteLength} bytes.`);
            return Pe
          };
          if (Ve)
            if (me) Fe = ee(Ye), Ye = 0;
            else {
              Fe = new Uint8Array(se * de * Qe);
              for (let Pe = 0; Pe < Qe; Pe++) {
                const Ne = ee(Pe);
                Fe.set(Ne, Pe * se * de)
              }
            }
          else Fe = ee(0)
        } else if (this._data instanceof Uint8Array) Fe = this._data;
        else if ((0, Me.P)("f32-planar" === te), me) Fe = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Ye
        })), this._data.copyTo(Fe, {
          format: "f32-planar",
          planeIndex: Ye
        }), Ye = 0;
        else {
          Fe = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Qe);
          for (let ee = 0; ee < Qe; ee++) this._data.copyTo(Fe.subarray(ee * se * de, (ee + 1) * se * de), {
            format: "f32-planar",
            planeIndex: ee
          })
        }
        const Se = (0, Me.rd)(Fe);
        for (let Me = 0; Me < Re; Me++)
          if (me) {
            let ee;
            ee = Ve ? (Ye * se + (Me + xe)) * de : ((Me + xe) * Qe + Ye) * de;
            He(ue, Me * Le, Xe(Se, ee))
          } else
            for (let ee = 0; ee < Qe; ee++) {
              let Pe;
              Pe = Ve ? (ee * se + (Me + xe)) * de : ((Me + xe) * Qe + ee) * de;
              He(ue, (Me * Qe + ee) * Le, Xe(Se, Pe))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Je) {
          const ee = new ve(this._data);
          return ee.setTimestamp(this.timestamp), ee
        }
        if (we(this._data)) {
          const ee = new ve(this._data.clone());
          return ee.setTimestamp(this.timestamp), ee
        }
        return new ve({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ee) || ee < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Pe) || Pe < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ee > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Pe > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Pe < ee) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Ne = Pe - ee,
          Me = pe(this.format);
        let qe;
        if (Ae(this.format)) {
          const Pe = Ne * Me;
          if (qe = new Uint8Array(Pe * this.numberOfChannels), Ne > 0)
            for (let Me = 0; Me < this.numberOfChannels; Me++) this.copyTo(qe.subarray(Me * Pe, (Me + 1) * Pe), {
              planeIndex: Me,
              format: this.format,
              frameOffset: ee,
              frameCount: Ne
            })
        } else qe = new Uint8Array(Ne * this.numberOfChannels * Me), Ne > 0 && this.copyTo(qe, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ee,
          frameCount: Ne
        });
        return new ve({
          data: qe,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ee / this.sampleRate
        })
      }
      close() {
        this._closed || (se?.unregister(this), this._data instanceof Je ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : we(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Je ? this._createAudioDataFromData() : we(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Ae(this.format)) {
          const ee = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Pe = new ArrayBuffer(ee * this.numberOfChannels);
          for (let Ne = 0; Ne < this.numberOfChannels; Ne++) this.copyTo(new Uint8Array(Pe, Ne * ee, ee), {
            planeIndex: Ne,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Pe
          })
        } {
          const ee = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ee, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ee
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ee = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Pe = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Ne = 0; Ne < this.numberOfChannels; Ne++) this.copyTo(Pe, {
          planeIndex: Ne,
          format: "f32-planar"
        }), ee.copyToChannel(Pe, Ne);
        return ee
      }
      setTimestamp(ee) {
        if (!Number.isFinite(ee)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ee
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ee, Pe) {
        if (!(ee instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ne = ee.numberOfChannels,
          Me = ee.sampleRate,
          qe = ee.length,
          ye = Math.floor(24e4 / Ne);
        let Ye = 0,
          te = qe;
        for (; te > 0;) {
          const qe = Math.min(ye, te),
            le = new Float32Array(Ne * qe);
          for (let Pe = 0; Pe < Ne; Pe++) ee.copyFromChannel(le.subarray(Pe * qe, (Pe + 1) * qe), Pe, Ye);
          yield new ve({
            format: "f32-planar",
            sampleRate: Me,
            numberOfFrames: qe,
            numberOfChannels: Ne,
            timestamp: Pe + Ye / Me,
            data: le
          }), Ye += qe, te -= qe
        }
      }
      static fromAudioBuffer(ee, Pe) {
        if (!(ee instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ne = ee.numberOfChannels,
          Me = ee.sampleRate,
          qe = ee.length,
          ye = Math.floor(24e4 / Ne);
        let Ye = 0,
          te = qe;
        const le = [];
        for (; te > 0;) {
          const qe = Math.min(ye, te),
            se = new Float32Array(Ne * qe);
          for (let Pe = 0; Pe < Ne; Pe++) ee.copyFromChannel(se.subarray(Pe * qe, (Pe + 1) * qe), Pe, Ye);
          const Qe = new ve({
            format: "f32-planar",
            sampleRate: Me,
            numberOfFrames: qe,
            numberOfChannels: Ne,
            timestamp: Pe + Ye / Me,
            data: se
          });
          le.push(Qe), Ye += qe, te -= qe
        }
        return le
      }
    }
    const pe = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return 1;
          case "s16":
          case "s16-planar":
            return 2;
          case "s32":
          case "s32-planar":
          case "f32":
          case "f32-planar":
            return 4;
          default:
            throw new Error("Unknown AudioSampleFormat")
        }
      },
      Ae = ee => {
        switch (ee) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      ne = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return (ee, Pe) => (ee.getUint8(Pe) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ee, Pe) => ee.getInt16(Pe, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ee, Pe) => ee.getInt32(Pe, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ee, Pe) => ee.getFloat32(Pe, !0)
        }
      },
      Ue = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return (ee, Pe, Ne) => ee.setUint8(Pe, (0, Me.$)(Math.round(128 * Ne) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ee, Pe, Ne) => ee.setInt16(Pe, (0, Me.$)(Math.round(32768 * Ne), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ee, Pe, Ne) => ee.setInt32(Pe, (0, Me.$)(Math.round(2147483648 * Ne), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ee, Pe, Ne) => ee.setFloat32(Pe, Ne, !0)
        }
      },
      we = ee => "undefined" !== typeof AudioData && ee instanceof AudioData,
      Ee = ee => {
        switch (ee) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ee
        }
      },
      Te = (ee, Pe, Ne, qe, ye, Ye, te, le) => {
        const se = ne(Ne),
          Qe = Ue(qe),
          xe = pe(Ne),
          Re = pe(qe),
          Le = Ae(Ne);
        if (Ae(qe))
          if (Le) {
            const qe = new ArrayBuffer(le * xe),
              ye = (0, Me.rd)(qe);
            ee.copyTo(qe, {
              planeIndex: Ye,
              frameOffset: te,
              frameCount: le,
              format: Ne
            });
            for (let ee = 0; ee < le; ee++) {
              Qe(Pe, ee * Re, se(ye, ee * xe))
            }
          } else {
            const qe = new ArrayBuffer(le * ye * xe),
              Le = (0, Me.rd)(qe);
            ee.copyTo(qe, {
              planeIndex: 0,
              frameOffset: te,
              frameCount: le,
              format: Ne
            });
            for (let ee = 0; ee < le; ee++) {
              Qe(Pe, ee * Re, se(Le, (ee * ye + Ye) * xe))
            }
          }
        else if (Le) {
          const qe = new ArrayBuffer(le * xe),
            Ye = (0, Me.rd)(qe);
          for (let Me = 0; Me < ye; Me++) {
            ee.copyTo(qe, {
              planeIndex: Me,
              frameOffset: te,
              frameCount: le,
              format: Ne
            });
            for (let ee = 0; ee < le; ee++) {
              Qe(Pe, (ee * ye + Me) * Re, se(Ye, ee * xe))
            }
          }
        } else {
          const qe = new ArrayBuffer(le * ye * xe),
            Ye = (0, Me.rd)(qe);
          ee.copyTo(qe, {
            planeIndex: 0,
            frameOffset: te,
            frameCount: le,
            format: Ne
          });
          for (let ee = 0; ee < le; ee++)
            for (let Ne = 0; Ne < ye; Ne++) {
              const Me = ee * ye + Ne;
              Qe(Pe, Me * Re, se(Ye, Me * xe))
            }
        }
      },
      oe = (ee, Pe) => {
        const Ne = ee.allocationSize({
            format: Pe,
            planeIndex: 0
          }),
          Me = new ArrayBuffer(Ne);
        return ee.copyTo(Me, {
          format: Pe,
          planeIndex: 0
        }), new ve({
          data: Me,
          format: Pe,
          numberOfChannels: ee.numberOfChannels,
          sampleRate: ee.sampleRate,
          timestamp: ee.timestamp,
          duration: ee.duration
        })
      }
  },
  42589: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => se,
      j: () => ye,
      m: () => le
    });
    const Me = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      qe = /^WEBVTT(.|\n)*?\n{2}/,
      ye = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Ye {
      constructor(ee) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ee
      }
      parse(ee) {
        let Pe;
        if (ee = ee.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Me.lastIndex = 0, !this.preambleText) {
          if (!qe.test(ee)) throw new Error("WebVTT preamble incorrect.");
          Pe = Me.exec(ee);
          const Ne = ee.slice(0, Pe?.index ?? ee.length).trimEnd();
          if (!Ne) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Ne, Pe && (ee = ee.slice(Pe.index), Me.lastIndex = 0)
        }
        for (; Pe = Me.exec(ee);) {
          const Ne = ee.slice(0, Pe.index),
            qe = Pe[1],
            ye = Pe.index + Pe[0].length,
            Ye = ee.indexOf("\n", ye) + 1,
            te = ee.slice(ye, Ye).trim();
          let se = ee.indexOf("\n\n", ye); - 1 === se && (se = ee.length);
          const Qe = le(Pe[2]),
            xe = le(Pe[3]) - Qe,
            Re = ee.slice(Ye, se).trim();
          ee = ee.slice(se).trimStart(), Me.lastIndex = 0;
          const Le = {
              timestamp: Qe / 1e3,
              duration: xe / 1e3,
              text: Re,
              identifier: qe,
              settings: te,
              notes: Ne
            },
            me = {};
          this.preambleEmitted || (me.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Le, me)
        }
      }
    }
    const te = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      le = ee => {
        const Pe = te.exec(ee);
        if (!Pe) throw new Error("Expected match.");
        return 36e5 * Number(Pe[1] || "0") + 6e4 * Number(Pe[2]) + 1e3 * Number(Pe[3]) + Number(Pe[4])
      },
      se = ee => {
        const Pe = Math.floor(ee / 36e5),
          Ne = Math.floor(ee % 36e5 / 6e4),
          Me = Math.floor(ee % 6e4 / 1e3),
          qe = ee % 1e3;
        return Pe.toString().padStart(2, "0") + ":" + Ne.toString().padStart(2, "0") + ":" + Me.toString().padStart(2, "0") + "." + qe.toString().padStart(3, "0")
      }
  },
  42601: (ee, Pe, Ne) => {
    var Me;
    Ne.d(Pe, {
      d: () => se,
      f: () => Qe,
      j: () => Re,
      m: () => Ye
    });
    var qe = Ne(42604),
      ye = Ne(42545);
    "undefined" !== typeof(Me || (Me = Ne.t(qe, 2))) && (Me || (Me = Ne.t(qe, 2)));
    class Ye extends ye.k {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ee) {
        !1 !== this._monotonicity && (this._monotonicity = ee)
      }
      _dispatchWrite(ee, Pe) {
        this.onwrite?.(ee, Pe), this._emit("write", {
          start: ee,
          end: Pe
        })
      }
      slice(ee) {
        if (!Number.isInteger(ee) || ee < 0) throw new TypeError("offset must be a non-negative integer.");
        return new xe(this, ee)
      }
    }
    const te = 65536,
      le = 2 ** 32;
    class se extends Ye {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ee || "object" !== typeof ee) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ee.onFinalize && "function" !== typeof ee.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ee, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(te, {
            maxByteLength: le
          })
        } catch {
          this._buffer = new ArrayBuffer(te), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(te);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ee) {
        let Pe = this._buffer.byteLength;
        for (; Pe < ee;) Pe *= 2;
        if (Pe !== this._buffer.byteLength) {
          if (Pe > le) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Pe);
          else {
            const ee = new ArrayBuffer(Pe),
              Ne = new Uint8Array(ee);
            Ne.set(this._bytes, 0), this._buffer = ee, this._bytes = Ne
          }
        }
      }
      _start() {}
      _write(ee, Pe) {
        this._ensureSize(Pe + ee.byteLength), this._bytes.set(ee, Pe), this._maxPos = Math.max(this._maxPos, Pe + ee.byteLength), this._dispatchWrite(Pe, Pe + ee.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ee, Pe) {
        return this._bytes.slice(ee, Pe)
      }
    }
    class Qe extends Ye {
      _start() {}
      _write(ee, Pe) {
        this._dispatchWrite(Pe, Pe + ee.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class xe extends Ye {
      constructor(ee, Pe) {
        super(), this._baseTarget = ee, this._offset = Pe
      }
      _start() {}
      _write(ee, Pe) {
        this._baseTarget._write(ee, this._offset + Pe), this._dispatchWrite(Pe, Pe + ee.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ee) {
        super._setMonotonicity(ee), this._baseTarget._setMonotonicity(ee)
      }
    }
    class Re {
      constructor(ee, Pe) {
        if (this.rootPath = ee, this.getTarget = Pe, "string" !== typeof ee) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Pe) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42584: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    const Me = "Mediabunny v1.61.3"
  },
  42595: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(42545);
    class qe {
      constructor(ee, Pe) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ee._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ee, ee._setMonotonicity(Pe), ee._writerAcquired = !0
      }
      start() {
        (0, Me.P)(!this.started), this.target._start(), this.started = !0
      }
      write(ee) {
        (0, Me.P)(this.started && !this.finalized), this.maybeTrackWrites(ee), this.target._write(ee, this.pos), this.pos += ee.byteLength
      }
      seek(ee) {
        this.pos = ee
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Me.P)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Me.P)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ee) {
        if (!this.trackedWrites) return;
        let Pe = this.getPos();
        if (Pe < this.trackedStart) {
          if (Pe + ee.byteLength <= this.trackedStart) return;
          ee = ee.subarray(this.trackedStart - Pe), Pe = 0
        }
        const Ne = Pe + ee.byteLength - this.trackedStart;
        let Me = this.trackedWrites.byteLength;
        for (; Me < Ne;) Me *= 2;
        if (Me !== this.trackedWrites.byteLength) {
          const ee = new Uint8Array(Me);
          ee.set(this.trackedWrites, 0), this.trackedWrites = ee
        }
        this.trackedWrites.set(ee, Pe - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Pe + ee.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ee = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ee
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);