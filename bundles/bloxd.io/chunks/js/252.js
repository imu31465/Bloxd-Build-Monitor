/*! For license information please see 31brog.252.5c75f590.chunk.js.LICENSE.txt */
export const id = 252;
export const ids = [252];
export const modules = {
  42233: (rr, Lr, tr) => {
    function pr() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sr(rr) {
      return rr instanceof Uint8Array && (!pr() || !Buffer.isBuffer(rr))
    }

    function Kr(rr) {
      return rr instanceof ArrayBuffer
    }

    function Cr(rr) {
      return !!pr() && Buffer.isBuffer(rr)
    }
    var br = tr(42236).b,
      kr = tr(42244).d,
      Sr = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Lr.d = function(rr) {
      if (!sr(rr) && !Kr(rr) && !Cr(rr)) throw new TypeError(Sr);
      var Lr = !1,
        tr = !1;
      sr(rr) ? Lr = !0 : Kr(rr) && (tr = !0, rr = new Uint8Array(rr));
      var pr, br, Rr, Nr = new kr(rr),
        yr = Nr.maxCompressedLength();
      if (Lr ? (pr = new Uint8Array(yr), Rr = Nr.compressToBuffer(pr)) : tr ? (pr = new ArrayBuffer(yr), br = new Uint8Array(pr), Rr = Nr.compressToBuffer(br)) : (pr = Buffer.alloc(yr), Rr = Nr.compressToBuffer(pr)), !pr.slice) {
        var qr = new Uint8Array(Array.prototype.slice.call(pr, 0, Rr));
        if (Lr) return qr;
        if (tr) return qr.buffer;
        throw new Error("Not implemented")
      }
      return pr.slice(0, Rr)
    }
  },
  42244: (rr, Lr) => {
    var tr = new Array(15);

    function pr(rr, Lr) {
      return 506832829 * rr >>> Lr
    }

    function sr(rr, Lr) {
      return rr[Lr] + (rr[Lr + 1] << 8) + (rr[Lr + 2] << 16) + (rr[Lr + 3] << 24)
    }

    function Kr(rr, Lr, tr) {
      return rr[Lr] === rr[tr] && rr[Lr + 1] === rr[tr + 1] && rr[Lr + 2] === rr[tr + 2] && rr[Lr + 3] === rr[tr + 3]
    }

    function Cr(rr, Lr, tr, pr, sr) {
      return tr <= 60 ? (pr[sr] = tr - 1 << 2, sr += 1) : tr < 256 ? (pr[sr] = 240, pr[sr + 1] = tr - 1, sr += 2) : (pr[sr] = 244, pr[sr + 1] = tr - 1 & 255, pr[sr + 2] = tr - 1 >>> 8, sr += 3),
        function(rr, Lr, tr, pr, sr) {
          var Kr;
          for (Kr = 0; Kr < sr; Kr++) tr[pr + Kr] = rr[Lr + Kr]
        }(rr, Lr, pr, sr, tr), sr + tr
    }

    function br(rr, Lr, tr, pr) {
      return pr < 12 && tr < 2048 ? (rr[Lr] = 1 + (pr - 4 << 2) + (tr >>> 8 << 5), rr[Lr + 1] = 255 & tr, Lr + 2) : (rr[Lr] = 2 + (pr - 1 << 2), rr[Lr + 1] = 255 & tr, rr[Lr + 2] = tr >>> 8, Lr + 3)
    }

    function kr(rr, Lr, tr, pr) {
      for (; pr >= 68;) Lr = br(rr, Lr, tr, 64), pr -= 64;
      return pr > 64 && (Lr = br(rr, Lr, tr, 60), pr -= 60), br(rr, Lr, tr, pr)
    }

    function Sr(rr, Lr, br, Sr, Rr) {
      for (var Nr = 1; 1 << Nr <= br && Nr <= 14;) Nr += 1;
      var yr = 32 - (Nr -= 1);
      "undefined" === typeof tr[Nr] && (tr[Nr] = new Uint16Array(1 << Nr));
      var qr, Br = tr[Nr];
      for (qr = 0; qr < Br.length; qr++) Br[qr] = 0;
      var ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr = Lr + br,
        ur = Lr,
        Hr = Lr,
        Er = !0;
      if (br >= 15)
        for (ar = fr - 15, Zr = pr(sr(rr, Lr += 1), yr); Er;) {
          xr = 32, vr = Lr;
          do {
            if (er = Zr, jr = xr >>> 5, xr += 1, vr = (Lr = vr) + jr, Lr > ar) {
              Er = !1;
              break
            }
            Zr = pr(sr(rr, vr), yr), wr = ur + Br[er], Br[er] = Lr - ur
          } while (!Kr(rr, Lr, wr));
          if (!Er) break;
          Rr = Cr(rr, Hr, Lr - Hr, Sr, Rr);
          do {
            for (gr = Lr, cr = 4; Lr + cr < fr && rr[Lr + cr] === rr[wr + cr];) cr += 1;
            if (Lr += cr, Rr = kr(Sr, Rr, gr - wr, cr), Hr = Lr, Lr >= ar) {
              Er = !1;
              break
            }
            Br[pr(sr(rr, Lr - 1), yr)] = Lr - 1 - ur, wr = ur + Br[lr = pr(sr(rr, Lr), yr)], Br[lr] = Lr - ur
          } while (Kr(rr, Lr, wr));
          if (!Er) break;
          Zr = pr(sr(rr, Lr += 1), yr)
        }
      return Hr < fr && (Rr = Cr(rr, Hr, fr - Hr, Sr, Rr)), Rr
    }

    function Rr(rr) {
      this.array = rr
    }
    Rr.prototype.maxCompressedLength = function() {
      var rr = this.array.length;
      return 32 + rr + Math.floor(rr / 6)
    }, Rr.prototype.compressToBuffer = function(rr) {
      var Lr, tr = this.array,
        pr = tr.length,
        sr = 0,
        Kr = 0;
      for (Kr = function(rr, Lr, tr) {
          do {
            Lr[tr] = 127 & rr, (rr >>>= 7) > 0 && (Lr[tr] += 128), tr += 1
          } while (rr > 0);
          return tr
        }(pr, rr, Kr); sr < pr;) Kr = Sr(tr, sr, Lr = Math.min(pr - sr, 65536), rr, Kr), sr += Lr;
      return Kr
    }, Lr.d = Rr
  },
  42236: (rr, Lr) => {
    var tr = [0, 255, 65535, 16777215, 4294967295];

    function pr(rr, Lr, tr, pr, sr) {
      var Kr;
      for (Kr = 0; Kr < sr; Kr++) tr[pr + Kr] = rr[Lr + Kr]
    }

    function sr(rr, Lr, tr, pr) {
      var sr;
      for (sr = 0; sr < pr; sr++) rr[Lr + sr] = rr[Lr - tr + sr]
    }

    function Kr(rr) {
      this.array = rr, this.pos = 0
    }
    Kr.prototype.readUncompressedLength = function() {
      for (var rr, Lr, tr = 0, pr = 0; pr < 32 && this.pos < this.array.length;) {
        if (rr = this.array[this.pos], this.pos += 1, (Lr = 127 & rr) << pr >>> pr !== Lr) return -1;
        if (tr |= Lr << pr, rr < 128) return tr;
        pr += 7
      }
      return -1
    }, Kr.prototype.uncompressToBuffer = function(rr) {
      for (var Lr, Kr, Cr, br, kr = this.array, Sr = kr.length, Rr = this.pos, Nr = 0; Rr < kr.length;)
        if (Lr = kr[Rr], Rr += 1, 0 === (3 & Lr)) {
          if ((Kr = 1 + (Lr >>> 2)) > 60) {
            if (Rr + 3 >= Sr) return !1;
            Cr = Kr - 60, Kr = 1 + ((Kr = kr[Rr] + (kr[Rr + 1] << 8) + (kr[Rr + 2] << 16) + (kr[Rr + 3] << 24)) & tr[Cr]), Rr += Cr
          }
          if (Rr + Kr > Sr) return !1;
          pr(kr, Rr, rr, Nr, Kr), Rr += Kr, Nr += Kr
        } else {
          switch (3 & Lr) {
            case 1:
              Kr = 4 + (Lr >>> 2 & 7), br = kr[Rr] + (Lr >>> 5 << 8), Rr += 1;
              break;
            case 2:
              if (Rr + 1 >= Sr) return !1;
              Kr = 1 + (Lr >>> 2), br = kr[Rr] + (kr[Rr + 1] << 8), Rr += 2;
              break;
            case 3:
              if (Rr + 3 >= Sr) return !1;
              Kr = 1 + (Lr >>> 2), br = kr[Rr] + (kr[Rr + 1] << 8) + (kr[Rr + 2] << 16) + (kr[Rr + 3] << 24), Rr += 4
          }
          if (0 === br || br > Nr) return !1;
          sr(rr, Nr, br, Kr), Nr += Kr
        } return !0
    }, Lr.b = Kr
  },
  38044: rr => {
    rr.exports = function(rr, Lr, tr, pr) {
      var sr = self || window;
      try {
        try {
          var Kr;
          try {
            Kr = new sr.Blob([rr])
          } catch (Sr) {
            (Kr = new(sr.BlobBuilder || sr.WebKitBlobBuilder || sr.MozBlobBuilder || sr.MSBlobBuilder)).append(rr), Kr = Kr.getBlob()
          }
          var Cr = sr.URL || sr.webkitURL,
            br = Cr.createObjectURL(Kr),
            kr = new sr[Lr](br, tr);
          return Cr.revokeObjectURL(br), kr
        } catch (Sr) {
          return new sr[Lr]("data:application/javascript,".concat(encodeURIComponent(rr)), tr)
        }
      } catch (Sr) {
        if (!pr) throw Error("Inline worker is not supported");
        return new sr[Lr](pr, tr)
      }
    }
  },
  42369: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      e: () => sr,
      i: () => Sr,
      j: () => qr,
      l: () => Cr,
      o: () => Br
    });
    var pr = tr(42378);
    const sr = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Kr = [-1, 1, 2, 3, 4, 5, 6, 8],
      Cr = rr => {
        if (!rr || rr.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Lr = new pr.d(rr),
          tr = br(Lr),
          {
            frequencyIndex: sr,
            sampleRate: Cr
          } = kr(Lr),
          Sr = Lr.readBits(4);
        let Rr = null;
        Sr >= 1 && Sr <= 7 && (Rr = Kr[Sr]);
        let Nr = tr,
          yr = !1,
          qr = Cr;
        if (5 === tr || 29 === tr) yr = 29 === tr, qr = kr(Lr).sampleRate, Nr = br(Lr), 22 === Nr && Lr.skipBits(4);
        else
          for (; Lr.getBitsLeft() > 15;) {
            const rr = Lr.pos;
            if (695 === Lr.readBits(11)) {
              5 === br(Lr) && Lr.readBits(1) && (qr = kr(Lr).sampleRate, Lr.getBitsLeft() > 11 && 1352 === Lr.readBits(11) && (yr = !!Lr.readBits(1)));
              break
            }
            Lr.pos = rr + 1
          }
        return null !== Rr && Rr > 1 && (yr = !1), {
          objectType: tr,
          coreObjectType: Nr,
          frequencyIndex: sr,
          channelConfiguration: Sr,
          outputSampleRate: qr,
          outputNumberOfChannels: yr && 1 === Rr ? 2 : Rr
        }
      },
      br = rr => {
        const Lr = rr.readBits(5);
        return 31 === Lr ? 32 + rr.readBits(6) : Lr
      },
      kr = rr => {
        const Lr = rr.readBits(4);
        return 15 === Lr ? {
          frequencyIndex: Lr,
          sampleRate: rr.readBits(24)
        } : {
          frequencyIndex: Lr,
          sampleRate: Lr < sr.length ? sr[Lr] : null
        }
      },
      Sr = rr => {
        const Lr = 5 === rr.objectType || 29 === rr.objectType,
          tr = 29 === rr.objectType,
          sr = Lr ? rr.outputSampleRate / 2 : rr.outputSampleRate,
          Cr = tr ? 1 : rr.outputNumberOfChannels,
          br = Kr.indexOf(Cr);
        if (-1 === br) throw new TypeError(`Unsupported number of channels: ${rr.outputNumberOfChannels}`);
        let kr = 16;
        rr.objectType >= 32 && (kr += 6), 15 === yr(sr) && (kr += 24), Lr && (kr += 9, 15 === yr(rr.outputSampleRate) && (kr += 24));
        const Sr = Math.ceil(kr / 8),
          qr = new Uint8Array(Sr),
          Br = new pr.d(qr);
        return Rr(Br, rr.objectType), Nr(Br, sr), Br.writeBits(4, br), Lr && (Nr(Br, rr.outputSampleRate), Rr(Br, 2)), Br.writeBits(3, 0), qr
      },
      Rr = (rr, Lr) => {
        Lr < 32 ? rr.writeBits(5, Lr) : (rr.writeBits(5, 31), rr.writeBits(6, Lr - 32))
      },
      Nr = (rr, Lr) => {
        const tr = yr(Lr);
        rr.writeBits(4, tr), 15 === tr && rr.writeBits(24, Lr)
      },
      yr = rr => {
        const Lr = sr.indexOf(rr);
        return -1 === Lr ? 15 : Lr
      },
      qr = rr => {
        const Lr = new Uint8Array(7),
          tr = new pr.d(Lr),
          {
            coreObjectType: sr,
            frequencyIndex: Kr,
            channelConfiguration: Cr
          } = rr,
          br = sr - 1;
        return tr.writeBits(12, 4095), tr.writeBits(1, 0), tr.writeBits(2, 0), tr.writeBits(1, 1), tr.writeBits(2, br), tr.writeBits(4, Kr), tr.writeBits(1, 0), tr.writeBits(3, Cr), tr.writeBits(1, 0), tr.writeBits(1, 0), tr.writeBits(1, 0), tr.writeBits(1, 0), tr.skipBits(13), tr.writeBits(11, 2047), tr.writeBits(2, 0), {
          header: Lr,
          bitstream: tr
        }
      },
      Br = (rr, Lr) => {
        rr.pos = 30, rr.writeBits(13, Lr)
      }
  },
  42378: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    class pr {
      constructor(rr) {
        this.bytes = rr, this.pos = 0
      }
      seekToByte(rr) {
        this.pos = 8 * rr
      }
      readBit() {
        const rr = Math.floor(this.pos / 8),
          Lr = this.bytes[rr] ?? 0,
          tr = 7 - (7 & this.pos),
          pr = (Lr & 1 << tr) >> tr;
        return this.pos++, pr
      }
      readBits(rr) {
        if (1 === rr) return this.readBit();
        let Lr = 0;
        for (let tr = 0; tr < rr; tr++) Lr <<= 1, Lr |= this.readBit();
        return Lr
      }
      writeBits(rr, Lr) {
        const tr = this.pos + rr;
        for (let pr = this.pos; pr < tr; pr++) {
          const rr = Math.floor(pr / 8);
          let sr = this.bytes[rr];
          const Kr = 7 - (7 & pr);
          sr &= ~(1 << Kr), sr |= (Lr & 1 << tr - pr - 1) >> tr - pr - 1 << Kr, this.bytes[rr] = sr
        }
        this.pos = tr
      }
      copyBits(rr, Lr) {
        let tr = 0;
        for (; tr < rr - 7; tr += 8) this.writeBits(8, Lr.readBits(8));
        const pr = rr - tr;
        pr > 0 && this.writeBits(pr, Lr.readBits(pr))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const rr = this.pos / 8,
          Lr = this.bytes[rr] ?? 0;
        return this.pos += 8, Lr
      }
      skipBits(rr) {
        this.pos += rr
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const rr = new pr(this.bytes);
        return rr.pos = this.pos, rr
      }
    }
  },
  42389: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Ur,
      h: () => kr,
      j: () => rL,
      m: () => Qr,
      n: () => Sr,
      o: () => Ir,
      p: () => BL,
      q: () => Zr,
      r: () => vr,
      t: () => Vr,
      v: () => jr,
      z: () => Wr,
      A: () => Gr,
      E: () => dr,
      B: () => wr,
      G: () => Hr,
      I: () => Br,
      L: () => ur,
      P: () => Or,
      Q: () => yr,
      U: () => qr,
      W: () => zr,
      X: () => NL,
      Z: () => tL,
      ab: () => mr,
      eb: () => Xr,
      fb: () => hr,
      jb: () => xr,
      lb: () => Jr
    });
    var pr = tr(42383),
      sr = tr(42347),
      Kr = tr(42395);
    const Cr = [48e3, 44100, 32e3],
      br = [24e3, 22050, 16e3];
    var kr, Sr, Rr = tr(42378),
      Nr = tr(42404);
    ! function(rr) {
      rr[rr.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", rr[rr.SLICE_DPA = 2] = "SLICE_DPA", rr[rr.SLICE_DPB = 3] = "SLICE_DPB", rr[rr.SLICE_DPC = 4] = "SLICE_DPC", rr[rr.IDR = 5] = "IDR", rr[rr.SEI = 6] = "SEI", rr[rr.SPS = 7] = "SPS", rr[rr.PPS = 8] = "PPS", rr[rr.AUD = 9] = "AUD", rr[rr.SPS_EXT = 13] = "SPS_EXT"
    }(kr || (kr = {})),
    function(rr) {
      rr[rr.RASL_N = 8] = "RASL_N", rr[rr.RASL_R = 9] = "RASL_R", rr[rr.BLA_W_LP = 16] = "BLA_W_LP", rr[rr.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", rr[rr.VPS_NUT = 32] = "VPS_NUT", rr[rr.SPS_NUT = 33] = "SPS_NUT", rr[rr.PPS_NUT = 34] = "PPS_NUT", rr[rr.AUD_NUT = 35] = "AUD_NUT", rr[rr.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", rr[rr.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Sr || (Sr = {}));
    const yr = function*(rr) {
        let Lr = 0,
          tr = -1;
        for (; Lr < rr.length - 2;) {
          const pr = rr.indexOf(0, Lr);
          if (-1 === pr || pr >= rr.length - 2) break;
          Lr = pr;
          let sr = 0;
          Lr + 3 < rr.length && 0 === rr[Lr + 1] && 0 === rr[Lr + 2] && 1 === rr[Lr + 3] ? sr = 4 : 0 === rr[Lr + 1] && 1 === rr[Lr + 2] && (sr = 3), 0 !== sr ? (-1 !== tr && Lr > tr && (yield {
            offset: tr,
            length: Lr - tr
          }), tr = Lr + sr, Lr = tr) : Lr++
        } - 1 !== tr && tr < rr.length && (yield {
          offset: tr,
          length: rr.length - tr
        })
      },
      qr = function*(rr, Lr) {
        let tr = 0;
        const pr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
        for (; tr + Lr <= rr.length;) {
          let rr;
          1 === Lr ? rr = pr.getUint8(tr) : 2 === Lr ? rr = pr.getUint16(tr, !1) : 3 === Lr ? rr = (0, sr.rb)(pr, tr, !1) : ((0, sr.P)(4 === Lr), rr = pr.getUint32(tr, !1)), tr += Lr, yield {
            offset: tr,
            length: rr
          }, tr += rr
        }
      },
      Br = rr => 31 & rr,
      ar = rr => {
        const Lr = [],
          tr = rr.length;
        for (let pr = 0; pr < tr; pr++) pr + 2 < tr && 0 === rr[pr] && 0 === rr[pr + 1] && 3 === rr[pr + 2] ? (Lr.push(0, 0), pr += 2) : Lr.push(rr[pr]);
        return new Uint8Array(Lr)
      },
      er = new Uint8Array([0, 0, 0, 1]),
      Zr = rr => {
        const Lr = rr.reduce(((rr, Lr) => rr + er.byteLength + Lr.byteLength), 0),
          tr = new Uint8Array(Lr);
        let pr = 0;
        for (const sr of rr) tr.set(er, pr), pr += er.byteLength, tr.set(sr, pr), pr += sr.byteLength;
        return tr
      },
      vr = (rr, Lr) => {
        const tr = rr.reduce(((rr, tr) => rr + Lr + tr.byteLength), 0),
          pr = new Uint8Array(tr);
        let Kr = 0;
        for (const Cr of rr) {
          const rr = new DataView(pr.buffer, pr.byteOffset, pr.byteLength);
          switch (Lr) {
            case 1:
              rr.setUint8(Kr, Cr.byteLength);
              break;
            case 2:
              rr.setUint16(Kr, Cr.byteLength, !1);
              break;
            case 3:
              (0, sr.cd)(rr, Kr, Cr.byteLength, !1);
              break;
            case 4:
              rr.setUint32(Kr, Cr.byteLength, !1)
          }
          Kr += Lr, pr.set(Cr, Kr), Kr += Cr.byteLength
        }
        return pr
      },
      wr = rr => {
        try {
          const Lr = [],
            tr = [],
            pr = [];
          for (const sr of yr(rr)) {
            const Kr = rr.subarray(sr.offset, sr.offset + sr.length),
              Cr = Br(Kr[0]);
            Cr === kr.SPS ? Lr.push(Kr) : Cr === kr.PPS ? tr.push(Kr) : Cr === kr.SPS_EXT && pr.push(Kr)
          }
          if (0 === Lr.length) return null;
          if (0 === tr.length) return null;
          const Kr = Lr[0],
            Cr = cr(Kr);
          (0, sr.P)(null !== Cr);
          const br = 100 === Cr.profileIdc || 110 === Cr.profileIdc || 122 === Cr.profileIdc || 144 === Cr.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Cr.profileIdc,
            profileCompatibility: Cr.constraintFlags,
            avcLevelIndication: Cr.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Lr,
            pictureParameterSets: tr,
            chromaFormat: br ? Cr.chromaFormatIdc : null,
            bitDepthLumaMinus8: br ? Cr.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: br ? Cr.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: br ? pr : null
          }
        } catch (Lr) {
          return Kr.c._error("Error building AVC Decoder Configuration Record:", Lr), null
        }
      },
      xr = rr => {
        const Lr = [];
        Lr.push(rr.configurationVersion), Lr.push(rr.avcProfileIndication), Lr.push(rr.profileCompatibility), Lr.push(rr.avcLevelIndication), Lr.push(252 | 3 & rr.lengthSizeMinusOne), Lr.push(224 | 31 & rr.sequenceParameterSets.length);
        for (const tr of rr.sequenceParameterSets) {
          const rr = tr.byteLength;
          Lr.push(rr >> 8), Lr.push(255 & rr);
          for (let pr = 0; pr < rr; pr++) Lr.push(tr[pr])
        }
        Lr.push(rr.pictureParameterSets.length);
        for (const tr of rr.pictureParameterSets) {
          const rr = tr.byteLength;
          Lr.push(rr >> 8), Lr.push(255 & rr);
          for (let pr = 0; pr < rr; pr++) Lr.push(tr[pr])
        }
        if ((100 === rr.avcProfileIndication || 110 === rr.avcProfileIndication || 122 === rr.avcProfileIndication || 144 === rr.avcProfileIndication) && null !== rr.chromaFormat) {
          (0, sr.P)(null !== rr.bitDepthLumaMinus8), (0, sr.P)(null !== rr.bitDepthChromaMinus8), (0, sr.P)(null !== rr.sequenceParameterSetExt), Lr.push(252 | 3 & rr.chromaFormat), Lr.push(248 | 7 & rr.bitDepthLumaMinus8), Lr.push(248 | 7 & rr.bitDepthChromaMinus8), Lr.push(rr.sequenceParameterSetExt.length);
          for (const tr of rr.sequenceParameterSetExt) {
            const rr = tr.byteLength;
            Lr.push(rr >> 8), Lr.push(255 & rr);
            for (let pr = 0; pr < rr; pr++) Lr.push(tr[pr])
          }
        }
        return new Uint8Array(Lr)
      },
      jr = rr => {
        try {
          const Lr = (0, sr.nd)(rr);
          let tr = 0;
          const pr = Lr.getUint8(tr++),
            Kr = Lr.getUint8(tr++),
            Cr = Lr.getUint8(tr++),
            br = Lr.getUint8(tr++),
            kr = 3 & Lr.getUint8(tr++),
            Sr = 31 & Lr.getUint8(tr++),
            Rr = [];
          for (let sr = 0; sr < Sr; sr++) {
            const pr = Lr.getUint16(tr, !1);
            tr += 2, Rr.push(rr.subarray(tr, tr + pr)), tr += pr
          }
          const Nr = Lr.getUint8(tr++),
            yr = [];
          for (let sr = 0; sr < Nr; sr++) {
            const pr = Lr.getUint16(tr, !1);
            tr += 2, yr.push(rr.subarray(tr, tr + pr)), tr += pr
          }
          const qr = {
            configurationVersion: pr,
            avcProfileIndication: Kr,
            profileCompatibility: Cr,
            avcLevelIndication: br,
            lengthSizeMinusOne: kr,
            sequenceParameterSets: Rr,
            pictureParameterSets: yr,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Kr || 110 === Kr || 122 === Kr || 144 === Kr) && tr + 4 <= rr.length) {
            const pr = 3 & Lr.getUint8(tr++),
              sr = 7 & Lr.getUint8(tr++),
              Kr = 7 & Lr.getUint8(tr++),
              Cr = Lr.getUint8(tr++);
            qr.chromaFormat = pr, qr.bitDepthLumaMinus8 = sr, qr.bitDepthChromaMinus8 = Kr;
            const br = [];
            for (let kr = 0; kr < Cr; kr++) {
              const pr = Lr.getUint16(tr, !1);
              tr += 2, br.push(rr.subarray(tr, tr + pr)), tr += pr
            }
            qr.sequenceParameterSetExt = br
          }
          return qr
        } catch (Lr) {
          return Kr.c._error("Error deserializing AVC Decoder Configuration Record:", Lr), null
        }
      },
      gr = {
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
      cr = rr => {
        try {
          const Lr = ar(rr),
            tr = new Rr.d(Lr);
          tr.skipBits(1), tr.skipBits(2);
          if (7 !== tr.readBits(5)) return null;
          const Kr = tr.readAlignedByte(),
            Cr = tr.readAlignedByte(),
            br = tr.readAlignedByte();
          (0, sr.Ec)(tr);
          let kr = 1,
            Sr = 0,
            Nr = 0,
            yr = 0;
          if (100 === Kr || 110 === Kr || 122 === Kr || 244 === Kr || 44 === Kr || 83 === Kr || 86 === Kr || 118 === Kr || 128 === Kr) {
            kr = (0, sr.Ec)(tr), 3 === kr && (yr = tr.readBits(1)), Sr = (0, sr.Ec)(tr), Nr = (0, sr.Ec)(tr), tr.skipBits(1);
            if (tr.readBits(1))
              for (let rr = 0; rr < (3 !== kr ? 8 : 12); rr++) {
                if (tr.readBits(1)) {
                  const Lr = rr < 6 ? 16 : 64;
                  let pr = 8,
                    Kr = 8;
                  for (let rr = 0; rr < Lr; rr++) {
                    if (0 !== Kr) {
                      Kr = (pr + (0, sr.Ic)(tr) + 256) % 256
                    }
                    pr = 0 === Kr ? pr : Kr
                  }
                }
              }
          }(0, sr.Ec)(tr);
          const qr = (0, sr.Ec)(tr);
          if (0 === qr)(0, sr.Ec)(tr);
          else if (1 === qr) {
            tr.skipBits(1), (0, sr.Ic)(tr), (0, sr.Ic)(tr);
            const rr = (0, sr.Ec)(tr);
            for (let Lr = 0; Lr < rr; Lr++)(0, sr.Ic)(tr)
          }(0, sr.Ec)(tr), tr.skipBits(1);
          const Br = (0, sr.Ec)(tr),
            er = (0, sr.Ec)(tr),
            Zr = 16 * (Br + 1),
            vr = 16 * (er + 1);
          let wr = Zr,
            xr = vr;
          const jr = tr.readBits(1);
          jr || tr.skipBits(1), tr.skipBits(1);
          if (tr.readBits(1)) {
            const rr = (0, sr.Ec)(tr),
              Lr = (0, sr.Ec)(tr),
              pr = (0, sr.Ec)(tr),
              Kr = (0, sr.Ec)(tr);
            let Cr, br;
            if (0 === (0 === yr ? kr : 0)) Cr = 1, br = 2 - jr;
            else {
              Cr = 3 === kr ? 1 : 2, br = (1 === kr ? 2 : 1) * (2 - jr)
            }
            wr -= Cr * (rr + Lr), xr -= br * (pr + Kr)
          }
          let cr = 2,
            fr = 2,
            ur = 2,
            Hr = 0,
            Er = {
              num: 1,
              den: 1
            },
            Yr = null,
            Fr = null,
            ir = null,
            nr = null;
          const Dr = tr.pos;
          if (tr.readBits(1)) {
            if (tr.readBits(1)) {
              const rr = tr.readBits(8);
              if (255 === rr) Er = {
                num: tr.readBits(16),
                den: tr.readBits(16)
              };
              else {
                const Lr = gr[rr];
                Lr && (Er = Lr)
              }
            }
            tr.readBits(1) && tr.skipBits(1);
            if (tr.readBits(1)) {
              tr.skipBits(3), Hr = tr.readBits(1);
              tr.readBits(1) && (cr = tr.readBits(8), fr = tr.readBits(8), ur = tr.readBits(8))
            }
            tr.readBits(1) && ((0, sr.Ec)(tr), (0, sr.Ec)(tr));
            tr.readBits(1) && (tr.skipBits(32), tr.skipBits(32), tr.skipBits(1));
            const rr = tr.readBits(1);
            rr && lr(tr);
            const Lr = tr.readBits(1);
            Lr && lr(tr), (rr || Lr) && tr.skipBits(1), tr.skipBits(1), ir = tr.pos, nr = tr.readBits(1), nr && (tr.skipBits(1), (0, sr.Ec)(tr), (0, sr.Ec)(tr), (0, sr.Ec)(tr), (0, sr.Ec)(tr), Yr = (0, sr.Ec)(tr), Fr = (0, sr.Ec)(tr))
          }
          if (null === Yr) {
            (0, sr.P)(null === Fr);
            if (44 !== Kr && 86 !== Kr && 100 !== Kr && 110 !== Kr && 122 !== Kr && 244 !== Kr || !(16 & Cr)) {
              const rr = Br + 1,
                Lr = (2 - jr) * (er + 1),
                tr = pr.i.find((rr => rr.level >= br)) ?? (0, sr.lc)(pr.i),
                Kr = Math.min(Math.floor(tr.maxDpbMbs / (rr * Lr)), 16);
              Yr = Kr, Fr = Kr
            } else Yr = 0, Fr = 0
          }
          return (0, sr.P)(null !== Fr), {
            emulationUnpreventedBytes: Lr,
            profileIdc: Kr,
            constraintFlags: Cr,
            levelIdc: br,
            frameMbsOnlyFlag: jr,
            chromaFormatIdc: kr,
            bitDepthLumaMinus8: Sr,
            bitDepthChromaMinus8: Nr,
            codedWidth: Zr,
            codedHeight: vr,
            displayWidth: wr,
            displayHeight: xr,
            pixelAspectRatio: Er,
            colourPrimaries: cr,
            matrixCoefficients: ur,
            transferCharacteristics: fr,
            fullRangeFlag: Hr,
            numReorderFrames: Yr,
            maxDecFrameBuffering: Fr,
            vuiParametersFlagBitOffset: Dr,
            bitstreamRestrictionFlagBitOffset: ir,
            bitstreamRestrictionFlag: nr
          }
        } catch (Lr) {
          return Kr.c._error("Error parsing AVC SPS:", Lr), null
        }
      },
      lr = rr => {
        const Lr = (0, sr.Ec)(rr);
        rr.skipBits(4), rr.skipBits(4);
        for (let tr = 0; tr <= Lr; tr++)(0, sr.Ec)(rr), (0, sr.Ec)(rr), rr.skipBits(1);
        rr.skipBits(5), rr.skipBits(5), rr.skipBits(5), rr.skipBits(5)
      },
      fr = (rr, Lr) => {
        if (Lr.description) {
          const tr = 3 & (0, sr.rd)(Lr.description)[21];
          return qr(rr, tr + 1)
        }
        return yr(rr)
      },
      ur = rr => rr >> 1 & 63,
      Hr = rr => {
        try {
          const Lr = [],
            tr = [],
            pr = [],
            Cr = [];
          for (const sr of yr(rr)) {
            const Kr = rr.subarray(sr.offset, sr.offset + sr.length),
              br = ur(Kr[0]);
            br === Sr.VPS_NUT ? Lr.push(Kr) : br === Sr.SPS_NUT ? tr.push(Kr) : br === Sr.PPS_NUT ? pr.push(Kr) : br !== Sr.PREFIX_SEI_NUT && br !== Sr.SUFFIX_SEI_NUT || Cr.push(Kr)
          }
          if (0 === tr.length || 0 === pr.length) return null;
          const br = (rr => {
            try {
              const Lr = new Rr.d(ar(rr));
              Lr.skipBits(16), Lr.readBits(4);
              const tr = Lr.readBits(3),
                pr = Lr.readBits(1),
                {
                  general_profile_space: Kr,
                  general_tier_flag: Cr,
                  general_profile_idc: br,
                  general_profile_compatibility_flags: kr,
                  general_constraint_indicator_flags: Sr,
                  general_level_idc: Nr
                } = Er(Lr, tr);
              (0, sr.Ec)(Lr);
              const yr = (0, sr.Ec)(Lr);
              let qr = 0;
              3 === yr && (qr = Lr.readBits(1));
              const Br = (0, sr.Ec)(Lr),
                er = (0, sr.Ec)(Lr);
              let Zr = Br,
                vr = er;
              if (Lr.readBits(1)) {
                const rr = (0, sr.Ec)(Lr),
                  tr = (0, sr.Ec)(Lr),
                  pr = (0, sr.Ec)(Lr),
                  Kr = (0, sr.Ec)(Lr);
                let Cr = 1,
                  br = 1;
                const kr = 0 === qr ? yr : 0;
                1 === kr ? (Cr = 2, br = 2) : 2 === kr && (Cr = 2, br = 1), Zr -= (rr + tr) * Cr, vr -= (pr + Kr) * br
              }
              const wr = (0, sr.Ec)(Lr),
                xr = (0, sr.Ec)(Lr);
              (0, sr.Ec)(Lr);
              const jr = Lr.readBits(1);
              let gr = 0;
              for (let rr = jr ? 0 : tr; rr <= tr; rr++)(0, sr.Ec)(Lr), gr = (0, sr.Ec)(Lr), (0, sr.Ec)(Lr);
              (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), Lr.readBits(1) && Lr.readBits(1) && Yr(Lr), Lr.skipBits(1), Lr.skipBits(1), Lr.readBits(1) && (Lr.skipBits(4), Lr.skipBits(4), (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), Lr.skipBits(1));
              const cr = (0, sr.Ec)(Lr);
              if (Fr(Lr, cr), Lr.readBits(1)) {
                const rr = (0, sr.Ec)(Lr);
                for (let tr = 0; tr < rr; tr++)(0, sr.Ec)(Lr), Lr.skipBits(1)
              }
              Lr.skipBits(1), Lr.skipBits(1);
              let lr = 2,
                fr = 2,
                ur = 2,
                Hr = 0,
                ir = 0,
                Dr = {
                  num: 1,
                  den: 1
                };
              if (Lr.readBits(1)) {
                const rr = nr(Lr, tr);
                Dr = rr.pixelAspectRatio, lr = rr.colourPrimaries, fr = rr.transferCharacteristics, ur = rr.matrixCoefficients, Hr = rr.fullRangeFlag, ir = rr.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Zr,
                displayHeight: vr,
                pixelAspectRatio: Dr,
                colourPrimaries: lr,
                transferCharacteristics: fr,
                matrixCoefficients: ur,
                fullRangeFlag: Hr,
                maxDecFrameBuffering: gr + 1,
                spsMaxSubLayersMinus1: tr,
                spsTemporalIdNestingFlag: pr,
                generalProfileSpace: Kr,
                generalTierFlag: Cr,
                generalProfileIdc: br,
                generalProfileCompatibilityFlags: kr,
                generalConstraintIndicatorFlags: Sr,
                generalLevelIdc: Nr,
                chromaFormatIdc: yr,
                bitDepthLumaMinus8: wr,
                bitDepthChromaMinus8: xr,
                minSpatialSegmentationIdc: ir
              }
            } catch (Lr) {
              return Kr.c._error("Error parsing HEVC SPS:", Lr), null
            }
          })(tr[0]);
          if (!br) return null;
          let kr = 0;
          if (pr.length > 0) {
            const rr = pr[0],
              Lr = new Rr.d(ar(rr));
            Lr.skipBits(16), (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), Lr.skipBits(1), Lr.skipBits(1), Lr.skipBits(3), Lr.skipBits(1), Lr.skipBits(1), (0, sr.Ec)(Lr), (0, sr.Ec)(Lr), (0, sr.Ic)(Lr), Lr.skipBits(1), Lr.skipBits(1), Lr.readBits(1) && (0, sr.Ec)(Lr), (0, sr.Ic)(Lr), (0, sr.Ic)(Lr), Lr.skipBits(1), Lr.skipBits(1), Lr.skipBits(1), Lr.skipBits(1);
            const tr = Lr.readBits(1),
              Kr = Lr.readBits(1);
            kr = tr || Kr ? tr && !Kr ? 2 : !tr && Kr ? 3 : 0 : 0
          }
          const Nr = [...Lr.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sr.VPS_NUT,
            nalUnits: Lr
          }] : [], ...tr.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sr.SPS_NUT,
            nalUnits: tr
          }] : [], ...pr.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sr.PPS_NUT,
            nalUnits: pr
          }] : [], ...Cr.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ur(Cr[0][0]),
            nalUnits: Cr
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: br.generalProfileSpace,
            generalTierFlag: br.generalTierFlag,
            generalProfileIdc: br.generalProfileIdc,
            generalProfileCompatibilityFlags: br.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: br.generalConstraintIndicatorFlags,
            generalLevelIdc: br.generalLevelIdc,
            minSpatialSegmentationIdc: br.minSpatialSegmentationIdc,
            parallelismType: kr,
            chromaFormatIdc: br.chromaFormatIdc,
            bitDepthLumaMinus8: br.bitDepthLumaMinus8,
            bitDepthChromaMinus8: br.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: br.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: br.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Nr
          }
        } catch (Lr) {
          return Kr.c._error("Error building HEVC Decoder Configuration Record:", Lr), null
        }
      },
      Er = (rr, Lr) => {
        const tr = rr.readBits(2),
          pr = rr.readBits(1),
          sr = rr.readBits(5);
        let Kr = 0;
        for (let Rr = 0; Rr < 32; Rr++) Kr = Kr << 1 | rr.readBits(1);
        const Cr = new Uint8Array(6);
        for (let Rr = 0; Rr < 6; Rr++) Cr[Rr] = rr.readBits(8);
        const br = rr.readBits(8),
          kr = [],
          Sr = [];
        for (let Rr = 0; Rr < Lr; Rr++) kr.push(rr.readBits(1)), Sr.push(rr.readBits(1));
        if (Lr > 0)
          for (let Rr = Lr; Rr < 8; Rr++) rr.skipBits(2);
        for (let Rr = 0; Rr < Lr; Rr++) kr[Rr] && rr.skipBits(88), Sr[Rr] && rr.skipBits(8);
        return {
          general_profile_space: tr,
          general_tier_flag: pr,
          general_profile_idc: sr,
          general_profile_compatibility_flags: Kr,
          general_constraint_indicator_flags: Cr,
          general_level_idc: br
        }
      },
      Yr = rr => {
        for (let Lr = 0; Lr < 4; Lr++)
          for (let tr = 0; tr < (3 === Lr ? 2 : 6); tr++) {
            if (rr.readBits(1)) {
              const tr = Math.min(64, 1 << 4 + (Lr << 1));
              Lr > 1 && (0, sr.Ic)(rr);
              for (let Lr = 0; Lr < tr; Lr++)(0, sr.Ic)(rr)
            } else(0, sr.Ec)(rr)
          }
      },
      Fr = (rr, Lr) => {
        const tr = [];
        for (let pr = 0; pr < Lr; pr++) tr[pr] = ir(rr, pr, Lr, tr)
      },
      ir = (rr, Lr, tr, pr) => {
        let Kr = 0,
          Cr = 0,
          br = 0;
        if (0 !== Lr && (Cr = rr.readBits(1)), Cr) {
          if (Lr === tr) {
            br = Lr - ((0, sr.Ec)(rr) + 1)
          } else br = Lr - 1;
          rr.readBits(1), (0, sr.Ec)(rr);
          const Cr = pr[br] ?? 0;
          for (let Lr = 0; Lr <= Cr; Lr++) {
            rr.readBits(1) || rr.readBits(1)
          }
          Kr = pr[br]
        } else {
          const Lr = (0, sr.Ec)(rr),
            tr = (0, sr.Ec)(rr);
          for (let pr = 0; pr < Lr; pr++)(0, sr.Ec)(rr), rr.readBits(1);
          for (let pr = 0; pr < tr; pr++)(0, sr.Ec)(rr), rr.readBits(1);
          Kr = Lr + tr
        }
        return Kr
      },
      nr = (rr, Lr) => {
        let tr = 2,
          pr = 2,
          Kr = 2,
          Cr = 0,
          br = 0,
          kr = {
            num: 1,
            den: 1
          };
        if (rr.readBits(1)) {
          const Lr = rr.readBits(8);
          if (255 === Lr) kr = {
            num: rr.readBits(16),
            den: rr.readBits(16)
          };
          else {
            const rr = gr[Lr];
            rr && (kr = rr)
          }
        }
        return rr.readBits(1) && rr.readBits(1), rr.readBits(1) && (rr.readBits(3), Cr = rr.readBits(1), rr.readBits(1) && (tr = rr.readBits(8), pr = rr.readBits(8), Kr = rr.readBits(8))), rr.readBits(1) && ((0, sr.Ec)(rr), (0, sr.Ec)(rr)), rr.readBits(1), rr.readBits(1), rr.readBits(1), rr.readBits(1) && ((0, sr.Ec)(rr), (0, sr.Ec)(rr), (0, sr.Ec)(rr), (0, sr.Ec)(rr)), rr.readBits(1) && (rr.readBits(32), rr.readBits(32), rr.readBits(1) && (0, sr.Ec)(rr), rr.readBits(1) && Dr(rr, !0, Lr)), rr.readBits(1) && (rr.readBits(1), rr.readBits(1), rr.readBits(1), br = (0, sr.Ec)(rr), (0, sr.Ec)(rr), (0, sr.Ec)(rr), (0, sr.Ec)(rr), (0, sr.Ec)(rr)), {
          pixelAspectRatio: kr,
          colourPrimaries: tr,
          transferCharacteristics: pr,
          matrixCoefficients: Kr,
          fullRangeFlag: Cr,
          minSpatialSegmentationIdc: br
        }
      },
      Dr = (rr, Lr, tr) => {
        let pr = !1,
          Kr = !1,
          Cr = !1;
        Lr && (pr = 1 === rr.readBits(1), Kr = 1 === rr.readBits(1), (pr || Kr) && (Cr = 1 === rr.readBits(1), Cr && (rr.readBits(8), rr.readBits(5), rr.readBits(1), rr.readBits(5)), rr.readBits(4), rr.readBits(4), Cr && rr.readBits(4), rr.readBits(5), rr.readBits(5), rr.readBits(5)));
        for (let br = 0; br <= tr; br++) {
          let Lr = !0;
          1 === rr.readBits(1) || (Lr = 1 === rr.readBits(1));
          let tr = !1;
          Lr ? (0, sr.Ec)(rr) : tr = 1 === rr.readBits(1);
          let br = 1;
          if (!tr) {
            br = (0, sr.Ec)(rr) + 1
          }
          pr && Tr(rr, br, Cr), Kr && Tr(rr, br, Cr)
        }
      },
      Tr = (rr, Lr, tr) => {
        for (let pr = 0; pr < Lr; pr++)(0, sr.Ec)(rr), (0, sr.Ec)(rr), tr && ((0, sr.Ec)(rr), (0, sr.Ec)(rr)), rr.readBits(1)
      },
      Jr = rr => {
        const Lr = [];
        Lr.push(rr.configurationVersion), Lr.push((3 & rr.generalProfileSpace) << 6 | (1 & rr.generalTierFlag) << 5 | 31 & rr.generalProfileIdc), Lr.push(rr.generalProfileCompatibilityFlags >>> 24 & 255), Lr.push(rr.generalProfileCompatibilityFlags >>> 16 & 255), Lr.push(rr.generalProfileCompatibilityFlags >>> 8 & 255), Lr.push(255 & rr.generalProfileCompatibilityFlags), Lr.push(...rr.generalConstraintIndicatorFlags), Lr.push(255 & rr.generalLevelIdc), Lr.push(240 | rr.minSpatialSegmentationIdc >> 8 & 15), Lr.push(255 & rr.minSpatialSegmentationIdc), Lr.push(252 | 3 & rr.parallelismType), Lr.push(252 | 3 & rr.chromaFormatIdc), Lr.push(248 | 7 & rr.bitDepthLumaMinus8), Lr.push(248 | 7 & rr.bitDepthChromaMinus8), Lr.push(rr.avgFrameRate >> 8 & 255), Lr.push(255 & rr.avgFrameRate), Lr.push((3 & rr.constantFrameRate) << 6 | (7 & rr.numTemporalLayers) << 3 | (1 & rr.temporalIdNested) << 2 | 3 & rr.lengthSizeMinusOne), Lr.push(255 & rr.arrays.length);
        for (const tr of rr.arrays) {
          Lr.push((1 & tr.arrayCompleteness) << 7 | 63 & tr.nalUnitType), Lr.push(tr.nalUnits.length >> 8 & 255), Lr.push(255 & tr.nalUnits.length);
          for (const rr of tr.nalUnits) {
            Lr.push(rr.length >> 8 & 255), Lr.push(255 & rr.length);
            for (let tr = 0; tr < rr.length; tr++) Lr.push(rr[tr])
          }
        }
        return new Uint8Array(Lr)
      },
      Wr = rr => {
        try {
          const Lr = (0, sr.nd)(rr);
          let tr = 0;
          const pr = Lr.getUint8(tr++),
            Kr = Lr.getUint8(tr++),
            Cr = Kr >> 6 & 3,
            br = Kr >> 5 & 1,
            kr = 31 & Kr,
            Sr = Lr.getUint32(tr, !1);
          tr += 4;
          const Rr = rr.subarray(tr, tr + 6);
          tr += 6;
          const Nr = Lr.getUint8(tr++),
            yr = (15 & Lr.getUint8(tr++)) << 8 | Lr.getUint8(tr++),
            qr = 3 & Lr.getUint8(tr++),
            Br = 3 & Lr.getUint8(tr++),
            ar = 7 & Lr.getUint8(tr++),
            er = 7 & Lr.getUint8(tr++),
            Zr = Lr.getUint16(tr, !1);
          tr += 2;
          const vr = Lr.getUint8(tr++),
            wr = vr >> 6 & 3,
            xr = vr >> 3 & 7,
            jr = vr >> 2 & 1,
            gr = 3 & vr,
            cr = Lr.getUint8(tr++),
            lr = [];
          for (let sr = 0; sr < cr; sr++) {
            const pr = Lr.getUint8(tr++),
              sr = pr >> 7 & 1,
              Kr = 63 & pr,
              Cr = Lr.getUint16(tr, !1);
            tr += 2;
            const br = [];
            for (let kr = 0; kr < Cr; kr++) {
              const pr = Lr.getUint16(tr, !1);
              tr += 2, br.push(rr.subarray(tr, tr + pr)), tr += pr
            }
            lr.push({
              arrayCompleteness: sr,
              nalUnitType: Kr,
              nalUnits: br
            })
          }
          return {
            configurationVersion: pr,
            generalProfileSpace: Cr,
            generalTierFlag: br,
            generalProfileIdc: kr,
            generalProfileCompatibilityFlags: Sr,
            generalConstraintIndicatorFlags: Rr,
            generalLevelIdc: Nr,
            minSpatialSegmentationIdc: yr,
            parallelismType: qr,
            chromaFormatIdc: Br,
            bitDepthLumaMinus8: ar,
            bitDepthChromaMinus8: er,
            avgFrameRate: Zr,
            constantFrameRate: wr,
            numTemporalLayers: xr,
            temporalIdNested: jr,
            lengthSizeMinusOne: gr,
            arrays: lr
          }
        } catch (Lr) {
          return Kr.c._error("Error deserializing HEVC Decoder Configuration Record:", Lr), null
        }
      };
    var Pr;
    ! function(rr) {
      rr[rr.audAllowed = 0] = "audAllowed", rr[rr.beforeFirstVcl = 1] = "beforeFirstVcl", rr[rr.afterFirstVcl = 2] = "afterFirstVcl", rr[rr.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", rr[rr.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Pr || (Pr = {}));
    const or = {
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
      Or = rr => {
        const Lr = new Rr.d(rr);
        if (2 !== Lr.readBits(2)) return null;
        const tr = Lr.readBits(1),
          Kr = (Lr.readBits(1) << 1) + tr;
        3 === Kr && Lr.skipBits(1);
        if (1 === Lr.readBits(1)) return null;
        if (0 !== Lr.readBits(1)) return null;
        Lr.skipBits(2);
        if (4817730 !== Lr.readBits(24)) return null;
        let Cr = 8;
        if (Kr >= 2) {
          Cr = Lr.readBits(1) ? 12 : 10
        }
        const br = Lr.readBits(3);
        let kr = 0,
          Sr = 0;
        if (7 !== br) {
          if (Sr = Lr.readBits(1), 1 === Kr || 3 === Kr) {
            const rr = Lr.readBits(1),
              tr = Lr.readBits(1);
            kr = rr || tr ? rr && !tr ? 2 : 1 : 3, Lr.skipBits(1)
          } else kr = 1
        } else kr = 3, Sr = 1;
        const Nr = (Lr.readBits(16) + 1) * (Lr.readBits(16) + 1);
        let yr = (0, sr.lc)(pr.w).level;
        for (const sr of pr.w)
          if (Nr <= sr.maxPictureSize) {
            yr = sr.level;
            break
          } const qr = or[br];
        return {
          profile: Kr,
          level: yr,
          bitDepth: Cr,
          chromaSubsampling: kr,
          videoFullRangeFlag: Sr,
          colourPrimaries: qr?.colourPrimaries ?? 2,
          transferCharacteristics: qr?.transferCharacteristics ?? 2,
          matrixCoefficients: qr?.matrixCoefficients ?? 2
        }
      },
      Ar = function*(rr) {
        const Lr = new Rr.d(rr),
          tr = () => {
            let rr = 0;
            for (let tr = 0; tr < 8; tr++) {
              const pr = Lr.readAlignedByte();
              if (rr += (127 & pr) * 2 ** (7 * tr), !(128 & pr)) break;
              if (7 === tr && 128 & pr) return null
            }
            return rr > 2 ** 32 - 1 ? null : rr
          };
        for (; Lr.getBitsLeft() >= 8;) {
          Lr.skipBits(1);
          const pr = Lr.readBits(4),
            Kr = Lr.readBits(1),
            Cr = Lr.readBits(1);
          let br;
          if (Lr.skipBits(1), Kr && Lr.skipBits(8), Cr) {
            const rr = tr();
            if (null === rr) return;
            br = rr
          } else br = Math.floor(Lr.getBitsLeft() / 8);
          (0, sr.P)(Lr.pos % 8 === 0), yield {
            type: pr,
            data: rr.subarray(Lr.pos / 8, Lr.pos / 8 + br)
          }, Lr.skipBits(8 * br)
        }
      },
      dr = rr => {
        for (const {
            type: Lr,
            data: tr
          }
          of Ar(rr)) {
          if (1 !== Lr) continue;
          const rr = new Rr.d(tr),
            pr = rr.readBits(3),
            sr = (rr.readBits(1), rr.readBits(1));
          let Kr = 0,
            Cr = 0,
            br = 0;
          if (sr) Kr = rr.readBits(5);
          else {
            let Lr = 0;
            if (rr.readBits(1)) {
              rr.skipBits(32), rr.skipBits(32);
              if (rr.readBits(1)) {
                let Lr = 0;
                for (; Lr < 32 && !rr.readBits(1);) Lr++;
                Lr < 32 && rr.skipBits(Lr)
              }
              Lr = rr.readBits(1), Lr && (br = rr.readBits(5), rr.skipBits(32), rr.skipBits(5), rr.skipBits(5))
            }
            const tr = rr.readBits(1),
              pr = rr.readBits(5);
            for (let sr = 0; sr <= pr; sr++) {
              rr.skipBits(12);
              const pr = rr.readBits(5);
              if (0 === sr && (Kr = pr), pr > 7) {
                const Lr = rr.readBits(1);
                0 === sr && (Cr = Lr)
              }
              if (Lr) {
                if (rr.readBits(1)) {
                  const Lr = br + 1;
                  rr.skipBits(Lr), rr.skipBits(Lr), rr.skipBits(1)
                }
              }
              if (tr) {
                rr.readBits(1) && rr.skipBits(4)
              }
            }
          }
          const kr = rr.readBits(4),
            Sr = rr.readBits(4),
            Nr = kr + 1;
          rr.skipBits(Nr);
          const yr = Sr + 1;
          rr.skipBits(yr);
          let qr = 0;
          if (qr = sr ? 0 : rr.readBits(1), qr && (rr.skipBits(4), rr.skipBits(3)), rr.skipBits(1), rr.skipBits(1), rr.skipBits(1), !sr) {
            rr.skipBits(1), rr.skipBits(1), rr.skipBits(1), rr.skipBits(1);
            const Lr = rr.readBits(1);
            Lr && (rr.skipBits(1), rr.skipBits(1));
            let tr = 0;
            if (tr = rr.readBits(1) ? 2 : rr.readBits(1), tr > 0) {
              rr.readBits(1) || rr.skipBits(1)
            }
            Lr && rr.skipBits(3)
          }
          rr.skipBits(1), rr.skipBits(1), rr.skipBits(1);
          const Br = rr.readBits(1);
          let ar = 8;
          if (2 === pr && Br) {
            ar = rr.readBits(1) ? 12 : 10
          } else pr <= 2 && (ar = Br ? 10 : 8);
          let er = 0;
          1 !== pr && (er = rr.readBits(1));
          let Zr = 2,
            vr = 2,
            wr = 2;
          rr.readBits(1) && (Zr = rr.readBits(8), vr = rr.readBits(8), wr = rr.readBits(8));
          let xr = 0,
            jr = 1,
            gr = 1,
            cr = 0;
          return er ? xr = rr.readBits(1) : 1 === Zr && 13 === vr && 0 === wr ? (xr = 1, jr = 0, gr = 0) : (xr = rr.readBits(1), 0 === pr ? (jr = 1, gr = 1) : 1 === pr ? (jr = 0, gr = 0) : 12 === ar ? (jr = rr.readBits(1), gr = jr ? rr.readBits(1) : 0) : (jr = 1, gr = 0), jr && gr && (cr = rr.readBits(2))), {
            profile: pr,
            level: Kr,
            tier: Cr,
            bitDepth: ar,
            monochrome: er,
            chromaSubsamplingX: jr,
            chromaSubsamplingY: gr,
            chromaSamplePosition: cr,
            videoFullRangeFlag: xr,
            colourPrimaries: Zr,
            transferCharacteristics: vr,
            matrixCoefficients: wr
          }
        }
        return null
      },
      Ir = rr => 2 !== rr.colourPrimaries || 2 !== rr.transferCharacteristics || 2 !== rr.matrixCoefficients,
      Xr = rr => {
        const Lr = (0, sr.nd)(rr),
          tr = Lr.getUint8(9),
          pr = Lr.getUint16(10, !0),
          Kr = Lr.getUint32(12, !0),
          Cr = Lr.getInt16(16, !0),
          br = Lr.getUint8(18);
        let kr = null;
        return br && (kr = rr.subarray(19, 21 + tr)), {
          outputChannelCount: tr,
          preSkip: pr,
          inputSampleRate: Kr,
          outputGain: Cr,
          channelMappingFamily: br,
          channelMappingTable: kr
        }
      },
      Mr = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      hr = rr => {
        const Lr = rr[0] >> 3,
          tr = 3 & rr[0];
        let pr;
        return pr = 0 === tr ? 1 : 1 === tr || 2 === tr ? 2 : 63 & rr[1], {
          durationInSamples: Mr[Lr] * pr
        }
      },
      mr = rr => {
        if (rr.length < 7) throw new Error("Setup header is too short.");
        if (5 !== rr[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...rr.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Lr = rr.length,
          tr = new Uint8Array(Lr);
        for (let Rr = 0; Rr < Lr; Rr++) tr[Rr] = rr[Lr - 1 - Rr];
        const pr = new Rr.d(tr);
        let sr = 0;
        for (; pr.getBitsLeft() > 97;)
          if (1 === pr.readBits(1)) {
            sr = pr.pos;
            break
          } if (0 === sr) throw new Error("Invalid Setup header: framing bit not found.");
        let Kr = 0,
          Cr = !1,
          br = 0;
        for (; pr.getBitsLeft() >= 97;) {
          const rr = pr.pos,
            Lr = pr.readBits(8),
            tr = pr.readBits(16),
            sr = pr.readBits(16);
          if (Lr > 63 || 0 !== tr || 0 !== sr) {
            pr.pos = rr;
            break
          }
          if (pr.skipBits(1), Kr++, Kr > 64) break;
          pr.clone().readBits(6) + 1 === Kr && (Cr = !0, br = Kr)
        }
        if (!Cr) throw new Error("Invalid Setup header: mode header not found.");
        if (br > 63) throw new Error(`Unsupported mode count: ${br}.`);
        const kr = br;
        pr.pos = 0, pr.skipBits(sr);
        const Sr = Array(kr).fill(0);
        for (let Rr = kr - 1; Rr >= 0; Rr--) pr.skipBits(40), Sr[Rr] = pr.readBits(1);
        return {
          modeBlockflags: Sr
        }
      },
      Gr = (rr, Lr, tr) => {
        switch (rr) {
          case "avc":
            for (const rr of ((rr, Lr) => {
                if (Lr.description) {
                  const tr = 3 & (0, sr.rd)(Lr.description)[4];
                  return qr(rr, tr + 1)
                }
                return yr(rr)
              })(tr, Lr)) {
              const Lr = tr[rr.offset],
                pr = Br(Lr);
              if (pr >= kr.NON_IDR_SLICE && pr <= kr.SLICE_DPC) return "delta";
              if (pr === kr.IDR) return "key";
              if (pr === kr.SEI && !(0, sr.Cb)()) {
                const Lr = tr.subarray(rr.offset, rr.offset + rr.length),
                  pr = ar(Lr);
                let Kr = 1;
                do {
                  let rr = 0;
                  for (;;) {
                    const Lr = pr[Kr++];
                    if (void 0 === Lr) break;
                    if (rr += Lr, Lr < 255) break
                  }
                  let Lr = 0;
                  for (;;) {
                    const rr = pr[Kr++];
                    if (void 0 === rr) break;
                    if (Lr += rr, rr < 255) break
                  }
                  if (rr === 6) {
                    const rr = new Rr.d(pr);
                    rr.pos = 8 * Kr;
                    const Lr = (0, sr.Ec)(rr),
                      tr = rr.readBits(1);
                    if (0 === Lr && 1 === tr) return "key"
                  }
                  Kr += Lr
                } while (Kr < pr.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const rr of fr(tr, Lr)) {
              const Lr = ur(tr[rr.offset]);
              if (Lr < Sr.BLA_W_LP) return "delta";
              if (Lr <= Sr.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & tr[0]) ? "key" : "delta";
          case "vp9": {
            const rr = new Rr.d(tr);
            if (2 !== rr.readBits(2)) return null;
            const Lr = rr.readBits(1);
            3 === (rr.readBits(1) << 1) + Lr && rr.skipBits(1);
            if (rr.readBits(1)) return null;
            return 0 === rr.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let rr = !1;
            for (const {
                type: Lr,
                data: pr
              }
              of Ar(tr))
              if (1 === Lr) {
                const Lr = new Rr.d(pr);
                Lr.skipBits(4), rr = !!Lr.readBits(1)
              } else if (3 === Lr || 6 === Lr || 7 === Lr) {
              if (rr) return "key";
              const Lr = new Rr.d(pr);
              if (Lr.readBits(1)) return null;
              return 0 === Lr.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, sr.M)(rr), (0, sr.P)(!1)
        }
      };
    var Qr;
    ! function(rr) {
      rr[rr.STREAMINFO = 0] = "STREAMINFO", rr[rr.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", rr[rr.PICTURE = 6] = "PICTURE"
    }(Qr || (Qr = {}));
    const Vr = (rr, Lr, tr) => {
        const pr = [rr],
          Kr = sr.hd.encode(Nr.e);
        let Cr = new Uint8Array(4 + Kr.length),
          br = new DataView(Cr.buffer);
        br.setUint32(0, Kr.length, !0), Cr.set(Kr, 4), pr.push(Cr);
        const kr = [],
          Sr = (rr, Lr) => {
            const tr = `${rr}=${Lr}`,
              Kr = sr.hd.encode(tr);
            Cr = new Uint8Array(4 + Kr.length), br = new DataView(Cr.buffer), br.setUint32(0, Kr.length, !0), Cr.set(Kr, 4), pr.push(Cr), kr.push(rr)
          };
        for (const {
            key: Nr,
            value: ar
          }
          of(0, sr.hc)(Lr)) switch (Nr) {
          case "title":
            Sr("TITLE", ar);
            break;
          case "description":
            Sr("DESCRIPTION", ar);
            break;
          case "artist":
            Sr("ARTIST", ar);
            break;
          case "album":
            Sr("ALBUM", ar);
            break;
          case "albumArtist":
            Sr("ALBUMARTIST", ar);
            break;
          case "genre":
            Sr("GENRE", ar);
            break;
          case "date":
            Sr("DATE", ar.toISOString().slice(0, 10));
            break;
          case "comment":
            Sr("COMMENT", ar);
            break;
          case "lyrics":
            Sr("LYRICS", ar);
            break;
          case "trackNumber":
            Sr("TRACKNUMBER", ar.toString());
            break;
          case "tracksTotal":
            Sr("TRACKTOTAL", ar.toString());
            break;
          case "discNumber":
            Sr("DISCNUMBER", ar.toString());
            break;
          case "discsTotal":
            Sr("DISCTOTAL", ar.toString());
            break;
          case "beatsPerMinute":
            Sr("BPM", ar.toString());
            break;
          case "images":
            if (!tr) break;
            for (const rr of ar) {
              const Lr = "coverFront" === rr.kind ? 3 : "coverBack" === rr.kind ? 4 : 0,
                tr = new Uint8Array(rr.mimeType.length);
              for (let sr = 0; sr < rr.mimeType.length; sr++) tr[sr] = rr.mimeType.charCodeAt(sr);
              const pr = sr.hd.encode(rr.description ?? ""),
                Kr = new Uint8Array(8 + tr.length + 4 + pr.length + 16 + 4 + rr.data.length),
                Cr = (0, sr.nd)(Kr);
              Cr.setUint32(0, Lr, !1), Cr.setUint32(4, tr.length, !1), Kr.set(tr, 8), Cr.setUint32(8 + tr.length, pr.length, !1), Kr.set(pr, 12 + tr.length), Cr.setUint32(28 + tr.length + pr.length, rr.data.length, !1), Kr.set(rr.data, 32 + tr.length + pr.length);
              Sr("METADATA_BLOCK_PICTURE", (0, sr.S)(Kr))
            }
            break;
          case "raw":
            break;
          default:
            (0, sr.M)(Nr)
        }
        if (Lr.raw)
          for (const sr in Lr.raw) {
            const rr = Lr.raw[sr] ?? Lr.raw[sr.toLowerCase()];
            if ("vendor" !== sr && null != rr && !kr.includes(sr))
              if ("string" === typeof rr) Sr(sr, rr);
              else if (Array.isArray(rr)) {
              if (rr.every((rr => "string" === typeof rr)))
                for (const Lr of rr) Sr(sr, Lr)
            }
          }
        const Rr = new Uint8Array(4);
        (0, sr.nd)(Rr).setUint32(0, kr.length, !0), pr.splice(2, 0, Rr);
        const yr = pr.reduce(((rr, Lr) => rr + Lr.length), 0),
          qr = new Uint8Array(yr);
        let Br = 0;
        for (const sr of pr) qr.set(sr, Br), Br += sr.length;
        return qr
      },
      zr = rr => {
        if (rr.length < 7) return null;
        if (11 !== rr[0] || 119 !== rr[1]) return null;
        const Lr = new Rr.d(rr);
        Lr.skipBits(16), Lr.skipBits(16);
        const tr = Lr.readBits(2);
        if (3 === tr) return null;
        const pr = Lr.readBits(6),
          sr = Lr.readBits(5);
        if (sr > 8) return null;
        const Kr = Lr.readBits(3),
          Cr = Lr.readBits(3);
        0 !== (1 & Cr) && 1 !== Cr && Lr.skipBits(2), 0 !== (4 & Cr) && Lr.skipBits(2), 2 === Cr && Lr.skipBits(2);
        return {
          fscod: tr,
          bsid: sr,
          bsmod: Kr,
          acmod: Cr,
          lfeon: Lr.readBits(1),
          bitRateCode: Math.floor(pr / 2)
        }
      },
      Ur = new Uint8Array([5, 4, 65, 67, 45, 51]),
      rL = new Uint8Array([5, 4, 69, 65, 67, 51]),
      LL = [1, 2, 3, 6],
      tL = rr => {
        if (rr.length < 6) return null;
        if (11 !== rr[0] || 119 !== rr[1]) return null;
        const Lr = new Rr.d(rr);
        Lr.skipBits(16);
        const tr = Lr.readBits(2);
        if (Lr.skipBits(3), 0 !== tr && 2 !== tr) return null;
        const pr = Lr.readBits(11),
          sr = Lr.readBits(2);
        let Kr, kr = 0;
        3 === sr ? (kr = Lr.readBits(2), Kr = 3) : Kr = Lr.readBits(2);
        const Sr = Lr.readBits(3),
          Nr = Lr.readBits(1),
          yr = Lr.readBits(5);
        if (yr < 11 || yr > 16) return null;
        const qr = LL[Kr];
        let Br;
        Br = sr < 3 ? Cr[sr] / 1e3 : br[kr] / 1e3;
        return {
          dataRate: Math.round((pr + 1) * Br / (16 * qr)),
          substreams: [{
            fscod: sr,
            fscod2: kr,
            bsid: yr,
            bsmod: 0,
            acmod: Sr,
            lfeon: Nr,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      pL = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      sL = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      KL = [16, 16, 20, 20, 0, 24, 24, 0],
      CL = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      bL = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      kL = [32e3, 44100, 48e3, 0],
      SL = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      RL = [512, 1024, 2048, 4096],
      NL = rr => {
        const Lr = yL(rr),
          tr = (0, sr.nd)(rr);
        let pr = Lr ? 4 * Math.ceil(Lr.frameSize / 4) : 0,
          Kr = null;
        for (; pr + 4 <= rr.length && 1683496997 === tr.getUint32(pr);) {
          const Lr = qL(rr.subarray(pr));
          if (!Lr) break;
          Kr ??= Lr, pr += Lr.frameSize
        }
        if (Lr) return {
          frameSize: Kr ? pr : Lr.frameSize,
          sampleRate: Lr.sampleRate,
          numberOfChannels: Lr.numberOfChannels,
          sampleCount: Lr.sampleCount,
          channelLayout: Lr.channelLayout,
          pcmResolution: Lr.pcmResolution,
          bitRate: Lr.bitRate,
          core: Lr,
          hasExtensions: null !== Kr
        };
        if (!Kr?.asset) return null;
        const {
          asset: Cr
        } = Kr;
        return {
          frameSize: pr,
          sampleRate: Cr.sampleRate,
          numberOfChannels: Cr.numberOfChannels,
          sampleCount: Cr.sampleCount,
          channelLayout: Cr.channelLayout,
          pcmResolution: Cr.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      yL = rr => {
        if (rr.length < 18) return null;
        if (127 !== rr[0] || 254 !== rr[1] || 128 !== rr[2] || 1 !== rr[3]) return null;
        const Lr = new Rr.d(rr);
        if (Lr.skipBits(32), Lr.skipBits(1), 31 !== Lr.readBits(5)) return null;
        const tr = Lr.readBits(1),
          pr = Lr.readBits(7) + 1;
        if (pr % 8 !== 0) return null;
        const sr = Lr.readBits(14) + 1;
        if (sr < 96) return null;
        const Kr = Lr.readBits(6);
        if (Kr >= CL.length) return null;
        const Cr = pL[Lr.readBits(4)];
        if (0 === Cr) return null;
        const br = sL[Lr.readBits(5)];
        if (0 !== Lr.readBits(1)) return null;
        Lr.skipBits(4), Lr.skipBits(5);
        const kr = Lr.readBits(2);
        if (3 === kr) return null;
        Lr.skipBits(1), tr && Lr.skipBits(16), Lr.skipBits(7);
        const Sr = KL[Lr.readBits(3)];
        if (0 === Sr) return null;
        const Nr = 0 !== kr;
        return {
          frameSize: sr,
          sampleRate: Cr,
          numberOfChannels: CL[Kr] + (Nr ? 1 : 0),
          sampleCount: 32 * pr,
          channelLayout: bL[Kr] | (Nr ? 8 : 0),
          amode: Kr,
          lfePresent: Nr,
          bitRate: br,
          pcmResolution: Sr
        }
      },
      qL = rr => {
        if (rr.length < 10) return null;
        if (100 !== rr[0] || 88 !== rr[1] || 32 !== rr[2] || 37 !== rr[3]) return null;
        const Lr = new Rr.d(rr);
        Lr.skipBits(32), Lr.skipBits(8);
        const tr = Lr.readBits(2),
          pr = Lr.readBits(1),
          Kr = 8 + 4 * pr,
          Cr = 16 + 4 * pr;
        Lr.skipBits(Kr);
        const br = Lr.readBits(Cr) + 1,
          kr = {
            frameSize: br,
            asset: null
          };
        if (!Lr.readBits(1)) return kr;
        const Sr = kL[Lr.readBits(2)],
          Nr = 512 * (Lr.readBits(3) + 1);
        Lr.readBits(1) && Lr.skipBits(36);
        const yr = Lr.readBits(3) + 1,
          qr = Lr.readBits(3) + 1,
          Br = [];
        for (let sr = 0; sr < yr; sr++) Br.push(Lr.readBits(tr + 1));
        for (const Rr of Br) Lr.skipBits(8 * (0, sr.Ac)(Rr));
        if (Lr.readBits(1)) {
          Lr.skipBits(2);
          const rr = Lr.readBits(2) + 1 << 2,
            tr = Lr.readBits(2) + 1;
          Lr.skipBits(tr * rr)
        }
        for (let sr = 0; sr < qr; sr++) Lr.skipBits(Cr);
        Lr.skipBits(9), Lr.skipBits(3), Lr.readBits(1) && Lr.skipBits(4), Lr.readBits(1) && Lr.skipBits(24), Lr.readBits(1) && Lr.skipBits(8 * (Lr.readBits(10) + 1));
        const ar = Lr.readBits(5) + 1,
          er = SL[Lr.readBits(4)],
          Zr = Lr.readBits(8) + 1;
        let vr = 0;
        if (Lr.readBits(1) && (Zr > 2 && Lr.skipBits(1), Zr > 6 && Lr.skipBits(1), Lr.readBits(1))) {
          const rr = Lr.readBits(2) + 1 << 2;
          vr = Lr.readBits(rr)
        }
        return 0 === Sr || Lr.getBitsLeft() < 0 ? kr : {
          frameSize: br,
          asset: {
            sampleRate: er,
            numberOfChannels: Zr,
            sampleCount: Math.round(Nr * er / Sr),
            channelLayout: vr,
            pcmResolution: ar
          }
        }
      },
      BL = rr => {
        const Lr = new Uint8Array(20),
          tr = (0, sr.nd)(Lr);
        tr.setUint32(0, rr.sampleRate), tr.setUint32(4, rr.bitRate), tr.setUint32(8, rr.bitRate), Lr[12] = rr.pcmResolution;
        const pr = rr.core && !rr.hasExtensions ? 1 : 0,
          Kr = new Rr.d(Lr);
        return Kr.seekToByte(13), Kr.writeBits(2, Math.max(RL.indexOf(rr.sampleCount), 0)), Kr.writeBits(5, pr), Kr.writeBits(1, rr.core?.lfePresent ? 1 : 0), Kr.writeBits(6, rr.core?.amode ?? 0), Kr.writeBits(14, rr.core ? rr.core.frameSize - 1 : 0), Kr.writeBits(1, 0), Kr.writeBits(3, 0), Kr.writeBits(16, rr.channelLayout), Kr.writeBits(1, 0), Kr.writeBits(1, 0), Kr.writeBits(1, 0), Kr.writeBits(5, 0), Lr
      }
  },
  42383: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => gr,
      C: () => jr,
      F: () => xr,
      G: () => Yr,
      I: () => Er,
      K: () => Hr,
      N: () => ur,
      O: () => Pr,
      Q: () => or,
      S: () => Jr,
      e: () => kr,
      i: () => Rr,
      m: () => br,
      n: () => lr,
      p: () => Cr,
      r: () => Sr,
      u: () => Kr,
      w: () => yr,
      x: () => cr,
      z: () => wr
    });
    var pr = tr(42389),
      sr = tr(42347);
    const Kr = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Cr = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      br = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      kr = [...br, ...Cr],
      Sr = ["webvtt"],
      Rr = [{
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
      Nr = [{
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
      yr = [{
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
      qr = [{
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
      Br = ".01.01.01.01.00",
      ar = ".0.110.01.01.01.0",
      er = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Zr = ["dtsc", "dtsh", "dtsl", "dtse"],
      vr = [{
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
      wr = (rr, Lr, tr, pr, Kr) => {
        if ("avc" === rr) {
          const rr = 100,
            Kr = Math.ceil(Lr / 16) * Math.ceil(tr / 16),
            Cr = Rr.find((rr => Kr <= rr.maxMacroblocks && pr <= rr.maxBitrate)) ?? (0, sr.lc)(Rr),
            br = Cr ? Cr.level : 0;
          return `avc1.${rr.toString(16).padStart(2,"0")}${"00"}${br.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === rr) {
          const rr = "",
            Kr = 1,
            Cr = "6",
            br = Lr * tr,
            kr = Nr.find((rr => br <= rr.maxPictureSize && pr <= rr.maxBitrate)) ?? (0, sr.lc)(Nr),
            Sr = "B0";
          return `hev1.${rr}${Kr}.${Cr}.${kr.tier}${kr.level}.${Sr}`
        }
        if ("vp8" === rr) return "vp8";
        if ("vp9" === rr) {
          const rr = Lr * tr,
            Kr = "08";
          return `vp09.${"00"}.${(yr.find((Lr=>rr<=Lr.maxPictureSize&&pr<=Lr.maxBitrate))??(0,sr.lc)(yr)).level.toString().padStart(2,"0")}.${Kr}`
        }
        if ("av1" === rr) {
          const rr = 0,
            Kr = Lr * tr,
            Cr = qr.find((rr => Kr <= rr.maxPictureSize && pr <= rr.maxBitrate)) ?? (0, sr.lc)(qr),
            br = "08";
          return `av01.${rr}.${Cr.level.toString().padStart(2,"0")}${Cr.tier}.${br}`
        }
        if ("prores" === rr) {
          const rr = 2073600,
            sr = Math.pow(Lr * tr / rr, .95),
            Cr = vr.filter((rr => rr.alpha === Kr));
          let br = Cr[0].fourCc,
            kr = 1 / 0;
          for (const {
              fourCc: Lr,
              bitrate: tr
            }
            of Cr) {
            const rr = Math.abs(tr * sr - pr);
            rr < kr && (kr = rr, br = Lr)
          }
          return br
        }
        throw (0, sr.M)(rr), new TypeError(`Unhandled codec '${String(rr)}'.`)
      },
      xr = rr => {
        const Lr = rr.split(".");
        return [1, 1, Number(Lr[1]), 2, 1, Number(Lr[2]), 3, 1, Number(Lr[3]), 4, 1, Lr[4] ? Number(Lr[4]) : 1]
      },
      jr = rr => {
        const Lr = rr.split("."),
          tr = Number(Lr[1]),
          pr = Lr[2],
          sr = (tr << 5) + Number(pr.slice(0, -1)),
          Kr = "H" === pr.slice(-1) ? 1 : 0,
          Cr = Number(Lr[3]);
        return [129, sr, (Kr << 7) + ((8 === Cr ? 0 : 1) << 6) + ((12 === Cr ? 1 : 0) << 5) + ((Lr[4] ? Number(Lr[4]) : 0) << 4) + ((Lr[5] ? Number(Lr[5][0]) : 1) << 3) + ((Lr[5] ? Number(Lr[5][1]) : 1) << 2) + (Lr[5] ? Number(Lr[5][2]) : 0), 0]
      },
      gr = rr => {
        const {
          codec: Lr,
          codecDescription: tr,
          colorSpace: Kr,
          avcCodecInfo: Cr,
          hevcCodecInfo: br,
          vp9CodecInfo: kr,
          av1CodecInfo: Sr,
          proresFormat: Rr
        } = rr;
        if ("avc" === Lr) {
          if ((0, sr.P)(null !== rr.avcType), Cr) {
            const Lr = new Uint8Array([Cr.avcProfileIndication, Cr.profileCompatibility, Cr.avcLevelIndication]);
            return `avc${rr.avcType}.${(0,sr.W)(Lr)}`
          }
          if (!tr || tr.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${rr.avcType}.${(0,sr.W)(tr.subarray(1,4))}`
        }
        if ("hevc" === Lr) {
          let rr, Lr, pr, Kr, Cr, kr;
          if (br) rr = br.generalProfileSpace, Lr = br.generalProfileIdc, pr = (0, sr.Lc)(br.generalProfileCompatibilityFlags), Kr = br.generalTierFlag, Cr = br.generalLevelIdc, kr = [...br.generalConstraintIndicatorFlags];
          else {
            if (!tr || tr.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const br = (0, sr.nd)(tr),
              Sr = br.getUint8(1);
            rr = Sr >> 6 & 3, Lr = 31 & Sr, pr = (0, sr.Lc)(br.getUint32(2)), Kr = Sr >> 5 & 1, Cr = br.getUint8(12), kr = [];
            for (let rr = 0; rr < 6; rr++) kr.push(br.getUint8(6 + rr))
          }
          let Sr = "hev1.";
          for (Sr += ["", "A", "B", "C"][rr] + Lr, Sr += ".", Sr += pr.toString(16).toUpperCase(), Sr += ".", Sr += 0 === Kr ? "L" : "H", Sr += Cr; kr.length > 0 && 0 === kr[kr.length - 1];) kr.pop();
          return kr.length > 0 && (Sr += ".", Sr += kr.map((rr => rr.toString(16).toUpperCase())).join(".")), Sr
        }
        if ("vp8" === Lr) return "vp8";
        if ("vp9" === Lr) {
          if (!kr) {
            const Lr = rr.width * rr.height;
            let tr = (0, sr.lc)(yr).level;
            for (const rr of yr)
              if (Lr <= rr.maxPictureSize) {
                tr = rr.level;
                break
              } return `vp09.00.${tr.toString().padStart(2,"0")}.08`
          }
          let Lr = `vp09.${kr.profile.toString().padStart(2,"0")}.${kr.level.toString().padStart(2,"0")}.${kr.bitDepth.toString().padStart(2,"0")}.${kr.chromaSubsampling.toString().padStart(2,"0")}`;
          return Lr += `.${kr.colourPrimaries.toString().padStart(2,"0")}.${kr.transferCharacteristics.toString().padStart(2,"0")}.${kr.matrixCoefficients.toString().padStart(2,"0")}.${kr.videoFullRangeFlag.toString().padStart(2,"0")}`, Lr.endsWith(Br) && (Lr = Lr.slice(0, -15)), Lr
        }
        if ("av1" === Lr) {
          if (!Sr) {
            const Lr = rr.width * rr.height;
            let tr = (0, sr.lc)(yr).level;
            for (const rr of yr)
              if (Lr <= rr.maxPictureSize) {
                tr = rr.level;
                break
              } return `av01.0.${tr.toString().padStart(2,"0")}M.08`
          }
          const Lr = Sr.profile,
            tr = Sr.level.toString().padStart(2, "0"),
            Cr = Sr.tier ? "H" : "M",
            br = Sr.bitDepth.toString().padStart(2, "0"),
            kr = Sr.monochrome ? "1" : "0",
            Rr = 100 * Sr.chromaSubsamplingX + 10 * Sr.chromaSubsamplingY + 1 * (Sr.chromaSubsamplingX && Sr.chromaSubsamplingY ? Sr.chromaSamplePosition : 0);
          let Nr, qr, Br, er;
          (0, pr.o)(Sr) ? (Nr = Sr.colourPrimaries, qr = Sr.transferCharacteristics, Br = Sr.matrixCoefficients, er = Sr.videoFullRangeFlag) : (Nr = Kr?.primaries ? sr.h[Kr.primaries] : 1, qr = Kr?.transfer ? sr.z[Kr.transfer] : 1, Br = Kr?.matrix ? sr.r[Kr.matrix] : 1, er = Kr?.fullRange ? 1 : 0);
          let Zr = `av01.${Lr}.${tr}${Cr}.${br}`;
          return Zr += `.${kr}.${Rr.toString().padStart(3,"0")}`, Zr += `.${Nr.toString().padStart(2,"0")}`, Zr += `.${qr.toString().padStart(2,"0")}`, Zr += `.${Br.toString().padStart(2,"0")}`, Zr += `.${er}`, Zr.endsWith(ar) && (Zr = Zr.slice(0, -17)), Zr
        }
        if ("prores" === Lr) return Rr ?? "apch";
        throw null !== Lr && (0, sr.M)(Lr), new TypeError(`Unhandled codec '${Lr}'.`)
      },
      cr = (rr, Lr, tr) => {
        if ("aac" === rr) return Lr >= 2 && tr <= 24e3 ? "mp4a.40.29" : tr <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === rr) return "mp3";
        if ("opus" === rr) return "opus";
        if ("vorbis" === rr) return "vorbis";
        if ("flac" === rr) return "flac";
        if ("ac3" === rr) return "ac-3";
        if ("eac3" === rr) return "ec-3";
        if ("dts" === rr) return "dtsc";
        if (Cr.includes(rr)) return rr;
        throw new TypeError(`Unhandled codec '${rr}'.`)
      },
      lr = 48e3,
      fr = /^pcm-([usf])(\d+)(be)?$/,
      ur = rr => {
        if ((0, sr.P)(Cr.includes(rr)), "ulaw" === rr) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === rr) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Lr = fr.exec(rr);
        let tr;
        (0, sr.P)(Lr), tr = "u" === Lr[1] ? "unsigned" : "s" === Lr[1] ? "signed" : "float";
        return {
          dataType: tr,
          sampleSize: Number(Lr[2]) / 8,
          littleEndian: "be" !== Lr[3],
          silentValue: "pcm-u8" === rr ? 128 : 0
        }
      },
      Hr = rr => rr.startsWith("avc1") || rr.startsWith("avc3") ? "avc" : rr.startsWith("hev1") || rr.startsWith("hvc1") ? "hevc" : "vp8" === rr ? "vp8" : rr.startsWith("vp09") ? "vp9" : rr.startsWith("av01") ? "av1" : er.includes(rr) ? "prores" : "mp3" === rr || "mp4a.69" === rr || "mp4a.6B" === rr || "mp4a.6b" === rr || "mp4a.40.34" === rr ? "mp3" : rr.startsWith("mp4a.40.") || "mp4a.67" === rr ? "aac" : "opus" === rr || "Opus" === rr ? "opus" : "vorbis" === rr ? "vorbis" : "flac" === rr ? "flac" : "ac-3" === rr || "ac3" === rr ? "ac3" : "ec-3" === rr || "eac3" === rr ? "eac3" : Zr.includes(rr) ? "dts" : "ulaw" === rr ? "ulaw" : "alaw" === rr ? "alaw" : fr.test(rr) ? rr : "webvtt" === rr ? "webvtt" : null,
      Er = rr => "avc" === rr ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === rr ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Yr = rr => "aac" === rr ? {
        aac: {
          format: "aac"
        }
      } : "opus" === rr ? {
        opus: {
          format: "opus"
        }
      } : {},
      Fr = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...er],
      ir = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      nr = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Dr = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Tr = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Jr = (rr, Lr) => {
        if (!rr) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof rr) throw new TypeError("Video chunk metadata must be an object.");
        if (!rr.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof rr.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof rr.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Fr.some((Lr => rr.decoderConfig.codec.startsWith(Lr)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(rr.decoderConfig.codedWidth) || rr.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(rr.decoderConfig.codedHeight) || rr.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== rr.decoderConfig.displayAspectWidth && (!Number.isInteger(rr.decoderConfig.displayAspectWidth) || rr.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== rr.decoderConfig.displayAspectHeight && (!Number.isInteger(rr.decoderConfig.displayAspectHeight) || rr.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== rr.decoderConfig.displayAspectWidth !== (void 0 !== rr.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== rr.decoderConfig.description && !(0, sr.Bb)(rr.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== rr.decoderConfig.colorSpace) {
          const {
            colorSpace: Lr
          } = rr.decoderConfig;
          if ("object" !== typeof Lr) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const tr = Object.keys(sr.h);
          if (null != Lr.primaries && !tr.includes(Lr.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${tr.join(", ")}.`);
          const pr = Object.keys(sr.z);
          if (null != Lr.transfer && !pr.includes(Lr.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${pr.join(", ")}.`);
          const Kr = Object.keys(sr.r);
          if (null != Lr.matrix && !Kr.includes(Lr.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Kr.join(", ")}.`);
          if (null != Lr.fullRange && "boolean" !== typeof Lr.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (rr.decoderConfig.codec.startsWith("avc1") || rr.decoderConfig.codec.startsWith("avc3")) {
          if (!ir.test(rr.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (rr.decoderConfig.codec.startsWith("hev1") || rr.decoderConfig.codec.startsWith("hvc1")) {
          if (!nr.test(rr.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (rr.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== rr.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (rr.decoderConfig.codec.startsWith("vp09")) {
          if (!Dr.test(rr.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (rr.decoderConfig.codec.startsWith("av01")) {
          if (!Tr.test(rr.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (er.some((Lr => rr.decoderConfig.codec.startsWith(Lr))) && !er.some((Lr => rr.decoderConfig.codec === Lr))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${er.join(", ")}.`);
        if (null !== Lr && Hr(rr.decoderConfig.codec) !== Lr) throw new TypeError(`Video chunk metadata decoder configuration codec string '${rr.decoderConfig.codec}' does not fit to the track codec '${Lr}'.`)
      },
      Wr = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Pr = (rr, Lr) => {
        if (!rr) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof rr) throw new TypeError("Audio chunk metadata must be an object.");
        if (!rr.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof rr.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof rr.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Wr.some((Lr => rr.decoderConfig.codec.startsWith(Lr)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(rr.decoderConfig.sampleRate) || rr.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(rr.decoderConfig.numberOfChannels) || rr.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== rr.decoderConfig.description && !(0, sr.Bb)(rr.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (rr.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== rr.decoderConfig.codec && "mp4a.6B" !== rr.decoderConfig.codec && "mp4a.6b" !== rr.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(rr.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (rr.decoderConfig.codec.startsWith("mp3") || rr.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== rr.decoderConfig.codec && "mp4a.69" !== rr.decoderConfig.codec && "mp4a.6B" !== rr.decoderConfig.codec && "mp4a.6b" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (rr.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (rr.decoderConfig.description && rr.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (rr.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!rr.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (rr.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Lr = 42;
          if (!rr.decoderConfig.description || rr.decoderConfig.description.byteLength < Lr) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (rr.decoderConfig.codec.startsWith("ac-3") || rr.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (rr.decoderConfig.codec.startsWith("ec-3") || rr.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (rr.decoderConfig.codec.startsWith("dts")) {
          if (!Zr.includes(rr.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Zr.join(", ")}.`)
        } else if ((rr.decoderConfig.codec.startsWith("pcm") || rr.decoderConfig.codec.startsWith("ulaw") || rr.decoderConfig.codec.startsWith("alaw")) && !Cr.includes(rr.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Cr.join(", ")}).`);
        if (null !== Lr && Hr(rr.decoderConfig.codec) !== Lr) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${rr.decoderConfig.codec}' does not fit to the track codec '${Lr}'.`)
      },
      or = rr => {
        if (!rr) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof rr) throw new TypeError("Subtitle metadata must be an object.");
        if (!rr.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof rr.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof rr.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42429: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => yr,
      h: () => Nr,
      k: () => Zr,
      o: () => kr,
      q: () => vr,
      t: () => Sr,
      w: () => Cr
    });
    var pr = tr(42383),
      sr = tr(42347),
      Kr = tr(42434);
    new Map, new Map;
    const Cr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("Encoding config must be an object.");
        if (!pr.u.includes(rr.codec)) throw new TypeError(`Invalid video codec '${rr.codec}'. Must be one of: ${pr.u.join(", ")}.`);
        const Lr = rr.bitrate;
        if (void 0 === rr.quality && void 0 === Lr) throw new TypeError("config.quality must be provided.");
        if (void 0 !== rr.quality && void 0 !== Lr) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== rr.quality && !(rr.quality instanceof yr)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Lr && !(Lr instanceof yr) && (!Number.isInteger(Lr) || Lr <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== rr.keyFrameInterval && (!Number.isFinite(rr.keyFrameInterval) || rr.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== rr.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(rr.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== rr.transform) {
          if ("object" !== typeof rr.transform || !rr.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== rr.transform.width && (!Number.isInteger(rr.transform.width) || rr.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.height && (!Number.isInteger(rr.transform.height) || rr.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.fit && !["fill", "contain", "cover"].includes(rr.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== rr.transform.width && void 0 !== rr.transform.height && void 0 === rr.transform.fit && !["fill", "contain", "cover"].includes(rr.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== rr.transform.fit && ["fill", "contain", "cover"].includes(rr.sizeChangeBehavior) && rr.transform.fit !== rr.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== rr.transform.rotate && ![0, 90, 180, 270].includes(rr.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== rr.transform.flip && "boolean" !== typeof rr.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== rr.transform.crop && (0, Kr.o)(rr.transform.crop, "config.transform."), void 0 !== rr.transform.process && "function" !== typeof rr.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== rr.transform.frameRate && (!Number.isFinite(rr.transform.frameRate) || rr.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== rr.transform.force && "boolean" !== typeof rr.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== rr.onEncodedPacket && "function" !== typeof rr.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== rr.onEncoderConfig && "function" !== typeof rr.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== rr.onEncodedSample && "function" !== typeof rr.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        br(rr.codec, rr)
      },
      br = (rr, Lr) => {
        if (!Lr || "object" !== typeof Lr) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Lr.alpha && !["discard", "keep"].includes(Lr.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const tr = Lr.bitrateMode;
        if (void 0 !== tr && !["constant", "variable"].includes(tr)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Lr.latencyMode && !["quality", "realtime"].includes(Lr.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Lr.fullCodecString && "string" !== typeof Lr.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Lr.fullCodecString && (0, pr.K)(Lr.fullCodecString) !== rr) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${rr}).`);
        if (void 0 !== Lr.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Lr.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Lr.scalabilityMode && "string" !== typeof Lr.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Lr.contentHint && "string" !== typeof Lr.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      kr = rr => {
        const Lr = rr.bitrateMode,
          tr = rr.quality._toVideoRateControl(rr.codec, rr.width, rr.height, Lr),
          Kr = (Lr, tr, sr) => ({
            codec: rr.fullCodecString ?? (0, pr.z)(rr.codec, rr.width, rr.height, sr, "keep" === rr.alpha),
            width: rr.width,
            height: rr.height,
            displayWidth: rr.squarePixelWidth,
            displayHeight: rr.squarePixelHeight,
            bitrate: Lr,
            bitrateMode: tr,
            alpha: rr.alpha ?? "discard",
            framerate: rr.framerate,
            latencyMode: rr.latencyMode,
            hardwareAcceleration: rr.hardwareAcceleration,
            scalabilityMode: rr.scalabilityMode,
            contentHint: rr.contentHint,
            ...(0, pr.I)(rr.codec)
          }),
          Cr = [];
        return null !== tr.quantizer && Cr.push({
          config: Kr(void 0, "quantizer", tr.bitrate),
          quantizer: tr.quantizer
        }), "quantizer" !== tr.bitrateMode && Cr.push({
          config: Kr(tr.bitrate, tr.bitrateMode, tr.bitrate),
          quantizer: null
        }), (0, sr.P)(Cr.length > 0), Cr
      },
      Sr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("Encoding config must be an object.");
        if (!pr.e.includes(rr.codec)) throw new TypeError(`Invalid audio codec '${rr.codec}'. Must be one of: ${pr.e.join(", ")}.`);
        const Lr = rr.bitrate;
        if (void 0 === rr.quality && void 0 === Lr && !pr.p.includes(rr.codec) && "flac" !== rr.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== rr.quality && void 0 !== Lr) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== rr.quality && !(rr.quality instanceof yr)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Lr && !(Lr instanceof yr) && (!Number.isInteger(Lr) || Lr <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== rr.transform) {
          if ("object" !== typeof rr.transform || !rr.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== rr.transform.numberOfChannels && (!Number.isInteger(rr.transform.numberOfChannels) || rr.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.sampleRate && (!Number.isInteger(rr.transform.sampleRate) || rr.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(rr.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== rr.transform.process && "function" !== typeof rr.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== rr.onEncodedPacket && "function" !== typeof rr.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== rr.onEncoderConfig && "function" !== typeof rr.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== rr.onEncodedSample && "function" !== typeof rr.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Rr(rr.codec, rr)
      },
      Rr = (rr, Lr) => {
        if (!Lr || "object" !== typeof Lr) throw new TypeError("Encoding options must be an object.");
        const tr = Lr.bitrateMode;
        if (void 0 !== tr && !["constant", "variable"].includes(tr)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Lr.fullCodecString && "string" !== typeof Lr.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Lr.fullCodecString && (0, pr.K)(Lr.fullCodecString) !== rr) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${rr}).`)
      },
      Nr = rr => {
        const Lr = rr.bitrateMode;
        return {
          codec: rr.fullCodecString ?? (0, pr.x)(rr.codec, rr.numberOfChannels, rr.sampleRate),
          numberOfChannels: rr.numberOfChannels,
          sampleRate: rr.sampleRate,
          bitrate: rr.quality?._toAudioBitrate(rr.codec),
          bitrateMode: rr.quality?._bitrateMode ?? Lr,
          ...(0, pr.G)(rr.codec)
        }
      };
    class yr {
      constructor(rr) {
        if ("number" !== typeof rr && "string" !== typeof rr || (rr = {
            quality: rr
          }), !rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.bitrateMode && !["constant", "variable"].includes(rr.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in rr) {
          if ("string" === typeof rr.quality ? !(rr.quality in qr) : "number" !== typeof rr.quality || Number.isNaN(rr.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== rr.preferBitrate && "boolean" !== typeof rr.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in rr || "quantizer" in rr) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof rr.quality ? qr[rr.quality] : rr.quality, this._preferBitrate = rr.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== rr.bitrate && (!Number.isInteger(rr.bitrate) || rr.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== rr.quantizer && (!Number.isInteger(rr.quantizer) || rr.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === rr.bitrate && void 0 === rr.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in rr) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = rr.bitrate, this._quantizer = rr.quantizer
        }
        this._bitrateMode = rr.bitrateMode
      }
      _toVideoRateControl(rr, Lr, tr, pr) {
        const Kr = Br[rr];
        let Cr, br = null,
          kr = this._bitrateMode ?? pr ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Kr)
            if (this._quantizer < Kr.min || this._quantizer > Kr.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${rr}'; must be between ${Kr.min} and ${Kr.max}.`)
            } else br = this._quantizer, void 0 === this._bitrate && (kr = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${rr}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Kr && !this._preferBitrate && ((0, sr.P)(void 0 !== this._quality), br = (0, sr.$)(Math.round((0, sr.mc)(Kr.worst, Kr.best, this._quality)), Kr.min, Kr.max));
        if (void 0 !== this._bitrate) Cr = this._bitrate;
        else {
          let pr = this._quality;
          void 0 === pr && ((0, sr.P)(null !== br && Kr), pr = (0, sr.$)((br - Kr.worst) / (Kr.best - Kr.worst), 0, 1)), Cr = er(rr, Lr, tr, ar(pr))
        }
        return {
          quantizer: br,
          bitrate: Cr,
          bitrateMode: kr
        }
      }
      _toVideoBitrate(rr, Lr, tr) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, sr.P)(void 0 !== this._quality), er(rr, Lr, tr, ar(this._quality)))
      }
      _toAudioBitrate(rr) {
        if (pr.p.includes(rr) || "flac" === rr) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Lr = ar(this._quality),
          tr = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [rr];
        if (!tr) throw new Error(`Unhandled codec: ${rr}`);
        let sr = tr * Lr;
        if ("aac" === rr) {
          sr = [96e3, 128e3, 16e4, 192e3].reduce(((rr, Lr) => Math.abs(Lr - sr) < Math.abs(rr - sr) ? Lr : rr))
        } else if ("opus" === rr || "vorbis" === rr) sr = Math.max(6e3, sr);
        else if ("mp3" === rr) {
          sr = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((rr, Lr) => Math.abs(Lr - sr) < Math.abs(rr - sr) ? Lr : rr))
        }
        return 1e3 * Math.round(sr / 1e3)
      }
    }
    const qr = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Br = {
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
      ar = rr => .3 * Math.exp(2.5538 * rr),
      er = (rr, Lr, tr, pr) => {
        const sr = Lr * tr,
          Kr = 3e6,
          Cr = Kr * Math.pow(sr / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [rr] * pr;
        return 1e3 * Math.ceil(Cr / 1e3)
      },
      Zr = (rr, Lr) => "avc" === rr ? {
        avc: {
          quantizer: Lr
        }
      } : "hevc" === rr ? {
        hevc: {
          quantizer: Lr
        }
      } : "vp9" === rr ? {
        vp9: {
          quantizer: Lr
        }
      } : "av1" === rr ? {
        av1: {
          quantizer: Lr
        }
      } : void(0, sr.P)(!1),
      vr = (rr, Lr) => void 0 !== rr ? rr : void 0 !== Lr ? Lr instanceof yr ? Lr : new yr({
        bitrate: Lr
      }) : void 0
  },
  42395: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr, sr = tr(42347);
    ! function(rr) {
      rr[rr.Silent = 0] = "Silent", rr[rr.Errors = 1] = "Errors", rr[rr.Warnings = 2] = "Warnings", rr[rr.Info = 3] = "Info"
    }(pr || (pr = {}));
    class Kr {
      constructor() {}
      static get level() {
        return Kr._level
      }
      static set level(rr) {
        if (rr !== pr.Silent && rr !== pr.Errors && rr !== pr.Warnings && rr !== pr.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Kr._level = rr
      }
      static get _emitter() {
        return Kr._emitterInstance ??= new sr.m
      }
      static on(rr, Lr, tr) {
        return Kr._emitter.on(rr, Lr, tr)
      }
      static _error() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        Kr._emitter._emit("error", Lr), Kr._level >= pr.Errors && console.error(...Lr)
      }
      static _warn() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        Kr._emitter._emit("warn", Lr), Kr._level >= pr.Warnings && console.warn(...Lr)
      }
      static _info() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        Kr._emitter._emit("info", Lr), Kr._level >= pr.Info && console.info(...Lr)
      }
    }
    Kr._level = pr.Info, Kr._emitterInstance = null
  },
  42441: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr,
      f: () => Rr,
      j: () => kr,
      m: () => Nr,
      n: () => Cr
    });
    tr(42369);
    var pr = tr(42383);
    tr(42347), tr(42407);
    var sr = tr(42421);
    tr(42434), tr(42429);
    tr(42389), tr(42395), "function" === typeof SuppressedError && SuppressedError;
    class Kr {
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
      async _flushAndClose(rr) {}
      close() {
        if (this._closingPromise) return;
        const rr = this._connectedTrack;
        if (!rr) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === rr.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== rr.output.state && "finalized" !== rr.output.state && rr.output._muxer.onTrackClose(rr)
        })()
      }
      async _flushOrWaitForOngoingClose(rr) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(rr), this._closed = !0
        })()
      }
    }
    class Cr extends Kr {
      constructor(rr) {
        if (super(), !pr.u.includes(rr)) throw new TypeError(`Invalid video codec '${rr}'. Must be one of: ${pr.u.join(", ")}.`);
        this._codec = rr
      }
    }
    const br = (rr, Lr) => {
      if (rr.metadata.hasOnlyKeyPackets && "key" !== Lr.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class kr extends Cr {
      constructor(rr) {
        super(rr)
      }
      add(rr, Lr) {
        if (!(rr instanceof sr.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (rr.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Lr && (!Lr || "object" !== typeof Lr)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), br(this._connectedTrack, rr), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, rr, Lr)
      }
    }
    class Sr extends Kr {
      constructor(rr) {
        if (super(), !pr.e.includes(rr)) throw new TypeError(`Invalid audio codec '${rr}'. Must be one of: ${pr.e.join(", ")}.`);
        this._codec = rr
      }
    }
    class Rr extends Sr {
      constructor(rr) {
        super(rr)
      }
      add(rr, Lr) {
        if (!(rr instanceof sr.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (rr.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Lr && (!Lr || "object" !== typeof Lr)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, rr, Lr)
      }
    }
    class Nr extends Kr {
      constructor(rr) {
        if (super(), !pr.r.includes(rr)) throw new TypeError(`Invalid subtitle codec '${rr}'. Must be one of: ${pr.r.join(", ")}.`);
        this._codec = rr
      }
    }
  },
  42356: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      i: () => kr,
      l: () => sr,
      m: () => br,
      o: () => Cr,
      q: () => Sr
    });
    var pr = tr(42347);
    class sr {
      constructor(rr, Lr) {
        if (this.data = rr, this.mimeType = Lr, !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Lr) throw new TypeError("mimeType must be a string.")
      }
    }
    class Kr {
      constructor(rr, Lr, tr, pr) {
        if (this.data = rr, this.mimeType = Lr, this.name = tr, this.description = pr, !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Lr && "string" !== typeof Lr) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== tr && "string" !== typeof tr) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== pr && "string" !== typeof pr) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Cr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("tags must be an object.");
        if (void 0 !== rr.title && "string" !== typeof rr.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== rr.description && "string" !== typeof rr.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== rr.artist && "string" !== typeof rr.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== rr.album && "string" !== typeof rr.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== rr.albumArtist && "string" !== typeof rr.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== rr.trackNumber && (!Number.isInteger(rr.trackNumber) || rr.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== rr.tracksTotal && (!Number.isInteger(rr.tracksTotal) || rr.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== rr.discNumber && (!Number.isInteger(rr.discNumber) || rr.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== rr.discsTotal && (!Number.isInteger(rr.discsTotal) || rr.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== rr.genre && "string" !== typeof rr.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== rr.date && (!(rr.date instanceof Date) || Number.isNaN(rr.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== rr.beatsPerMinute && (!Number.isInteger(rr.beatsPerMinute) || rr.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== rr.lyrics && "string" !== typeof rr.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== rr.images) {
          if (!Array.isArray(rr.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Lr of rr.images) {
            if (!Lr || "object" !== typeof Lr) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Lr.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Lr.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Lr.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== rr.comment && "string" !== typeof rr.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== rr.raw) {
          if (!rr.raw || "object" !== typeof rr.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Lr of Object.values(rr.raw))
            if (null !== Lr && "string" !== typeof Lr && (!Array.isArray(Lr) || !Lr.every((rr => "string" === typeof rr))) && !(Lr instanceof Uint8Array) && !(Lr instanceof sr) && !(Lr instanceof Kr) && !(0, pr.Sb)(Lr)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      br = rr => void 0 === rr.title && void 0 === rr.description && void 0 === rr.artist && void 0 === rr.album && void 0 === rr.albumArtist && void 0 === rr.trackNumber && void 0 === rr.tracksTotal && void 0 === rr.discNumber && void 0 === rr.discsTotal && void 0 === rr.genre && void 0 === rr.beatsPerMinute && void 0 === rr.date && void 0 === rr.lyrics && (!rr.images || 0 === rr.images.length) && void 0 === rr.comment && (void 0 === rr.raw || 0 === Object.keys(rr.raw).length),
      kr = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Sr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("disposition must be an object.");
        if (void 0 !== rr.default && "boolean" !== typeof rr.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== rr.primary && "boolean" !== typeof rr.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== rr.forced && "boolean" !== typeof rr.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== rr.original && "boolean" !== typeof rr.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== rr.commentary && "boolean" !== typeof rr.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== rr.hearingImpaired && "boolean" !== typeof rr.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== rr.visuallyImpaired && "boolean" !== typeof rr.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42347: (rr, Lr, tr) => {
    function pr(rr) {
      if (!rr) throw new Error("Assertion failed.")
    }
    tr.d(Lr, {
      $: () => hr,
      Ac: () => LL,
      Bb: () => Dr,
      Bd: () => oL,
      C: () => fr,
      Cb: () => yL,
      Cd: () => jr,
      Dc: () => or,
      Ec: () => wr,
      G: () => Qr,
      Gb: () => BL,
      I: () => uL,
      Ic: () => xr,
      J: () => fL,
      Kb: () => RL,
      Lc: () => Wr,
      M: () => Ar,
      Mb: () => pL,
      Mc: () => Nr,
      P: () => pr,
      Pb: () => Er,
      Q: () => Pr,
      Qb: () => vr,
      Qc: () => zr,
      Rb: () => cL,
      S: () => xL,
      Sb: () => dL,
      Sc: () => Vr,
      Uc: () => qr,
      Vc: () => WL,
      W: () => Jr,
      Wb: () => eL,
      Y: () => kr,
      Zb: () => Zr,
      Zc: () => Xr,
      _c: () => Mr,
      bc: () => kL,
      cd: () => Ir,
      d: () => Tr,
      db: () => PL,
      dc: () => lL,
      eb: () => ZL,
      ed: () => HL,
      fd: () => ur,
      gb: () => nr,
      h: () => Yr,
      hc: () => vL,
      hd: () => Hr,
      jb: () => ar,
      jd: () => OL,
      kb: () => KL,
      l: () => CL,
      lb: () => Sr,
      lc: () => er,
      m: () => AL,
      mb: () => Or,
      mc: () => mr,
      n: () => br,
      nb: () => Ur,
      nd: () => cr,
      qc: () => qL,
      r: () => ir,
      rb: () => dr,
      rc: () => Gr,
      rd: () => gr,
      sc: () => Br,
      t: () => Kr,
      uc: () => Cr,
      vb: () => rL,
      vd: () => jL,
      w: () => sL,
      yc: () => gL,
      z: () => Fr,
      zb: () => wL,
      zd: () => EL
    });
    const sr = Math.PI / 180,
      Kr = 180 / Math.PI,
      Cr = rr => {
        const Lr = (rr % 360 + 360) % 360;
        if (0 === Lr || 90 === Lr || 180 === Lr || 270 === Lr) return Lr;
        throw new Error(`Invalid rotation ${rr}.`)
      },
      br = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      kr = (rr, Lr, tr) => {
        const [pr, sr, , Kr, Cr] = rr, br = Math.abs(pr) * Lr + Math.abs(Kr) * tr, kr = Math.abs(sr) * Lr + Math.abs(Cr) * tr;
        return Br(Br(yr(-Lr / 2, -tr / 2), rr), yr(br / 2, kr / 2))
      },
      Sr = rr => {
        const [Lr, tr] = rr, pr = Math.atan2(tr, Rr(rr) ? -Lr : Lr);
        return Cr(Vr(pr * Kr, 90))
      },
      Rr = rr => {
        const [Lr, tr, , pr, sr] = rr;
        return Lr * sr - tr * pr < 0
      },
      Nr = rr => {
        const Lr = rr * sr,
          tr = Math.round(Math.cos(Lr)),
          pr = Math.round(Math.sin(Lr));
        return [tr, pr, 0, -pr, tr, 0, 0, 0, 1]
      },
      yr = (rr, Lr) => [1, 0, 0, 0, 1, 0, rr, Lr, 1],
      qr = (rr, Lr) => [rr, 0, 0, 0, Lr, 0, 0, 0, 1],
      Br = (rr, Lr) => {
        const tr = new Array(9);
        for (let pr = 0; pr < 3; pr++)
          for (let sr = 0; sr < 3; sr++) tr[3 * pr + sr] = rr[3 * pr] * Lr[sr] + rr[3 * pr + 1] * Lr[3 + sr] + rr[3 * pr + 2] * Lr[6 + sr];
        return tr
      },
      ar = (rr, Lr, tr, pr) => ({
        rotation: Cr(rr + (Lr ? -tr : tr)),
        flip: Lr !== pr
      }),
      er = rr => rr && rr[rr.length - 1],
      Zr = rr => rr >= 0 && rr < 2 ** 32,
      vr = rr => rr >= -(2 ** 31) && rr < 2 ** 31,
      wr = rr => {
        let Lr = 0;
        for (; 0 === rr.readBits(1) && Lr < 32;) Lr++;
        if (Lr >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Lr) - 1 + rr.readBits(Lr)
      },
      xr = rr => {
        const Lr = wr(rr);
        return 0 === (1 & Lr) ? -(Lr >> 1) : Lr + 1 >> 1
      },
      jr = (rr, Lr, tr, pr) => {
        for (let sr = Lr; sr < tr; sr++) {
          const Lr = Math.floor(sr / 8);
          let Kr = rr[Lr];
          const Cr = 7 - (7 & sr);
          Kr &= ~(1 << Cr), Kr |= (pr & 1 << tr - sr - 1) >> tr - sr - 1 << Cr, rr[Lr] = Kr
        }
      },
      gr = rr => rr.constructor === Uint8Array ? rr : ArrayBuffer.isView(rr) ? new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength) : new Uint8Array(rr),
      cr = rr => rr.constructor === DataView ? rr : ArrayBuffer.isView(rr) ? new DataView(rr.buffer, rr.byteOffset, rr.byteLength) : new DataView(rr),
      lr = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Lr = new Uint8Array(3 * rr.length);
          let tr = 0;
          for (let pr = 0; pr < rr.length; pr++) {
            let sr = rr.charCodeAt(pr);
            if (sr < 128) Lr[tr++] = sr;
            else if (sr < 2048) Lr[tr++] = 192 | sr >> 6, Lr[tr++] = 128 | 63 & sr;
            else if (sr < 55296 || sr > 57343) Lr[tr++] = 224 | sr >> 12, Lr[tr++] = 128 | sr >> 6 & 63, Lr[tr++] = 128 | 63 & sr;
            else {
              const Kr = pr + 1 < rr.length ? rr.charCodeAt(pr + 1) : 0;
              sr < 56320 && Kr >= 56320 && Kr <= 57343 ? (sr = 65536 + (sr - 55296 << 10) + (Kr - 56320), pr++, Lr[tr++] = 240 | sr >> 18, Lr[tr++] = 128 | sr >> 12 & 63, Lr[tr++] = 128 | sr >> 6 & 63, Lr[tr++] = 128 | 63 & sr) : (Lr[tr++] = 239, Lr[tr++] = 191, Lr[tr++] = 189)
            }
          }
          return Lr.slice(0, tr)
        }
      },
      fr = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Lr = rr.trim().toLowerCase();
          if ("utf-8" === Lr || "utf8" === Lr || "unicode-1-1-utf-8" === Lr) this.encoding = "utf-8";
          else if ("utf-16le" === Lr || "utf-16" === Lr) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Lr) throw new RangeError(`The encoding label provided ('${rr}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(rr) {
          const Lr = rr ? gr(rr) : new Uint8Array(0),
            tr = [];
          if ("utf-8" === this.encoding) {
            let rr = Lr.length >= 3 && 239 === Lr[0] && 187 === Lr[1] && 191 === Lr[2] ? 3 : 0;
            for (; rr < Lr.length;) {
              const pr = Lr[rr];
              if (pr < 128) {
                tr.push(pr), rr++;
                continue
              }
              let sr, Kr;
              if (pr >= 194 && pr < 224) sr = 1, Kr = 31 & pr;
              else if (pr >= 224 && pr < 240) sr = 2, Kr = 15 & pr;
              else {
                if (!(pr >= 240 && pr < 245)) {
                  tr.push(65533), rr++;
                  continue
                }
                sr = 3, Kr = 7 & pr
              }
              let Cr = 224 === pr ? 160 : 240 === pr ? 144 : 128,
                br = 237 === pr ? 159 : 244 === pr ? 143 : 191,
                kr = 1;
              for (; kr <= sr; kr++) {
                const tr = rr + kr < Lr.length ? Lr[rr + kr] : 0;
                if (tr < Cr || tr > br) break;
                Kr = Kr << 6 | 63 & tr, Cr = 128, br = 191
              }
              rr += kr, kr <= sr ? tr.push(65533) : Kr >= 65536 ? (Kr -= 65536, tr.push(55296 | Kr >> 10, 56320 | 1023 & Kr)) : tr.push(Kr)
            }
          } else {
            const rr = "utf-16le" === this.encoding,
              pr = rr ? 255 : 254,
              sr = rr ? 254 : 255;
            let Kr = Lr.length >= 2 && Lr[0] === pr && Lr[1] === sr ? 2 : 0;
            for (; Kr + 1 < Lr.length;) {
              const pr = rr ? Lr[Kr] | Lr[Kr + 1] << 8 : Lr[Kr] << 8 | Lr[Kr + 1];
              if (Kr += 2, pr >= 55296 && pr <= 56319) {
                const sr = Kr + 1 < Lr.length ? rr ? Lr[Kr] | Lr[Kr + 1] << 8 : Lr[Kr] << 8 | Lr[Kr + 1] : -1;
                sr >= 56320 && sr <= 57343 ? (tr.push(pr, sr), Kr += 2) : tr.push(65533)
              } else pr >= 56320 && pr <= 57343 ? tr.push(65533) : tr.push(pr)
            }
            Kr < Lr.length && tr.push(65533)
          }
          let pr = "";
          for (let sr = 0; sr < tr.length; sr += 8192) pr += String.fromCharCode(...tr.slice(sr, sr + 8192));
          return pr
        }
      },
      ur = new fr,
      Hr = new lr,
      Er = rr => {
        for (let Lr = 0; Lr < rr.length; Lr++) {
          if (rr.charCodeAt(Lr) > 255) return !1
        }
        return !0
      },
      Yr = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Fr = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      ir = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      nr = rr => !rr || null == rr.primaries && null == rr.transfer && null == rr.matrix && null == rr.fullRange,
      Dr = rr => rr instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && rr instanceof SharedArrayBuffer || ArrayBuffer.isView(rr);
    class Tr {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let rr;
        const Lr = new Promise((Lr => {
            let tr = !1;
            rr = () => {
              tr || (Lr(), this.pending--, tr = !0)
            }
          })),
          tr = this.currentPromise;
        return this.currentPromise = Lr, this.pending++, await tr, rr
      }
    }
    const Jr = rr => [...rr].map((rr => rr.toString(16).padStart(2, "0"))).join(""),
      Wr = rr => (rr = (rr = (rr = (rr = (rr = rr >> 1 & 1431655765 | (1431655765 & rr) << 1) >> 2 & 858993459 | (858993459 & rr) << 2) >> 4 & 252645135 | (252645135 & rr) << 4) >> 8 & 16711935 | (16711935 & rr) << 8) >> 16 & 65535 | (65535 & rr) << 16) >>> 0,
      Pr = (rr, Lr, tr) => {
        let pr = 0,
          sr = rr.length - 1,
          Kr = -1;
        for (; pr <= sr;) {
          const Cr = pr + (sr - pr + 1) / 2 | 0;
          tr(rr[Cr]) <= Lr ? (Kr = Cr, pr = Cr + 1) : sr = Cr - 1
        }
        return Kr
      },
      or = () => {
        let rr, Lr;
        return {
          promise: new Promise(((tr, pr) => {
            rr = tr, Lr = pr
          })),
          resolve: rr,
          reject: Lr
        }
      },
      Or = (rr, Lr) => {
        for (let tr = rr.length - 1; tr >= 0; tr--)
          if (Lr(rr[tr])) return tr;
        return -1
      },
      Ar = rr => {
        throw new Error(`Unexpected value: ${rr}`)
      },
      dr = (rr, Lr, tr) => {
        const pr = rr.getUint8(Lr),
          sr = rr.getUint8(Lr + 1),
          Kr = rr.getUint8(Lr + 2);
        return tr ? pr | sr << 8 | Kr << 16 : pr << 16 | sr << 8 | Kr
      },
      Ir = (rr, Lr, tr, pr) => {
        tr >>>= 0, tr &= 16777215, pr ? (rr.setUint8(Lr, 255 & tr), rr.setUint8(Lr + 1, tr >>> 8 & 255), rr.setUint8(Lr + 2, tr >>> 16 & 255)) : (rr.setUint8(Lr, tr >>> 16 & 255), rr.setUint8(Lr + 1, tr >>> 8 & 255), rr.setUint8(Lr + 2, 255 & tr))
      },
      Xr = (rr, Lr, tr, pr) => {
        (tr = hr(tr, -8388608, 8388607)) < 0 && (tr = tr + 16777216 & 16777215), Ir(rr, Lr, tr, pr)
      },
      Mr = (rr, Lr, tr, pr) => {
        pr ? (rr.setUint32(Lr + 0, tr, !0), rr.setInt32(Lr + 4, Math.floor(tr / 2 ** 32), !0)) : (rr.setInt32(Lr + 0, Math.floor(tr / 2 ** 32), !0), rr.setUint32(Lr + 4, tr, !0))
      },
      hr = (rr, Lr, tr) => Math.max(Lr, Math.min(tr, rr)),
      mr = (rr, Lr, tr) => rr + (Lr - rr) * tr,
      Gr = (rr, Lr) => rr - Math.floor(rr / Lr) * Lr,
      Qr = "und",
      Vr = (rr, Lr) => Math.round(rr / Lr) * Lr,
      zr = (rr, Lr) => Math.round(rr * Lr) / Lr,
      Ur = (rr, Lr) => Math.floor(rr * Lr) / Lr,
      rL = rr => {
        let Lr = 0;
        for (; rr;) Lr++, rr >>= 1;
        return Lr
      },
      LL = rr => {
        let Lr = 0;
        for (; 0 !== rr;) rr &= rr - 1, Lr++;
        return Lr
      },
      tL = /^[a-z]{3}$/,
      pL = rr => tL.test(rr),
      sL = 1e6 * (1 + Number.EPSILON),
      KL = (rr, Lr) => {
        const tr = rr < 0 ? -1 : 1;
        let pr = 0,
          sr = 1,
          Kr = 1,
          Cr = 0,
          br = rr = Math.abs(rr);
        for (;;) {
          const rr = Math.floor(br),
            kr = rr * Kr + pr,
            Sr = rr * Cr + sr;
          if (Sr > Lr) return {
            num: tr * Kr,
            den: Cr
          };
          if (pr = Kr, sr = Cr, Kr = kr, Cr = Sr, br = 1 / (br - rr), !isFinite(br)) break
        }
        return {
          num: tr * Kr,
          den: Cr
        }
      };
    class CL {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(rr) {
        return this.currentPromise = this.currentPromise.then(rr)
      }
    }
    let bL = null;
    const kL = () => null !== bL ? bL : bL = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let SL = null;
    const RL = () => null !== SL ? SL : SL = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let NL = null;
    const yL = () => null !== NL ? NL : NL = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const qL = rr => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${rr} is not available in this environment.` : `${rr} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      BL = rr => rr instanceof DOMException && "QuotaExceededError" === rr.name && /reclaimed/i.test(rr.message),
      aL = (async () => {})().constructor,
      eL = rr => rr instanceof aL || rr instanceof Promise || "function" === typeof rr?.then,
      ZL = (rr, Lr) => -1 !== rr ? rr : Lr,
      vL = function*(rr) {
        for (const Lr in rr) {
          const tr = rr[Lr];
          void 0 !== tr && (yield {
            key: Lr,
            value: tr
          })
        }
      },
      wL = rr => {
        switch (rr.toLowerCase()) {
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
      xL = rr => {
        let Lr = "";
        for (let tr = 0; tr < rr.length; tr++) Lr += String.fromCharCode(rr[tr]);
        return btoa(Lr)
      },
      jL = (rr, Lr) => {
        if (rr.length !== Lr.length) return !1;
        for (let tr = 0; tr < rr.length; tr++)
          if (rr[tr] !== Lr[tr]) return !1;
        return !0
      },
      gL = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      cL = rr => "number" === typeof rr && !Number.isNaN(rr),
      lL = (rr, Lr) => {
        if (Lr.includes("://")) return Lr;
        if (rr.includes("://")) {
          const Lr = rr.indexOf("?"); - 1 !== Lr && (rr = rr.slice(0, Lr))
        }
        let tr;
        if (Lr.startsWith("/")) {
          const pr = rr.indexOf("://");
          if (-1 === pr) tr = Lr;
          else {
            const sr = rr.indexOf("/", pr + 3);
            tr = -1 === sr ? rr + Lr : rr.slice(0, sr) + Lr
          }
        } else {
          const pr = rr.lastIndexOf("/");
          tr = -1 === pr ? Lr : rr.slice(0, pr + 1) + Lr
        }
        let pr = "";
        const sr = tr.indexOf("://");
        if (-1 !== sr) {
          const rr = tr.indexOf("/", sr + 3); - 1 !== rr && (pr = tr.slice(0, rr), tr = tr.slice(rr))
        }
        const Kr = tr.split("/"),
          Cr = [];
        for (const br of Kr) ".." === br ? Cr.pop() : "." !== br && Cr.push(br);
        return pr + Cr.join("/")
      },
      fL = (rr, Lr) => {
        let tr = -1,
          pr = 1 / 0;
        for (let sr = 0; sr < rr.length; sr++) {
          const Kr = Lr(rr[sr]);
          Kr < pr && (pr = Kr, tr = sr)
        }
        return tr
      },
      uL = (rr, Lr) => {
        let tr = -1,
          pr = -1 / 0;
        for (let sr = 0; sr < rr.length; sr++) {
          const Kr = Lr(rr[sr]);
          Kr > pr && (pr = Kr, tr = sr)
        }
        return tr
      },
      HL = rr => {
        pr(Number.isInteger(rr.num)), pr(Number.isInteger(rr.den)), pr(0 !== rr.den);
        let Lr = Math.abs(rr.num),
          tr = Math.abs(rr.den);
        for (; 0 !== tr;) {
          const rr = Lr % tr;
          Lr = tr, tr = rr
        }
        const sr = Lr || 1;
        return {
          num: rr.num / sr,
          den: rr.den / sr
        }
      },
      EL = (rr, Lr) => {
        if ("object" !== typeof rr || !rr) throw new TypeError(`${Lr} must be an object.`);
        if (!Number.isInteger(rr.left) || rr.left < 0) throw new TypeError(`${Lr}.left must be a non-negative integer.`);
        if (!Number.isInteger(rr.top) || rr.top < 0) throw new TypeError(`${Lr}.top must be a non-negative integer.`);
        if (!Number.isInteger(rr.width) || rr.width < 0) throw new TypeError(`${Lr}.width must be a non-negative integer.`);
        if (!Number.isInteger(rr.height) || rr.height < 0) throw new TypeError(`${Lr}.height must be a non-negative integer.`)
      };
    let YL, FL = 1;
    const iL = new Map,
      nL = new Map,
      DL = () => "undefined" === typeof window,
      TL = () => {
        const rr = new Map,
          Lr = new Map;
        self.onmessage = tr => {
          const pr = tr.data;
          switch (pr.type) {
            case "set-timeout": {
              const Lr = setTimeout((() => {
                rr.delete(pr.timerId), self.postMessage({
                  type: "fire",
                  timerId: pr.timerId
                })
              }), pr.delay);
              rr.set(pr.timerId, Lr)
            }
            break;
            case "set-interval": {
              const rr = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: pr.timerId
                })
              }), pr.delay);
              Lr.set(pr.timerId, rr)
            }
            break;
            case "clear-timeout": {
              const Lr = rr.get(pr.timerId);
              void 0 !== Lr && (clearTimeout(Lr), rr.delete(pr.timerId))
            }
            break;
            case "clear-interval": {
              const rr = Lr.get(pr.timerId);
              void 0 !== rr && (clearInterval(rr), Lr.delete(pr.timerId))
            }
          }
        }
      },
      JL = () => {
        if (YL) return YL;
        const rr = `(${TL.toString()})();`,
          Lr = URL.createObjectURL(new Blob([rr], {
            type: "text/javascript"
          }));
        return YL = new Worker(Lr), URL.revokeObjectURL(Lr), YL.onmessage = rr => {
          const Lr = rr.data,
            tr = iL.get(Lr.timerId);
          if (tr) return iL.delete(Lr.timerId), void tr();
          const pr = nL.get(Lr.timerId);
          pr && pr()
        }, YL
      },
      WL = (rr, Lr) => {
        if (DL()) return {
          id: setInterval(rr, Lr)
        };
        const tr = FL++;
        return nL.set(tr, (() => {
          rr()
        })), JL().postMessage({
          type: "set-interval",
          timerId: tr,
          delay: Lr
        }), {
          id: tr
        }
      },
      PL = rr => {
        DL() ? clearInterval(rr.id) : (pr("number" === typeof rr.id), nL.delete(rr.id), JL().postMessage({
          type: "clear-interval",
          timerId: rr.id
        }))
      },
      oL = rr => new Promise((Lr => setTimeout(Lr, rr))),
      OL = rr => Array.isArray(rr) ? rr : [rr];
    class AL {
      constructor() {
        this._listeners = new Map
      }
      on(rr, Lr, tr) {
        this._listeners.has(rr) || this._listeners.set(rr, new Set);
        const pr = {
          xN: Lr,
          once: tr?.once ?? !1
        };
        return this._listeners.get(rr).add(pr), () => {
          this._listeners.get(rr)?.delete(pr)
        }
      }
      _emit() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        const [pr, sr] = Lr, Kr = this._listeners.get(pr);
        if (Kr)
          for (const br of Kr) {
            try {
              br.xN(sr)
            } catch (Cr) {
              console.error(Cr)
            }
            br.once && Kr.delete(br)
          }
      }
    }
    const dL = rr => null !== rr && "object" === typeof rr && Object.getPrototypeOf(rr) === Object.prototype && Object.values(rr).every((rr => "string" === typeof rr))
  },
  42360: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Wt,
      g: () => Pt,
      h: () => Jt,
      j: () => Dt,
      k: () => Ot
    });
    var pr = tr(42369),
      sr = tr(42383);
    var Kr;
    ! function(rr) {
      rr[rr.FrameCount = 1] = "FrameCount", rr[rr.FileSize = 2] = "FileSize", rr[rr.Toc = 4] = "Toc"
    }(Kr || (Kr = {}));
    var Cr = tr(42395),
      br = tr(42347);
    class kr {
      constructor(rr, Lr, tr, pr, sr) {
        this.bytes = rr, this.view = Lr, this.offset = tr, this.start = pr, this.end = sr, this.bufferPos = pr - tr
      }
      static tempFromBytes(rr) {
        return new kr(rr, (0, br.nd)(rr), 0, 0, rr.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(rr) {
        this.bufferPos = rr - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(rr) {
        this.bufferPos += rr
      }
      slice(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - rr;
        if (rr < this.start || rr + Lr > this.end) throw new RangeError("Slicing outside of original slice.");
        return new kr(this.bytes, this.view, this.offset, rr, rr + Lr)
      }
    }
    const Sr = (rr, Lr) => {
        if (rr.filePos < rr.start || rr.filePos + Lr > rr.end) throw new RangeError(`Tried reading [${rr.filePos}, ${rr.filePos+Lr}), but slice is [${rr.start}, ${rr.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Rr = (rr, Lr) => {
        Sr(rr, Lr);
        const tr = rr.bytes.subarray(rr.bufferPos, rr.bufferPos + Lr);
        return rr.bufferPos += Lr, tr
      };
    var Nr, yr;
    ! function(rr) {
      rr[rr.Unsynchronisation = 128] = "Unsynchronisation", rr[rr.ExtendedHeader = 64] = "ExtendedHeader", rr[rr.ExperimentalIndicator = 32] = "ExperimentalIndicator", rr[rr.Footer = 16] = "Footer"
    }(Nr || (Nr = {})),
    function(rr) {
      rr[rr.ISO_8859_1 = 0] = "ISO_8859_1", rr[rr.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", rr[rr.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", rr[rr.UTF_8 = 3] = "UTF_8"
    }(yr || (yr = {}));
    var qr = tr(42356);
    class Br {
      constructor(rr) {
        this.mutex = new br.d, this.trackTimestampInfo = new WeakMap, this.output = rr
      }
      onTrackClose(rr) {}
      validateTimestamp(rr, Lr, tr) {
        let pr = this.trackTimestampInfo.get(rr);
        if (pr) {
          if (tr && (pr.maxTimestampBeforeLastKeyPacket = pr.maxTimestamp), null !== pr.maxTimestampBeforeLastKeyPacket && Lr < pr.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Lr}s, but largest timestamp is ${pr.maxTimestampBeforeLastKeyPacket}s.`);
          pr.maxTimestamp = Math.max(pr.maxTimestamp, Lr)
        } else {
          if (!tr) throw new Error("First packet must be a key packet.");
          pr = {
            maxTimestamp: Lr,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(rr, pr)
        }
      }
    }
    var ar = tr(42389),
      er = tr(42378);
    var Zr = tr(42407),
      vr = tr(42404);
    class wr {
      constructor(rr) {
        this.writer = rr, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(rr) {
        this.helperView.setUint32(0, rr, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(rr) {
        this.helperView.setUint32(0, Math.floor(rr / 2 ** 32), !1), this.helperView.setUint32(4, rr, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(rr) {
        for (let Lr = 0; Lr < rr.length; Lr++) this.helperView.setUint8(Lr % 8, rr.charCodeAt(Lr)), Lr % 8 === 7 && this.writer.write(this.helper);
        rr.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, rr.length % 8))
      }
      writeBox(rr) {
        if (this.offsets.set(rr, this.writer.getPos()), rr.contents && !rr.children) this.writeBoxHeader(rr, rr.size ?? rr.contents.byteLength + 8), this.writer.write(rr.contents);
        else {
          const Lr = this.writer.getPos();
          if (this.writeBoxHeader(rr, 0), rr.contents && this.writer.write(rr.contents), rr.children)
            for (const sr of rr.children) sr && this.writeBox(sr);
          const tr = this.writer.getPos(),
            pr = rr.size ?? tr - Lr;
          this.writer.seek(Lr), this.writeBoxHeader(rr, pr), this.writer.seek(tr)
        }
      }
      writeBoxHeader(rr, Lr) {
        this.writeU32(rr.largeSize ? 1 : Lr), this.writeAscii(rr.type), rr.largeSize && this.writeU64(Lr)
      }
      measureBoxHeader(rr) {
        return 8 + (rr.largeSize ? 8 : 0)
      }
      patchBox(rr) {
        const Lr = this.offsets.get(rr);
        (0, br.P)(void 0 !== Lr);
        const tr = this.writer.getPos();
        this.writer.seek(Lr), this.writeBox(rr), this.writer.seek(tr)
      }
      measureBox(rr) {
        if (rr.contents && !rr.children) {
          return this.measureBoxHeader(rr) + rr.contents.byteLength
        } {
          let Lr = this.measureBoxHeader(rr);
          if (rr.contents && (Lr += rr.contents.byteLength), rr.children)
            for (const tr of rr.children) tr && (Lr += this.measureBox(tr));
          return Lr
        }
      }
    }
    const xr = new Uint8Array(8),
      jr = new DataView(xr.buffer),
      gr = rr => [(rr % 256 + 256) % 256],
      cr = rr => (jr.setUint16(0, rr, !1), [xr[0], xr[1]]),
      lr = rr => (jr.setInt16(0, rr, !1), [xr[0], xr[1]]),
      fr = rr => (jr.setUint32(0, rr, !1), [xr[1], xr[2], xr[3]]),
      ur = rr => (jr.setUint32(0, rr, !1), [xr[0], xr[1], xr[2], xr[3]]),
      Hr = rr => (jr.setInt32(0, rr, !1), [xr[0], xr[1], xr[2], xr[3]]),
      Er = rr => (jr.setUint32(0, Math.floor(rr / 2 ** 32), !1), jr.setUint32(4, rr, !1), [xr[0], xr[1], xr[2], xr[3], xr[4], xr[5], xr[6], xr[7]]),
      Yr = rr => (jr.setInt32(0, Math.floor(rr / 2 ** 32), !1), jr.setUint32(4, rr, !1), [xr[0], xr[1], xr[2], xr[3], xr[4], xr[5], xr[6], xr[7]]),
      Fr = rr => (jr.setInt16(0, 256 * rr, !1), [xr[0], xr[1]]),
      ir = rr => (jr.setInt32(0, 65536 * rr, !1), [xr[0], xr[1], xr[2], xr[3]]),
      nr = rr => (jr.setInt32(0, 2 ** 30 * rr, !1), [xr[0], xr[1], xr[2], xr[3]]),
      Dr = (rr, Lr) => {
        const tr = [];
        let pr = rr;
        do {
          let rr = 127 & pr;
          pr >>= 7, tr.length > 0 && (rr |= 128), tr.push(rr), void 0 !== Lr && Lr--
        } while (pr > 0 || Lr);
        return tr.reverse()
      },
      Tr = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = Array(rr.length).fill(null).map(((Lr, tr) => rr.charCodeAt(tr)));
        return Lr && tr.push(0), tr
      },
      Jr = rr => [ir(rr[0]), ir(rr[1]), nr(rr[2]), ir(rr[3]), ir(rr[4]), nr(rr[5]), ir(rr[6]), ir(rr[7]), nr(rr[8])],
      Wr = (rr, Lr, tr) => ({
        type: rr,
        contents: Lr && new Uint8Array(Lr.flat(10)),
        children: tr
      }),
      Pr = (rr, Lr, tr, pr, sr) => Wr(rr, [gr(Lr), fr(tr), pr ?? []], sr),
      or = () => Wr("styp", [Tr("iso5"), ur(0), Tr("iso5"), Tr("iso6"), Tr("mp41"), Tr("cmfc"), Tr("dash")]),
      Or = (rr, Lr) => {
        const tr = Math.max(0, rr.minWrittenTimestamp);
        let pr = Math.max(0, rr.maxWrittenEndTimestamp - tr);
        return Number.isFinite(pr) || (pr = 0), Pr("sidx", 1, 0, [ur(1), ur(Rt), Er(yt(tr, Rt)), Er(0), cr(0), cr(1), ur(2147483647 & Lr), ur(yt(pr, Rt)), ur(0)])
      },
      Ar = rr => ({
        type: "mdat",
        largeSize: rr
      }),
      dr = rr => Wr("moov", void 0, [Ir(rr.creationTime, rr.trackDatas), ...rr.trackDatas.map((Lr => Xr(Lr, rr.creationTime))), rr.isFragmented ? FL(rr.trackDatas) : null, ML(rr)]),
      Ir = (rr, Lr) => {
        const tr = Math.max(0, ...Lr.map((rr => Math.max(0, yt(qt(rr), Rt) + yt(rr.startTimestampOffset ?? 0, Rt))))),
          pr = Math.max(0, ...Lr.map((rr => rr.track.id))) + 1,
          sr = !(0, br.Zb)(rr) || !(0, br.Zb)(tr),
          Kr = sr ? Er : ur;
        return Pr("mvhd", +sr, 0, [Kr(rr), Kr(rr), ur(Rt), Kr(tr), ir(1), Fr(1), Array(10).fill(0), Jr(br.n), Array(24).fill(0), ur(pr)])
      },
      Xr = (rr, Lr) => {
        const tr = Nt(rr),
          pr = null !== rr.startTimestampOffset && 0 !== rr.startTimestampOffset;
        return Wr("trak", void 0, [Mr(rr, Lr), pr ? hr(rr) : null, mr(rr, Lr), void 0 !== tr.name ? Wr("udta", void 0, [Wr("name", [...br.hd.encode(tr.name)])]) : null])
      },
      Mr = (rr, Lr) => {
        const tr = Math.max(0, yt(qt(rr), Rt) + yt(rr.startTimestampOffset ?? 0, Rt)),
          pr = !(0, br.Zb)(Lr) || !(0, br.Zb)(tr),
          sr = pr ? Er : ur;
        let Kr;
        if ("video" === rr.type && rr.track.metadata.transformationMatrix) Kr = rr.track.metadata.transformationMatrix;
        else if ("video" === rr.type) {
          const {
            rotation: Lr,
            flip: tr
          } = rr.track.metadata, pr = (0, br.sc)((0, br.Mc)(Lr ?? 0), (0, br.Uc)(tr ? -1 : 1, 1));
          Kr = (0, br.Y)(pr, rr.info.width, rr.info.height)
        } else Kr = br.n;
        let Cr = 2;
        !1 !== rr.track.metadata.disposition?.default && (Cr |= 1);
        const kr = "video" === rr.type ? 0 : "audio" === rr.type ? 1 : "subtitle" === rr.type ? 2 : (0, br.M)(rr);
        return Pr("tkhd", +pr, Cr, [sr(Lr), sr(Lr), ur(rr.track.id), ur(0), sr(tr), Array(8).fill(0), cr(0), cr(kr), Fr("audio" === rr.type ? 1 : 0), cr(0), Jr(Kr), ir("video" === rr.type ? rr.info.width : 0), ir("video" === rr.type ? rr.info.height : 0)])
      },
      hr = rr => {
        const Lr = rr.startTimestampOffset;
        if ((0, br.P)(null !== Lr), Lr > 0) {
          const tr = yt(Lr, Rt),
            pr = yt(qt(rr), Rt),
            sr = !(0, br.Zb)(tr) || !(0, br.Zb)(pr),
            Kr = sr ? Er : ur,
            Cr = sr ? Yr : Hr;
          return Wr("edts", void 0, [Pr("elst", sr ? 1 : 0, 0, [ur(2), Kr(tr), Cr(-1), ir(1), Kr(pr), Cr(0), ir(1)])])
        } {
          const tr = yt(-Lr, rr.timescale),
            pr = Math.max(0, yt(qt(rr), Rt) + yt(Lr, Rt)),
            sr = !(0, br.Qb)(tr) || !(0, br.Zb)(pr),
            Kr = sr ? Er : ur,
            Cr = sr ? Yr : Hr;
          return Wr("edts", void 0, [Pr("elst", sr ? 1 : 0, 0, [ur(1), Kr(pr), Cr(tr), ir(1)])])
        }
      },
      mr = (rr, Lr) => Wr("mdia", void 0, [Gr(rr, Lr), zr(!0, Qr[rr.type], Vr[rr.type]), Ur(rr)]),
      Gr = (rr, Lr) => {
        const tr = yt(qt(rr), rr.timescale),
          pr = !(0, br.Zb)(Lr) || !(0, br.Zb)(tr),
          sr = pr ? Er : ur;
        return Pr("mdhd", +pr, 0, [sr(Lr), sr(Lr), ur(rr.timescale), sr(tr), cr(Ct(rr.track.metadata.languageCode ?? br.G)), cr(0)])
      },
      Qr = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Vr = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      zr = function(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Pr("hdlr", 0, 0, [rr ? Tr("mhlr") : ur(0), Tr(Lr), Tr(pr), ur(0), ur(0), Tr(tr, !0)])
      },
      Ur = rr => Wr("minf", void 0, [rL[rr.type](), LL(), sL(rr)]),
      rL = {
        video: () => Pr("vmhd", 0, 1, [cr(0), cr(0), cr(0), cr(0)]),
        audio: () => Pr("smhd", 0, 0, [cr(0), cr(0)]),
        subtitle: () => Pr("nmhd", 0, 0)
      },
      LL = () => Wr("dinf", void 0, [tL()]),
      tL = () => Pr("dref", 0, 0, [ur(1)], [pL()]),
      pL = () => Pr("url ", 0, 1),
      sL = rr => {
        const Lr = rr.compositionTimeOffsetTable.length > 1 || rr.compositionTimeOffsetTable.some((rr => 0 !== rr.sampleCompositionTimeOffset));
        return Wr("stbl", void 0, [KL(rr), cL(rr), Lr ? EL(rr) : null, Lr ? YL(rr) : null, fL(rr), uL(rr), HL(rr), lL(rr)])
      },
      KL = rr => {
        let Lr;
        if ("video" === rr.type) Lr = CL(rt(rr.track.source._codec, rr.info.decoderConfig.codec), rr);
        else if ("audio" === rr.type) {
          const tr = tt(rr.track.source._codec, rr.info.decoderConfig.codec, rr.muxer.isQuickTime);
          (0, br.P)(tr), Lr = NL(tr, rr)
        } else "subtitle" === rr.type && (Lr = gL(st[rr.track.source._codec], rr));
        return (0, br.P)(Lr), Pr("stsd", 0, 0, [ur(1)], [Lr])
      },
      CL = (rr, Lr) => Wr(rr, [Array(6).fill(0), cr(1), cr(0), cr(0), Array(12).fill(0), cr(Lr.info.width), cr(Lr.info.height), ur(4718592), ur(4718592), ur(0), cr(1), gr(vr.e.length), Tr(vr.e), Array(31 - vr.e.length).fill(0), cr(Lr.info.hasAlphaChannel ? 32 : 24), lr(65535)], [Lt[Lr.track.source._codec]?.(Lr) ?? null, kL(Lr), (0, br.gb)(Lr.info.decoderConfig.colorSpace) ? null : SL(Lr), bL(Lr)]),
      bL = rr => 0 === rr.avgBitrate && 0 === rr.maxBitrate ? null : Wr("btrt", [ur(0), ur(rr.maxBitrate), ur(rr.avgBitrate)]),
      kL = rr => rr.info.pixelAspectRatio.num === rr.info.pixelAspectRatio.den ? null : Wr("pasp", [ur(rr.info.pixelAspectRatio.num), ur(rr.info.pixelAspectRatio.den)]),
      SL = rr => {
        const Lr = rr.info.decoderConfig.colorSpace;
        return Wr("colr", [Tr(rr.muxer.isQuickTime ? "nclc" : "nclx"), cr(null != Lr?.primaries ? br.h[Lr.primaries] : 2), cr(null != Lr?.transfer ? br.z[Lr.transfer] : 2), cr(null != Lr?.matrix ? br.r[Lr.matrix] : 2), rr.muxer.isQuickTime ? [] : gr((Lr?.fullRange ? 1 : 0) << 7)])
      },
      RL = rr => {
        if (!rr.info.decoderConfig) return null;
        const Lr = rr.info.decoderConfig,
          tr = Lr.codec.split("."),
          pr = Number(tr[1]),
          sr = Number(tr[2]),
          Kr = (Number(tr[3]) << 4) + ((tr[4] ? Number(tr[4]) : 1) << 1) + (tr[8] ? Number(tr[8]) : Number(Lr.colorSpace?.fullRange ?? 0)),
          Cr = tr[5] ? Number(tr[5]) : Lr.colorSpace?.primaries ? br.h[Lr.colorSpace.primaries] : 1,
          kr = tr[6] ? Number(tr[6]) : Lr.colorSpace?.transfer ? br.z[Lr.colorSpace.transfer] : 1,
          Sr = tr[7] ? Number(tr[7]) : Lr.colorSpace?.matrix ? br.r[Lr.colorSpace.matrix] : 1;
        return Pr("vpcC", 1, 0, [gr(pr), gr(sr), gr(Kr), gr(Cr), gr(kr), gr(Sr), cr(0)])
      },
      NL = (rr, Lr) => {
        let tr, pr = 0,
          Kr = 16;
        const Cr = sr.p.includes(Lr.track.source._codec);
        if (Cr) {
          const rr = Lr.track.source._codec,
            {
              sampleSize: tr
            } = (0, sr.N)(rr);
          Kr = 8 * tr, Kr > 16 && (pr = 1)
        }
        if (Lr.muxer.isQuickTime && (pr = 1), 0 === pr) tr = [Array(6).fill(0), cr(1), cr(pr), cr(0), ur(0), cr(Lr.info.numberOfChannels), cr(Kr), cr(0), cr(0), cr(Lr.info.sampleRate < 65536 ? Lr.info.sampleRate : 0), cr(0)];
        else {
          const rr = Cr ? 0 : -2;
          tr = [Array(6).fill(0), cr(1), cr(pr), cr(0), ur(0), cr(Lr.info.numberOfChannels), cr(Math.min(Kr, 16)), lr(rr), cr(0), cr(Lr.info.sampleRate < 65536 ? Lr.info.sampleRate : 0), cr(0), Cr ? [ur(1), ur(Kr / 8), ur(Lr.info.numberOfChannels * Kr / 8)] : [ur(0), ur(0), ur(0)], ur(2)]
        }
        return Wr(rr, tr, [pt(Lr.track.source._codec, Lr.muxer.isQuickTime)?.(Lr) ?? null, bL(Lr)])
      },
      yL = rr => {
        let Lr;
        switch (rr.track.source._codec) {
          case "aac":
            Lr = 64;
            break;
          case "mp3":
            Lr = 107;
            break;
          case "vorbis":
            Lr = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${rr.track.source._codec}`)
        }
        let tr = [...gr(Lr), ...gr(21), ...fr(0), ...ur(rr.maxBitrate), ...ur(rr.avgBitrate)];
        if (rr.info.decoderConfig.description) {
          const Lr = (0, br.rd)(rr.info.decoderConfig.description);
          tr = [...tr, ...gr(5), ...Dr(Lr.byteLength), ...Lr]
        }
        return tr = [...cr(1), ...gr(0), ...gr(4), ...Dr(tr.length), ...tr, ...gr(6), ...gr(1), ...gr(2)], tr = [...gr(3), ...Dr(tr.length), ...tr], Pr("esds", 0, 0, tr)
      },
      qL = rr => Wr("wave", void 0, [BL(rr), aL(rr), Wr("\0\0\0\0")]),
      BL = rr => Wr("frma", [Tr(tt(rr.track.source._codec, rr.info.decoderConfig.codec, rr.muxer.isQuickTime))]),
      aL = rr => {
        const {
          littleEndian: Lr
        } = (0, sr.N)(rr.track.source._codec);
        return Wr("enda", [cr(+Lr)])
      },
      eL = rr => {
        let Lr = rr.info.numberOfChannels,
          tr = 3840,
          pr = rr.info.sampleRate,
          sr = 0,
          Kr = 0,
          Cr = new Uint8Array(0);
        const kr = rr.info.decoderConfig?.description;
        if (kr) {
          (0, br.P)(kr.byteLength >= 18);
          const rr = (0, br.rd)(kr),
            Sr = (0, ar.eb)(rr);
          Lr = Sr.outputChannelCount, tr = Sr.preSkip, pr = Sr.inputSampleRate, sr = Sr.outputGain, Kr = Sr.channelMappingFamily, Sr.channelMappingTable && (Cr = Sr.channelMappingTable)
        }
        return Wr("dOps", [gr(0), gr(Lr), cr(tr), ur(pr), lr(sr), gr(Kr), ...Cr])
      },
      ZL = rr => {
        const Lr = rr.info.decoderConfig?.description;
        (0, br.P)(Lr);
        const tr = (0, br.rd)(Lr);
        return Pr("dfLa", 0, 0, [...tr.subarray(4)])
      },
      vL = rr => {
        const {
          littleEndian: Lr,
          sampleSize: tr
        } = (0, sr.N)(rr.track.source._codec);
        return Pr("pcmC", 0, 0, [gr(+Lr), gr(8 * tr)])
      },
      wL = rr => {
        (0, br.P)(rr.info.primingPacket);
        const Lr = (0, ar.W)(rr.info.primingPacket.data);
        if (!Lr) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const tr = new Uint8Array(3),
          pr = new er.d(tr);
        return pr.writeBits(2, Lr.fscod), pr.writeBits(5, Lr.bsid), pr.writeBits(3, Lr.bsmod), pr.writeBits(3, Lr.acmod), pr.writeBits(1, Lr.lfeon), pr.writeBits(5, Lr.bitRateCode), pr.writeBits(5, 0), Wr("dac3", [...tr])
      },
      xL = rr => {
        (0, br.P)(rr.info.primingPacket);
        const Lr = (0, ar.Z)(rr.info.primingPacket.data);
        if (!Lr) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let tr = 16;
        for (const Cr of Lr.substreams) tr += 23, Cr.numDepSub > 0 ? tr += 9 : tr += 1;
        const pr = Math.ceil(tr / 8),
          sr = new Uint8Array(pr),
          Kr = new er.d(sr);
        Kr.writeBits(13, Lr.dataRate), Kr.writeBits(3, Lr.substreams.length - 1);
        for (const Cr of Lr.substreams) Kr.writeBits(2, Cr.fscod), Kr.writeBits(5, Cr.bsid), Kr.writeBits(1, 0), Kr.writeBits(1, 0), Kr.writeBits(3, Cr.bsmod), Kr.writeBits(3, Cr.acmod), Kr.writeBits(1, Cr.lfeon), Kr.writeBits(3, 0), Kr.writeBits(4, Cr.numDepSub), Cr.numDepSub > 0 ? Kr.writeBits(9, Cr.chanLoc) : Kr.writeBits(1, 0);
        return Wr("dec3", [...sr])
      },
      jL = rr => {
        (0, br.P)(rr.info.primingPacket);
        const Lr = (0, ar.X)(rr.info.primingPacket.data);
        if (!Lr) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Wr("ddts", [...(0, ar.p)(Lr)])
      },
      gL = (rr, Lr) => Wr(rr, [Array(6).fill(0), cr(1)], [Kt[Lr.track.source._codec](Lr), bL(Lr)]),
      cL = rr => Pr("stts", 0, 0, [ur(rr.timeToSampleTable.length), rr.timeToSampleTable.map((rr => [ur(rr.sampleCount), ur(rr.sampleDelta)]))]),
      lL = rr => {
        if (rr.samples.every((rr => "key" === rr.type))) return null;
        const Lr = [...rr.samples.entries()].filter((rr => {
          let [, Lr] = rr;
          return "key" === Lr.type
        }));
        return Pr("stss", 0, 0, [ur(Lr.length), Lr.map((rr => {
          let [Lr] = rr;
          return ur(Lr + 1)
        }))])
      },
      fL = rr => Pr("stsc", 0, 0, [ur(rr.compactlyCodedChunkTable.length), rr.compactlyCodedChunkTable.map((rr => [ur(rr.firstChunk), ur(rr.samplesPerChunk), ur(1)]))]),
      uL = rr => {
        if ("audio" === rr.type && rr.info.requiresPcmTransformation) {
          const {
            sampleSize: Lr
          } = (0, sr.N)(rr.track.source._codec);
          return Pr("stsz", 0, 0, [ur(Lr * rr.info.numberOfChannels), ur(rr.samples.reduce(((Lr, tr) => Lr + yt(tr.duration, rr.timescale)), 0))])
        }
        return Pr("stsz", 0, 0, [ur(0), ur(rr.samples.length), rr.samples.map((rr => ur(rr.size)))])
      },
      HL = rr => rr.finalizedChunks.length > 0 && (0, br.lc)(rr.finalizedChunks).offset >= 2 ** 32 ? Pr("co64", 0, 0, [ur(rr.finalizedChunks.length), rr.finalizedChunks.map((rr => Er(rr.offset)))]) : Pr("stco", 0, 0, [ur(rr.finalizedChunks.length), rr.finalizedChunks.map((rr => ur(rr.offset)))]),
      EL = rr => Pr("ctts", 1, 0, [ur(rr.compositionTimeOffsetTable.length), rr.compositionTimeOffsetTable.map((rr => [ur(rr.sampleCount), Hr(rr.sampleCompositionTimeOffset)]))]),
      YL = rr => {
        let Lr = 1 / 0,
          tr = -1 / 0,
          pr = 1 / 0,
          sr = -1 / 0;
        (0, br.P)(rr.compositionTimeOffsetTable.length > 0), (0, br.P)(rr.samples.length > 0);
        for (let Cr = 0; Cr < rr.compositionTimeOffsetTable.length; Cr++) {
          const pr = rr.compositionTimeOffsetTable[Cr];
          Lr = Math.min(Lr, pr.sampleCompositionTimeOffset), tr = Math.max(tr, pr.sampleCompositionTimeOffset)
        }
        for (let Cr = 0; Cr < rr.samples.length; Cr++) {
          const Lr = rr.samples[Cr];
          pr = Math.min(pr, yt(Lr.timestamp, rr.timescale)), sr = Math.max(sr, yt(Lr.timestamp + Lr.duration, rr.timescale))
        }
        const Kr = Math.max(-Lr, 0);
        return sr >= 2 ** 31 ? null : Pr("cslg", 0, 0, [Hr(Kr), Hr(Lr), Hr(tr), Hr(pr), Hr(sr)])
      },
      FL = rr => Wr("mvex", void 0, rr.map(iL)),
      iL = rr => Pr("trex", 0, 0, [ur(rr.track.id), ur(1), ur(0), ur(0), ur(0)]),
      nL = (rr, Lr) => Wr("moof", void 0, [DL(rr), ...Lr.map(JL)]),
      DL = rr => Pr("mfhd", 0, 0, [ur(rr)]),
      TL = rr => {
        let Lr = 0,
          tr = 0;
        const pr = "delta" === rr.type;
        return tr |= +pr, Lr |= pr ? 1 : 2, Lr << 24 | tr << 16
      },
      JL = rr => Wr("traf", void 0, [WL(rr), PL(rr), oL(rr)]),
      WL = rr => {
        (0, br.P)(rr.currentChunk);
        let Lr = 0;
        Lr |= 8, Lr |= 16, Lr |= 32, Lr |= 131072;
        const tr = rr.currentChunk.samples[1] ?? rr.currentChunk.samples[0],
          pr = {
            duration: tr.timescaleUnitsToNextSample,
            size: tr.size,
            flags: TL(tr)
          };
        return Pr("tfhd", 0, 131128, [ur(rr.track.id), ur(pr.duration), ur(pr.size), ur(pr.flags)])
      },
      PL = rr => ((0, br.P)(rr.currentChunk), Pr("tfdt", 1, 0, [Er(yt(rr.currentChunk.startTimestamp, rr.timescale))])),
      oL = rr => {
        (0, br.P)(rr.currentChunk);
        const Lr = rr.currentChunk.samples.map((rr => rr.timescaleUnitsToNextSample)),
          tr = rr.currentChunk.samples.map((rr => rr.size)),
          pr = rr.currentChunk.samples.map(TL),
          sr = rr.currentChunk.samples.map((Lr => yt(Lr.timestamp - Lr.decodeTimestamp, rr.timescale))),
          Kr = new Set(Lr),
          Cr = new Set(tr),
          kr = new Set(pr),
          Sr = new Set(sr),
          Rr = 2 === kr.size && pr[0] !== pr[1],
          Nr = Kr.size > 1,
          yr = Cr.size > 1,
          qr = !Rr && kr.size > 1,
          Br = Sr.size > 1 || [...Sr].some((rr => 0 !== rr));
        let ar = 0;
        return ar |= 1, ar |= 4 * +Rr, ar |= 256 * +Nr, ar |= 512 * +yr, ar |= 1024 * +qr, ar |= 2048 * +Br, Pr("trun", 1, ar, [ur(rr.currentChunk.samples.length), ur(rr.currentChunk.offset - rr.currentChunk.moofOffset || 0), Rr ? ur(pr[0]) : [], rr.currentChunk.samples.map(((rr, Kr) => [Nr ? ur(Lr[Kr]) : [], yr ? ur(tr[Kr]) : [], qr ? ur(pr[Kr]) : [], Br ? Hr(sr[Kr]) : []]))])
      },
      OL = rr => Pr("tfra", 1, 0, [ur(rr.track.id), ur(63), ur(rr.finalizedChunks.length), rr.finalizedChunks.map((Lr => [Er(yt(Lr.samples[0].timestamp, rr.timescale)), Er(Lr.moofOffset), ur(Lr.trafIndex + 1), ur(1), ur(1)]))]),
      AL = () => Pr("mfro", 0, 0, [ur(0)]),
      dL = () => Wr("vtte"),
      IL = (rr, Lr, tr, pr, sr) => Wr("vttc", void 0, [null !== sr ? Wr("vsid", [Hr(sr)]) : null, null !== tr ? Wr("iden", [...br.hd.encode(tr)]) : null, null !== Lr ? Wr("ctim", [...br.hd.encode((0, Zr.g)(Lr))]) : null, null !== pr ? Wr("sttg", [...br.hd.encode(pr)]) : null, Wr("payl", [...br.hd.encode(rr)])]),
      XL = rr => Wr("vtta", [...br.hd.encode(rr)]),
      ML = rr => {
        const Lr = [],
          tr = rr.format._options.metadataFormat ?? "auto",
          pr = rr.output._metadataTags;
        if ("mdir" === tr || "auto" === tr && !rr.isQuickTime) {
          const rr = VL(pr);
          rr && Lr.push(rr)
        } else if ("mdta" === tr) {
          const rr = zL(pr);
          rr && Lr.push(rr)
        } else("udta" === tr || "auto" === tr && rr.isQuickTime) && hL(Lr, rr.output._metadataTags);
        return 0 === Lr.length ? null : Wr("udta", void 0, Lr)
      },
      hL = (rr, Lr) => {
        for (const {
            key: tr,
            value: pr
          }
          of(0, br.hc)(Lr)) switch (tr) {
          case "title":
            rr.push(mL("\xa9nam", pr));
            break;
          case "description":
            rr.push(mL("\xa9des", pr));
            break;
          case "artist":
            rr.push(mL("\xa9ART", pr));
            break;
          case "album":
            rr.push(mL("\xa9alb", pr));
            break;
          case "albumArtist":
            rr.push(mL("albr", pr));
            break;
          case "genre":
            rr.push(mL("\xa9gen", pr));
            break;
          case "date":
            rr.push(mL("\xa9day", pr.toISOString().slice(0, 10)));
            break;
          case "comment":
            rr.push(mL("\xa9cmt", pr));
            break;
          case "lyrics":
            rr.push(mL("\xa9lyr", pr));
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
            (0, br.M)(tr)
        }
        if (Lr.raw)
          for (const tr in Lr.raw) {
            const pr = Lr.raw[tr];
            null == pr || 4 !== tr.length || rr.some((rr => rr.type === tr)) || ("string" === typeof pr ? rr.push(mL(tr, pr)) : pr instanceof Uint8Array && rr.push(Wr(tr, Array.from(pr))))
          }
      },
      mL = (rr, Lr) => {
        const tr = br.hd.encode(Lr);
        return Wr(rr, [cr(tr.length), cr(Ct("und")), Array.from(tr)])
      },
      GL = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      QL = (rr, Lr) => {
        const tr = [];
        for (const {
            key: pr,
            value: sr
          }
          of(0, br.hc)(rr)) switch (pr) {
          case "title":
            tr.push({
              key: Lr ? "title" : "\xa9nam",
              value: UL(sr)
            });
            break;
          case "description":
            tr.push({
              key: Lr ? "description" : "\xa9des",
              value: UL(sr)
            });
            break;
          case "artist":
            tr.push({
              key: Lr ? "artist" : "\xa9ART",
              value: UL(sr)
            });
            break;
          case "album":
            tr.push({
              key: Lr ? "album" : "\xa9alb",
              value: UL(sr)
            });
            break;
          case "albumArtist":
            tr.push({
              key: Lr ? "album_artist" : "aART",
              value: UL(sr)
            });
            break;
          case "comment":
            tr.push({
              key: Lr ? "comment" : "\xa9cmt",
              value: UL(sr)
            });
            break;
          case "genre":
            tr.push({
              key: Lr ? "genre" : "\xa9gen",
              value: UL(sr)
            });
            break;
          case "beatsPerMinute":
            Lr || tr.push({
              key: "tmpo",
              value: Wr("data", [ur(21), ur(0), cr(sr)])
            });
            break;
          case "lyrics":
            tr.push({
              key: Lr ? "lyrics" : "\xa9lyr",
              value: UL(sr)
            });
            break;
          case "date":
            tr.push({
              key: Lr ? "date" : "\xa9day",
              value: UL(sr.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const rr of sr) "coverFront" === rr.kind && tr.push({
              key: "covr",
              value: Wr("data", [ur(GL[rr.mimeType] ?? 0), ur(0), Array.from(rr.data)])
            });
            break;
          case "trackNumber":
            if (Lr) {
              const Lr = void 0 !== rr.tracksTotal ? `${sr}/${rr.tracksTotal}` : sr.toString();
              tr.push({
                key: "track",
                value: UL(Lr)
              })
            } else tr.push({
              key: "trkn",
              value: Wr("data", [ur(0), ur(0), cr(0), cr(sr), cr(rr.tracksTotal ?? 0), cr(0)])
            });
            break;
          case "discNumber":
            Lr || tr.push({
              key: "disc",
              value: Wr("data", [ur(0), ur(0), cr(0), cr(sr), cr(rr.discsTotal ?? 0), cr(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, br.M)(pr)
        }
        if (rr.raw)
          for (const pr in rr.raw) {
            const sr = rr.raw[pr];
            null == sr || !Lr && 4 !== pr.length || tr.some((rr => rr.key === pr)) || ("string" === typeof sr ? tr.push({
              key: pr,
              value: UL(sr)
            }) : sr instanceof Uint8Array ? tr.push({
              key: pr,
              value: Wr("data", [ur(0), ur(0), Array.from(sr)])
            }) : sr instanceof qr.l && tr.push({
              key: pr,
              value: Wr("data", [ur(GL[sr.mimeType] ?? 0), ur(0), Array.from(sr.data)])
            }))
          }
        return tr
      },
      VL = rr => {
        const Lr = QL(rr, !1);
        return 0 === Lr.length ? null : Pr("meta", 0, 0, void 0, [zr(!1, "mdir", "", "appl"), Wr("ilst", void 0, Lr.map((rr => Wr(rr.key, void 0, [rr.value]))))])
      },
      zL = rr => {
        const Lr = QL(rr, !0);
        return 0 === Lr.length ? null : Wr("meta", void 0, [zr(!1, "mdta", ""), Pr("keys", 0, 0, [ur(Lr.length)], Lr.map((rr => Wr("mdta", [...br.hd.encode(rr.key)])))), Wr("ilst", void 0, Lr.map(((rr, Lr) => {
          const tr = String.fromCharCode(...ur(Lr + 1));
          return Wr(tr, void 0, [rr.value])
        })))])
      },
      UL = rr => Wr("data", [ur(1), ur(0), ...br.hd.encode(rr)]),
      rt = (rr, Lr) => {
        switch (rr) {
          case "avc":
            return Lr.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Lr
        }
      },
      Lt = {
        avc: rr => rr.info.decoderConfig && Wr("avcC", [...(0, br.rd)(rr.info.decoderConfig.description)]),
        hevc: rr => rr.info.decoderConfig && Wr("hvcC", [...(0, br.rd)(rr.info.decoderConfig.description)]),
        vp8: RL,
        vp9: RL,
        av1: rr => Wr("av1C", (0, sr.C)(rr.info.decoderConfig.codec)),
        prores: null
      },
      tt = (rr, Lr, tr) => {
        switch (rr) {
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
            return Lr
        }
        if (tr) switch (rr) {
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
        } else switch (rr) {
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
      pt = (rr, Lr) => {
        switch (rr) {
          case "aac":
          case "mp3":
          case "vorbis":
            return yL;
          case "opus":
            return eL;
          case "flac":
            return ZL;
          case "ac3":
            return wL;
          case "eac3":
            return xL;
          case "dts":
            return jL
        }
        if (Lr) switch (rr) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return qL
        } else switch (rr) {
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
            return vL
        }
        return null
      },
      st = {
        webvtt: "wvtt"
      },
      Kt = {
        webvtt: rr => Wr("vttC", [...br.hd.encode(rr.info.config.description)])
      },
      Ct = rr => {
        (0, br.P)(3 === rr.length);
        let Lr = 0;
        for (let tr = 0; tr < 3; tr++) Lr <<= 5, Lr += rr.charCodeAt(tr) - 96;
        return Lr
      };
    var bt = tr(42410),
      kt = tr(42413);
    const St = rr => {
        const Lr = rr.filePos,
          tr = Rr(rr, 9),
          pr = new er.d(tr);
        if (4095 !== pr.readBits(12)) return null;
        pr.skipBits(1);
        if (0 !== pr.readBits(2)) return null;
        const sr = pr.readBits(1),
          Kr = pr.readBits(2) + 1,
          Cr = pr.readBits(4);
        if (15 === Cr) return null;
        pr.skipBits(1);
        const br = pr.readBits(3);
        if (0 === br) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        pr.skipBits(1), pr.skipBits(1), pr.skipBits(1), pr.skipBits(1);
        const kr = pr.readBits(13);
        pr.skipBits(11);
        const Sr = pr.readBits(2) + 1;
        if (1 !== Sr) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Nr = null;
        return 1 === sr ? rr.filePos -= 2 : Nr = pr.readBits(16), {
          objectType: Kr,
          samplingFrequencyIndex: Cr,
          channelConfiguration: br,
          frameLength: kr,
          numberOfAacFrames: Sr,
          crcCheck: Nr,
          startPos: Lr
        }
      },
      Rt = 57600,
      Nt = rr => {
        const Lr = {},
          tr = rr.track;
        return void 0 !== tr.metadata.name && (Lr.name = tr.metadata.name), Lr
      },
      yt = function(rr, Lr) {
        const tr = rr * Lr;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(tr) : tr
      },
      qt = rr => {
        if (0 === rr.samples.length) return 0;
        let Lr = 1 / 0,
          tr = -1 / 0;
        for (let pr = 0; pr < rr.samples.length; pr++) {
          const sr = rr.samples[pr];
          sr.timestamp < Lr && (Lr = sr.timestamp), sr.timestamp + sr.duration > tr && (tr = sr.timestamp + sr.duration)
        }
        return Lr === 1 / 0 ? 0 : tr - Lr
      };
    class Bt extends Br {
      constructor(rr, Lr) {
        super(rr), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new kt.e, this.auxWriter = new bt.d(this.auxTarget, !1), this.auxBoxWriter = new wr(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, br.Dc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Lr, this.formatOptions = {
          ...Lr._options
        }, this.isQuickTime = Lr instanceof Pt, this.isCmaf = Lr instanceof Wt, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Lr instanceof Wt ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const rr = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((rr => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : rr instanceof kt.e)), this.boxWriter = new wr(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof kt.e && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const rr = await this.output._getInitTarget(),
            Lr = new bt.d(rr, !0);
          Lr.start(), this.initWriter = Lr, this.initBoxWriter = new wr(Lr)
        }
        const Lr = this.output.tracks.some((rr => rr.isVideoTrack() && "avc" === rr.source._codec));
        {
          const rr = this.initBoxWriter ?? this.boxWriter;
          if ((0, br.P)(rr), this.formatOptions.onFtyp && rr.writer.startTrackingWrites(), rr.writeBox((rr => {
              const Lr = 512;
              return rr.isQuickTime ? Wr("ftyp", [Tr("qt  "), ur(Lr), Tr("qt  ")]) : rr.fragmented ? rr.cmaf ? Wr("ftyp", [Tr("iso5"), ur(Lr), Tr("iso5"), Tr("iso6"), Tr("mp41"), Tr("cmfc"), Tr("dash")]) : Wr("ftyp", [Tr("iso5"), ur(Lr), Tr("iso5"), Tr("iso6"), Tr("mp41")]) : Wr("ftyp", [Tr("isom"), ur(Lr), Tr("isom"), rr.holdsAvc ? Tr("avc1") : [], Tr("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Lr,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Lr,
              start: tr
            } = rr.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Lr, tr)
          }
          this.ftypSize = rr.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const tr of this.output.tracks)
            if (void 0 === tr.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, br.P)(this.writer), (0, br.P)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ar(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const tr of this.output.tracks) tr.isVideoTrack() && tr.metadata.decoderConfig ? this.getVideoTrackData(tr, tr.metadata.primingPacket ?? null, {
          decoderConfig: tr.metadata.decoderConfig
        }) : tr.isAudioTrack() && tr.metadata.decoderConfig && this.getAudioTrackData(tr, tr.metadata.primingPacket ?? null, {
          decoderConfig: tr.metadata.decoderConfig
        });
        rr()
      }
      allTracksAreKnown() {
        for (const rr of this.output.tracks)
          if (!rr.source._closed && !this.trackDatas.some((Lr => Lr.track === rr))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const rr = this.trackDatas.map((rr => {
          if ("video" === rr.type) return rr.info.decoderConfig.codec;
          if ("audio" === rr.type) return rr.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [rr.track.source._codec]
        }));
        return (rr => {
          let Lr = (rr.hasVideo ? "video/" : rr.hasAudio ? "audio/" : "application/") + (rr.isQuickTime ? "quicktime" : "mp4");
          rr.codecStrings.length > 0 && (Lr += `; codecs="${[...new Set(rr.codecStrings)].join(", ")}"`);
          return Lr
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((rr => "video" === rr.type)),
          hasAudio: this.trackDatas.some((rr => "audio" === rr.type)),
          codecStrings: rr
        })
      }
      getVideoTrackData(rr, Lr, tr) {
        const pr = this.trackDatas.find((Lr => Lr.track === rr));
        if (pr) return pr;
        (0, sr.S)(tr, rr.source._codec), (0, br.P)(tr), (0, br.P)(tr.decoderConfig);
        const Kr = {
          ...tr.decoderConfig
        };
        (0, br.P)(void 0 !== Kr.codedWidth), (0, br.P)(void 0 !== Kr.codedHeight);
        let Cr = !1;
        if ("avc" !== rr.source._codec || Kr.description) {
          if ("hevc" === rr.source._codec && !Kr.description) {
            if (!Lr) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const rr = (0, ar.G)(Lr.data);
            if (!rr) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Kr.description = (0, ar.lb)(rr), Cr = !0
          }
        } else {
          if (!Lr) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const rr = (0, ar.B)(Lr.data);
          if (!rr) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Kr.description = (0, ar.jb)(rr), Cr = !0
        }
        const kr = (0, br.kb)(1 / (rr.metadata.frameRate ?? Rt), 1e6).den,
          Sr = Kr.displayAspectWidth,
          Rr = Kr.displayAspectHeight,
          Nr = void 0 === Sr || void 0 === Rr ? {
            num: 1,
            den: 1
          } : (0, br.ed)({
            num: Sr * Kr.codedHeight,
            den: Rr * Kr.codedWidth
          }),
          yr = "ap4h" === Kr.codec || "ap4x" === Kr.codec,
          qr = {
            muxer: this,
            track: rr,
            type: "video",
            info: {
              width: Kr.codedWidth,
              height: Kr.codedHeight,
              pixelAspectRatio: Nr,
              decoderConfig: Kr,
              requiresAnnexBTransformation: Cr,
              hasAlphaChannel: yr
            },
            timescale: kr,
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
            avgBitrate: rr.source._nominalBitrate ?? rr.metadata.averageBitrate ?? 0,
            maxBitrate: rr.source._nominalBitrate ?? rr.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(qr), this.trackDatas.sort(((rr, Lr) => rr.track.id - Lr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), qr
      }
      getAudioTrackData(rr, Lr, tr) {
        const Kr = this.trackDatas.find((Lr => Lr.track === rr));
        if (Kr) return Kr;
        (0, sr.O)(tr, rr.source._codec), (0, br.P)(tr), (0, br.P)(tr.decoderConfig);
        const Cr = {
          ...tr.decoderConfig
        };
        let Sr = !1;
        if ("aac" === rr.source._codec && !Cr.description) {
          if (!Lr) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const rr = St(kr.tempFromBytes(Lr.data));
          if (!rr) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const tr = pr.e[rr.samplingFrequencyIndex],
            sr = pr.b[rr.channelConfiguration];
          if (void 0 === tr || void 0 === sr) throw new Error("Invalid ADTS frame header.");
          Cr.description = (0, pr.i)({
            objectType: rr.objectType,
            outputSampleRate: tr,
            outputNumberOfChannels: sr
          }), Sr = !0
        }
        if (!Lr) {
          if ("ac3" === rr.source._codec || "eac3" === rr.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === rr.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Rr = {
          muxer: this,
          track: rr,
          type: "audio",
          info: {
            numberOfChannels: tr.decoderConfig.numberOfChannels,
            sampleRate: tr.decoderConfig.sampleRate,
            decoderConfig: Cr,
            requiresPcmTransformation: !this.isFragmented && sr.p.includes(rr.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Sr,
            primingPacket: Lr
          },
          timescale: Cr.sampleRate,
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
          avgBitrate: rr.source._nominalBitrate ?? rr.metadata.averageBitrate ?? 0,
          maxBitrate: rr.source._nominalBitrate ?? rr.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Rr), this.trackDatas.sort(((rr, Lr) => rr.track.id - Lr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Rr
      }
      getSubtitleTrackData(rr, Lr) {
        const tr = this.trackDatas.find((Lr => Lr.track === rr));
        if (tr) return tr;
        (0, sr.Q)(Lr), (0, br.P)(Lr), (0, br.P)(Lr.config);
        const pr = {
          muxer: this,
          track: rr,
          type: "subtitle",
          info: {
            config: Lr.config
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
          avgBitrate: rr.source._nominalBitrate ?? rr.metadata.averageBitrate ?? 0,
          maxBitrate: rr.source._nominalBitrate ?? rr.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(pr), this.trackDatas.sort(((rr, Lr) => rr.track.id - Lr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pr
      }
      async addEncodedVideoPacket(rr, Lr, tr) {
        const pr = await this.mutex.acquire();
        try {
          const pr = this.getVideoTrackData(rr, Lr, tr);
          let sr = Lr.data;
          if (pr.info.requiresAnnexBTransformation) {
            const rr = [...(0, ar.Q)(sr)].map((rr => sr.subarray(rr.offset, rr.offset + rr.length)));
            if (0 === rr.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            sr = (0, ar.r)(rr, 4)
          }
          this.validateTimestamp(pr.track, Lr.timestamp, "key" === Lr.type);
          const Kr = this.createSampleForTrack(pr, sr, Lr.timestamp, Lr.duration, Lr.type);
          await this.registerSample(pr, Kr)
        } finally {
          pr()
        }
      }
      async addEncodedAudioPacket(rr, Lr, tr) {
        const pr = await this.mutex.acquire();
        try {
          const pr = this.getAudioTrackData(rr, Lr, tr);
          let Kr = Lr.data;
          if (pr.info.requiresAdtsStripping) {
            const rr = St(kr.tempFromBytes(Kr));
            if (!rr) throw new Error("Expected ADTS frame, didn't get one.");
            const Lr = null === rr.crcCheck ? 7 : 9;
            Kr = Kr.subarray(Lr)
          }
          this.validateTimestamp(pr.track, Lr.timestamp, "key" === Lr.type);
          let Cr = Lr.timestamp,
            br = Lr.duration;
          if (pr.info.requiresPcmTransformation) {
            const rr = (0, sr.N)(pr.info.decoderConfig.codec).sampleSize * pr.info.numberOfChannels;
            if (br = Kr.byteLength / rr / pr.info.sampleRate, null !== pr.info.expectedNextPcmPacketTimestamp) {
              const rr = Cr - pr.info.expectedNextPcmPacketTimestamp;
              if (rr < .01) Cr = pr.info.expectedNextPcmPacketTimestamp;
              else {
                const Lr = await this.padWithSilence(pr, pr.info.expectedNextPcmPacketTimestamp, rr);
                Cr = pr.info.expectedNextPcmPacketTimestamp + Lr
              }
            }
            pr.info.expectedNextPcmPacketTimestamp = Cr + br
          }
          const Sr = this.createSampleForTrack(pr, Kr, Cr, br, Lr.type);
          await this.registerSample(pr, Sr)
        } finally {
          pr()
        }
      }
      async padWithSilence(rr, Lr, tr) {
        const pr = yt(tr, rr.timescale);
        if (tr = pr / rr.timescale, pr > 0) {
          const {
            sampleSize: Kr,
            silentValue: Cr
          } = (0, sr.N)(rr.info.decoderConfig.codec), br = pr * rr.info.numberOfChannels, kr = new Uint8Array(Kr * br).fill(Cr), Sr = this.createSampleForTrack(rr, new Uint8Array(kr.buffer), Lr, tr, "key");
          await this.registerSample(rr, Sr)
        }
        return tr
      }
      async addSubtitleCue(rr, Lr, tr) {
        const pr = await this.mutex.acquire();
        try {
          const pr = this.getSubtitleTrackData(rr, tr);
          this.validateTimestamp(pr.track, Lr.timestamp, !0), "webvtt" === rr.source._codec && (pr.cueQueue.push(Lr), await this.processWebVTTCues(pr, Lr.timestamp))
        } finally {
          pr()
        }
      }
      async processWebVTTCues(rr, Lr) {
        for (; rr.cueQueue.length > 0;) {
          rr.lastCueEndTimestamp ??= Math.min(0, rr.cueQueue[0].timestamp);
          const tr = new Set([]);
          for (const Sr of rr.cueQueue)(0, br.P)(Sr.timestamp <= Lr), (0, br.P)(rr.lastCueEndTimestamp <= Sr.timestamp + Sr.duration), tr.add(Math.max(Sr.timestamp, rr.lastCueEndTimestamp)), tr.add(Sr.timestamp + Sr.duration);
          const pr = [...tr].sort(((rr, Lr) => rr - Lr)),
            sr = pr[0],
            Kr = pr[1] ?? sr;
          if (Lr < Kr) break;
          if (rr.lastCueEndTimestamp < sr) {
            this.auxWriter.seek(0);
            const Lr = dL();
            this.auxBoxWriter.writeBox(Lr);
            const tr = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              pr = this.createSampleForTrack(rr, tr, rr.lastCueEndTimestamp, sr - rr.lastCueEndTimestamp, "key");
            await this.registerSample(rr, pr), rr.lastCueEndTimestamp = sr
          }
          this.auxWriter.seek(0);
          for (let Lr = 0; Lr < rr.cueQueue.length; Lr++) {
            const tr = rr.cueQueue[Lr];
            if (tr.timestamp >= Kr) break;
            Zr.k.lastIndex = 0;
            const pr = Zr.k.test(tr.text),
              Cr = tr.timestamp + tr.duration;
            let br = rr.cueToSourceId.get(tr);
            if (void 0 === br && Kr < Cr && (br = rr.nextSourceId++, rr.cueToSourceId.set(tr, br)), tr.notes) {
              const rr = XL(tr.notes);
              this.auxBoxWriter.writeBox(rr)
            }
            const kr = IL(tr.text, pr ? sr : null, tr.identifier ?? null, tr.settings ?? null, br ?? null);
            this.auxBoxWriter.writeBox(kr), Cr === Kr && rr.cueQueue.splice(Lr--, 1)
          }
          const Cr = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            kr = this.createSampleForTrack(rr, Cr, sr, Kr - sr, "key");
          await this.registerSample(rr, kr), rr.lastCueEndTimestamp = Kr
        }
      }
      createSampleForTrack(rr, Lr, tr, pr, sr) {
        return {
          timestamp: tr,
          decodeTimestamp: tr,
          duration: pr,
          data: Lr,
          size: Lr.byteLength,
          type: sr,
          timescaleUnitsToNextSample: yt(pr, rr.timescale)
        }
      }
      processTimestamps(rr, Lr) {
        if (0 === rr.timestampProcessingQueue.length) return;
        if ("audio" === rr.type && rr.info.requiresPcmTransformation) {
          (0, br.P)(!this.isFragmented), rr.startTimestampOffset ??= rr.timestampProcessingQueue[0].timestamp;
          let Lr = 0;
          for (let tr = 0; tr < rr.timestampProcessingQueue.length; tr++) {
            const pr = rr.timestampProcessingQueue[tr];
            Lr += yt(pr.duration, rr.timescale)
          }
          if (0 === rr.timeToSampleTable.length) rr.timeToSampleTable.push({
            sampleCount: Lr,
            sampleDelta: 1
          });
          else {
            (0, br.lc)(rr.timeToSampleTable).sampleCount += Lr
          }
          return void(rr.timestampProcessingQueue.length = 0)
        }
        const tr = rr.timestampProcessingQueue.map((rr => rr.timestamp)).sort(((rr, Lr) => rr - Lr));
        this.isFragmented ? rr.startTimestampOffset ??= Math.min(tr[0], 0) : rr.startTimestampOffset ??= tr[0];
        for (let pr = 0; pr < rr.timestampProcessingQueue.length; pr++) {
          const Lr = rr.timestampProcessingQueue[pr];
          Lr.decodeTimestamp = tr[pr];
          const sr = yt(Lr.timestamp - Lr.decodeTimestamp, rr.timescale),
            Kr = yt(Lr.duration, rr.timescale);
          if (null !== rr.lastTimescaleUnits) {
            (0, br.P)(rr.lastSample);
            const tr = yt(Lr.decodeTimestamp, rr.timescale, !1),
              pr = Math.round(tr - rr.lastTimescaleUnits);
            if ((0, br.P)(pr >= 0), rr.lastTimescaleUnits += pr, rr.lastSample.timescaleUnitsToNextSample = pr, !this.isFragmented) {
              let Lr = (0, br.lc)(rr.timeToSampleTable);
              if ((0, br.P)(Lr), 1 === Lr.sampleCount) {
                Lr.sampleDelta = pr;
                const tr = rr.timeToSampleTable[rr.timeToSampleTable.length - 2];
                tr && tr.sampleDelta === pr && (tr.sampleCount++, rr.timeToSampleTable.pop(), Lr = tr)
              } else Lr.sampleDelta !== pr && (Lr.sampleCount--, rr.timeToSampleTable.push(Lr = {
                sampleCount: 1,
                sampleDelta: pr
              }));
              Lr.sampleDelta === Kr ? Lr.sampleCount++ : rr.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Kr
              });
              const tr = (0, br.lc)(rr.compositionTimeOffsetTable);
              (0, br.P)(tr), tr.sampleCompositionTimeOffset === sr ? tr.sampleCount++ : rr.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: sr
              })
            }
          } else rr.lastTimescaleUnits = yt(Lr.decodeTimestamp, rr.timescale, !1), this.isFragmented || (rr.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Kr
          }), rr.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: sr
          }));
          rr.lastSample = Lr
        }
        if (rr.timestampProcessingQueue.length = 0, (0, br.P)(rr.lastSample), (0, br.P)(null !== rr.lastTimescaleUnits), void 0 !== Lr && 0 === rr.lastSample.timescaleUnitsToNextSample) {
          (0, br.P)("key" === Lr.type);
          const tr = yt(Lr.timestamp, rr.timescale, !1),
            pr = Math.round(tr - rr.lastTimescaleUnits);
          rr.lastSample.timescaleUnitsToNextSample = pr
        }
      }
      async registerSample(rr, Lr) {
        "key" === Lr.type && this.processTimestamps(rr, Lr), rr.timestampProcessingQueue.push(Lr), this.isFragmented ? (rr.sampleQueue.push(Lr), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(rr, Lr) : await this.addSampleToTrack(rr, Lr)
      }
      async addSampleToTrack(rr, Lr) {
        if (!this.isFragmented && (rr.samples.push(Lr), "reserve" === this.fastStart)) {
          const Lr = rr.track.metadata.maximumPacketCount;
          if ((0, br.P)(void 0 !== Lr), rr.samples.length > Lr) throw new Error(`Track #${rr.track.id} has already reached the maximum packet count (${Lr}). Either add less packets or increase the maximum packet count.`)
        }
        let tr = !1;
        if (rr.currentChunk) {
          rr.currentChunk.startTimestamp = Math.min(rr.currentChunk.startTimestamp, Lr.timestamp);
          const pr = Lr.timestamp - rr.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const sr = this.trackDatas.every((tr => {
              if (rr === tr) return "key" === Lr.type;
              const pr = tr.sampleQueue[0];
              return pr ? "key" === pr.type : tr.closed
            }));
            pr >= this.minimumFragmentDuration && sr && Lr.timestamp > this.maxWrittenTimestamp && (tr = !0, await this.finalizeFragment())
          } else tr = pr >= .5
        } else tr = !0;
        tr && (rr.currentChunk && await this.finalizeCurrentChunk(rr), rr.currentChunk = {
          startTimestamp: Lr.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, br.P)(rr.currentChunk), rr.currentChunk.samples.push(Lr), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Lr.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Lr.timestamp + Lr.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Lr.timestamp))
      }
      async finalizeCurrentChunk(rr) {
        if ((0, br.P)(!this.isFragmented), (0, br.P)(this.writer), !rr.currentChunk) return;
        rr.finalizedChunks.push(rr.currentChunk), this.finalizedChunks.push(rr.currentChunk);
        let Lr = rr.currentChunk.samples.length;
        if ("audio" === rr.type && rr.info.requiresPcmTransformation && (Lr = rr.currentChunk.samples.reduce(((Lr, tr) => Lr + yt(tr.duration, rr.timescale)), 0)), 0 !== rr.compactlyCodedChunkTable.length && (0, br.lc)(rr.compactlyCodedChunkTable).samplesPerChunk === Lr || rr.compactlyCodedChunkTable.push({
            firstChunk: rr.finalizedChunks.length,
            samplesPerChunk: Lr
          }), "in-memory" !== this.fastStart) {
          rr.currentChunk.offset = this.writer.getPos();
          for (const Lr of rr.currentChunk.samples)(0, br.P)(Lr.data), this.writer.write(Lr.data), Lr.data = null;
          await this.writer.flush()
        } else rr.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, br.P)(this.isFragmented), rr || this.allTracksAreKnown()) rr: for (;;) {
          let Lr = null,
            tr = 1 / 0;
          for (const sr of this.trackDatas) {
            if (!rr && 0 === sr.sampleQueue.length && !sr.closed) break rr;
            sr.sampleQueue.length > 0 && sr.sampleQueue[0].timestamp < tr && (Lr = sr, tr = sr.sampleQueue[0].timestamp)
          }
          if (!Lr) break;
          const pr = Lr.sampleQueue.shift();
          await this.addSampleToTrack(Lr, pr)
        }
      }
      async finalizeFragment() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, br.P)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const rr = this.initBoxWriter ?? this.boxWriter;
          (0, br.P)(rr), this.formatOptions.onMoov && rr.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Lr = dr(this);
          if (rr.writeBox(Lr), this.formatOptions.onMoov) {
            const {
              data: Lr,
              start: tr
            } = rr.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Lr, tr)
          }
          if (this.isCmaf) {
            (0, br.P)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new wr(this.writer);
            const rr = this.boxWriter.measureBox(or()),
              Lr = this.boxWriter.measureBox(Or(this, 0));
            this.segmentHeaderSize = rr + Lr, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, br.P)(this.writer), (0, br.P)(this.boxWriter);
        const Lr = this.trackDatas.filter((rr => rr.currentChunk));
        if (0 === Lr.length) return void(rr && await this.writer.flush());
        const tr = this.nextFragmentNumber++,
          pr = nL(tr, Lr),
          sr = this.writer.getPos(),
          Kr = sr + this.boxWriter.measureBox(pr);
        let Cr = Kr + 8,
          kr = 1 / 0;
        for (let qr = 0; qr < Lr.length; qr++) {
          const rr = Lr[qr];
          (0, br.P)(rr.currentChunk), (0, br.P)(null !== rr.startTimestampOffset), rr.currentChunk.offset = Cr, rr.currentChunk.moofOffset = sr, rr.currentChunk.trafIndex = qr, rr.currentChunk.startTimestamp -= rr.startTimestampOffset;
          for (const Lr of rr.currentChunk.samples) Cr += Lr.size, Lr.timestamp -= rr.startTimestampOffset, Lr.decodeTimestamp -= rr.startTimestampOffset;
          kr = Math.min(kr, rr.currentChunk.startTimestamp)
        }
        const Sr = Cr - Kr,
          Rr = Sr >= 2 ** 32;
        if (Rr)
          for (const br of Lr) br.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Nr = nL(tr, Lr);
        if (this.boxWriter.writeBox(Nr), this.formatOptions.onMoof) {
          const {
            data: rr,
            start: Lr
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(rr, Lr, kr)
        }(0, br.P)(this.writer.getPos() === Kr), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const yr = Ar(Rr);
        yr.size = Sr, this.boxWriter.writeBox(yr), this.writer.seek(Kr + (Rr ? 16 : 8));
        for (const br of Lr)
          for (const rr of br.currentChunk.samples) this.writer.write(rr.data), rr.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: rr,
            start: Lr
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(rr, Lr)
        }
        for (const br of Lr) br.finalizedChunks.push(br.currentChunk), this.finalizedChunks.push(br.currentChunk), br.currentChunk = null;
        rr && await this.writer.flush()
      }
      async registerSampleFastStartReserve(rr, Lr) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(rr, Lr)) : rr.sampleQueue.push(Lr)
      }
      async createFastStartReserveMdat() {
        (0, br.P)(this.writer), (0, br.P)(this.boxWriter), this.ensureOneEnabledTrack();
        const rr = dr(this),
          Lr = this.boxWriter.measureBox(rr) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, br.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Lr), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ar(!0), this.boxWriter.writeBox(this.mdat);
        for (const tr of this.trackDatas) {
          for (const rr of tr.sampleQueue) await this.addSampleToTrack(tr, rr);
          tr.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, br.P)("reserve" === this.fastStart);
        let rr = 0;
        for (const Lr of this.trackDatas) {
          const tr = Lr.track.metadata.maximumPacketCount;
          (0, br.P)(void 0 !== tr), rr += 8 * Math.ceil(2 / 3 * tr), rr += 4 * tr, rr += 8 * Math.ceil(2 / 3 * tr), rr += 12 * Math.ceil(2 / 3 * tr), rr += 4 * tr, rr += 8 * tr
        }
        return rr
      }
      async onTrackClose(rr) {
        const Lr = await this.mutex.acquire(),
          tr = this.trackDatas.find((Lr => Lr.track === rr));
        tr && (tr.closed = !0, "subtitle" === tr.type && "webvtt" === rr.source._codec && await this.processWebVTTCues(tr, 1 / 0), this.processTimestamps(tr)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Lr()
      }
      ensureOneEnabledTrack() {
        for (const rr of ["video", "audio", "subtitle"]) {
          const Lr = this.trackDatas.filter((Lr => Lr.type === rr));
          if (0 === Lr.length) continue;
          if (!Lr.some((rr => !1 !== rr.track.metadata.disposition?.default))) {
            const rr = Lr[0];
            rr.track.metadata.disposition = {
              ...rr.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, br.P)(this.isFragmented);
        const rr = await this.mutex.acquire();
        try {
          for (const rr of this.trackDatas) "subtitle" === rr.type && "webvtt" === rr.track.source._codec && await this.processWebVTTCues(rr, 1 / 0), this.processTimestamps(rr);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          rr()
        }
      }
      async finalize() {
        const rr = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const tr of this.trackDatas) tr.closed = !0, "subtitle" === tr.type && "webvtt" === tr.track.source._codec && await this.processWebVTTCues(tr, 1 / 0), this.processTimestamps(tr);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const tr of this.trackDatas) {
            await this.finalizeCurrentChunk(tr);
            const rr = qt(tr);
            if (rr > 0) {
              let Lr = 0;
              for (const rr of tr.samples) Lr += rr.size;
              tr.avgBitrate = Math.round(8 * Lr / rr)
            } else tr.avgBitrate = 0;
            let Lr = 0,
              pr = 0,
              sr = 0;
            for (let Kr = 0; Kr < tr.samples.length; Kr++) {
              const rr = tr.samples[Kr];
              for (pr += rr.size; rr.decodeTimestamp - tr.samples[Lr].decodeTimestamp >= 1;) pr -= tr.samples[Lr].size, Lr++;
              sr = Math.max(sr, pr)
            }
            if (tr.maxBitrate = 8 * sr, null !== tr.startTimestampOffset)
              for (let Kr = 0; Kr < tr.samples.length; Kr++) {
                const rr = tr.samples[Kr];
                rr.timestamp -= tr.startTimestampOffset, rr.decodeTimestamp -= tr.startTimestampOffset
              }
          }
        if ((0, br.P)(this.writer), (0, br.P)(this.boxWriter), "in-memory" === this.fastStart) {
          let rr;
          this.mdat = Ar(!1);
          for (let tr = 0; tr < 2; tr++) {
            const Lr = dr(this),
              tr = this.boxWriter.measureBox(Lr);
            rr = this.boxWriter.measureBox(this.mdat);
            let pr = this.writer.getPos() + tr + rr;
            for (const sr of this.finalizedChunks) {
              sr.offset = pr;
              for (const {
                  data: Lr
                }
                of sr.samples)(0, br.P)(Lr), pr += Lr.byteLength, rr += Lr.byteLength
            }
            if (pr < 2 ** 32) break;
            rr >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Lr = dr(this);
          if (this.boxWriter.writeBox(Lr), this.formatOptions.onMoov) {
            const {
              data: rr,
              start: Lr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(rr, Lr)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = rr, this.boxWriter.writeBox(this.mdat);
          for (const tr of this.finalizedChunks)
            for (const rr of tr.samples)(0, br.P)(rr.data), this.writer.write(rr.data), rr.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: rr,
              start: Lr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(rr, Lr)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const rr = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(or()), this.boxWriter.writeBox(Or(this, rr))
          } else {
            const rr = this.writer.getPos(),
              tr = (Lr = this.trackDatas, Wr("mfra", void 0, [...Lr.map(OL), AL()]));
            this.boxWriter.writeBox(tr);
            const pr = this.writer.getPos() - rr;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(pr)
          }
        else {
          (0, br.P)(this.mdat);
          const rr = this.boxWriter.offsets.get(this.mdat);
          (0, br.P)(void 0 !== rr);
          const Lr = this.writer.getPos() - rr;
          if (this.mdat.size = Lr, this.mdat.largeSize = Lr >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: rr,
              start: Lr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(rr, Lr)
          }
          const tr = dr(this);
          if ("reserve" === this.fastStart) {
            (0, br.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(tr);
            const rr = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: rr
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(tr);
          if (this.formatOptions.onMoov) {
            const {
              data: rr,
              start: Lr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(rr, Lr)
          }
        }
        var Lr;
        rr()
      }
    }
    class et {
      constructor(rr) {
        this.value = rr
      }
    }
    class Zt {
      constructor(rr) {
        this.value = rr
      }
    }
    class vt {
      constructor(rr) {
        this.value = rr
      }
    }
    class wt {
      constructor(rr) {
        this.value = rr
      }
    }
    var xt;
    ! function(rr) {
      rr[rr.EBML = 440786851] = "EBML", rr[rr.EBMLVersion = 17030] = "EBMLVersion", rr[rr.EBMLReadVersion = 17143] = "EBMLReadVersion", rr[rr.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", rr[rr.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", rr[rr.DocType = 17026] = "DocType", rr[rr.DocTypeVersion = 17031] = "DocTypeVersion", rr[rr.DocTypeReadVersion = 17029] = "DocTypeReadVersion", rr[rr.Void = 236] = "Void", rr[rr.Segment = 408125543] = "Segment", rr[rr.SeekHead = 290298740] = "SeekHead", rr[rr.Seek = 19899] = "Seek", rr[rr.SeekID = 21419] = "SeekID", rr[rr.SeekPosition = 21420] = "SeekPosition", rr[rr.Duration = 17545] = "Duration", rr[rr.Info = 357149030] = "Info", rr[rr.TimestampScale = 2807729] = "TimestampScale", rr[rr.MuxingApp = 19840] = "MuxingApp", rr[rr.WritingApp = 22337] = "WritingApp", rr[rr.Tracks = 374648427] = "Tracks", rr[rr.TrackEntry = 174] = "TrackEntry", rr[rr.TrackNumber = 215] = "TrackNumber", rr[rr.TrackUID = 29637] = "TrackUID", rr[rr.TrackType = 131] = "TrackType", rr[rr.FlagEnabled = 185] = "FlagEnabled", rr[rr.FlagDefault = 136] = "FlagDefault", rr[rr.FlagForced = 21930] = "FlagForced", rr[rr.FlagOriginal = 21934] = "FlagOriginal", rr[rr.FlagHearingImpaired = 21931] = "FlagHearingImpaired", rr[rr.FlagVisualImpaired = 21932] = "FlagVisualImpaired", rr[rr.FlagCommentary = 21935] = "FlagCommentary", rr[rr.FlagLacing = 156] = "FlagLacing", rr[rr.Name = 21358] = "Name", rr[rr.Language = 2274716] = "Language", rr[rr.LanguageBCP47 = 2274717] = "LanguageBCP47", rr[rr.CodecID = 134] = "CodecID", rr[rr.CodecPrivate = 25506] = "CodecPrivate", rr[rr.CodecDelay = 22186] = "CodecDelay", rr[rr.SeekPreRoll = 22203] = "SeekPreRoll", rr[rr.DefaultDuration = 2352003] = "DefaultDuration", rr[rr.Video = 224] = "Video", rr[rr.PixelWidth = 176] = "PixelWidth", rr[rr.PixelHeight = 186] = "PixelHeight", rr[rr.DisplayWidth = 21680] = "DisplayWidth", rr[rr.DisplayHeight = 21690] = "DisplayHeight", rr[rr.DisplayUnit = 21682] = "DisplayUnit", rr[rr.AlphaMode = 21440] = "AlphaMode", rr[rr.Audio = 225] = "Audio", rr[rr.SamplingFrequency = 181] = "SamplingFrequency", rr[rr.Channels = 159] = "Channels", rr[rr.BitDepth = 25188] = "BitDepth", rr[rr.SimpleBlock = 163] = "SimpleBlock", rr[rr.BlockGroup = 160] = "BlockGroup", rr[rr.Block = 161] = "Block", rr[rr.BlockAdditions = 30113] = "BlockAdditions", rr[rr.BlockMore = 166] = "BlockMore", rr[rr.BlockAdditional = 165] = "BlockAdditional", rr[rr.BlockAddID = 238] = "BlockAddID", rr[rr.BlockDuration = 155] = "BlockDuration", rr[rr.ReferenceBlock = 251] = "ReferenceBlock", rr[rr.Cluster = 524531317] = "Cluster", rr[rr.Timestamp = 231] = "Timestamp", rr[rr.Cues = 475249515] = "Cues", rr[rr.CuePoint = 187] = "CuePoint", rr[rr.CueTime = 179] = "CueTime", rr[rr.CueTrackPositions = 183] = "CueTrackPositions", rr[rr.CueTrack = 247] = "CueTrack", rr[rr.CueClusterPosition = 241] = "CueClusterPosition", rr[rr.Colour = 21936] = "Colour", rr[rr.MatrixCoefficients = 21937] = "MatrixCoefficients", rr[rr.TransferCharacteristics = 21946] = "TransferCharacteristics", rr[rr.Primaries = 21947] = "Primaries", rr[rr.Range = 21945] = "Range", rr[rr.Projection = 30320] = "Projection", rr[rr.ProjectionType = 30321] = "ProjectionType", rr[rr.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", rr[rr.ProjectionPosePitch = 30324] = "ProjectionPosePitch", rr[rr.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", rr[rr.Attachments = 423732329] = "Attachments", rr[rr.AttachedFile = 24999] = "AttachedFile", rr[rr.FileDescription = 18046] = "FileDescription", rr[rr.FileName = 18030] = "FileName", rr[rr.FileMediaType = 18016] = "FileMediaType", rr[rr.FileData = 18012] = "FileData", rr[rr.FileUID = 18094] = "FileUID", rr[rr.Chapters = 272869232] = "Chapters", rr[rr.Tags = 307544935] = "Tags", rr[rr.Tag = 29555] = "Tag", rr[rr.Targets = 25536] = "Targets", rr[rr.TargetTypeValue = 26826] = "TargetTypeValue", rr[rr.TargetType = 25546] = "TargetType", rr[rr.TagTrackUID = 25541] = "TagTrackUID", rr[rr.TagEditionUID = 25545] = "TagEditionUID", rr[rr.TagChapterUID = 25540] = "TagChapterUID", rr[rr.TagAttachmentUID = 25542] = "TagAttachmentUID", rr[rr.SimpleTag = 26568] = "SimpleTag", rr[rr.TagName = 17827] = "TagName", rr[rr.TagLanguage = 17530] = "TagLanguage", rr[rr.TagString = 17543] = "TagString", rr[rr.TagBinary = 17541] = "TagBinary", rr[rr.ContentEncodings = 28032] = "ContentEncodings", rr[rr.ContentEncoding = 25152] = "ContentEncoding", rr[rr.ContentEncodingOrder = 20529] = "ContentEncodingOrder", rr[rr.ContentEncodingScope = 20530] = "ContentEncodingScope", rr[rr.ContentCompression = 20532] = "ContentCompression", rr[rr.ContentCompAlgo = 16980] = "ContentCompAlgo", rr[rr.ContentCompSettings = 16981] = "ContentCompSettings", rr[rr.ContentEncryption = 20533] = "ContentEncryption"
    }(xt || (xt = {}));
    xt.EBML, xt.Segment, xt.SeekHead, xt.Info, xt.Cluster, xt.Tracks, xt.Cues, xt.Attachments, xt.Chapters, xt.Tags;
    const jt = rr => rr < 256 ? 1 : rr < 65536 ? 2 : rr < 1 << 24 ? 3 : rr < 2 ** 32 ? 4 : rr < 2 ** 40 ? 5 : 6,
      gt = rr => rr < 256n ? 1 : rr < 65536n ? 2 : rr < 1n << 24n ? 3 : rr < 1n << 32n ? 4 : rr < 1n << 40n ? 5 : rr < 1n << 48n ? 6 : rr < 1n << 56n ? 7 : 8,
      ct = rr => rr >= -64 && rr < 64 ? 1 : rr >= -8192 && rr < 8192 ? 2 : rr >= -1048576 && rr < 1 << 20 ? 3 : rr >= -(1 << 27) && rr < 1 << 27 ? 4 : rr >= -(2 ** 34) && rr < 2 ** 34 ? 5 : 6;
    class lt {
      constructor(rr) {
        this.writer = rr, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(rr) {
        this.helperView.setUint8(0, rr), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(rr) {
        this.helperView.setFloat32(0, rr, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(rr) {
        this.helperView.setFloat64(0, rr, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jt(rr),
          tr = 0;
        switch (Lr) {
          case 6:
            this.helperView.setUint8(tr++, rr / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(tr++, rr / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(tr++, rr >> 24);
          case 3:
            this.helperView.setUint8(tr++, rr >> 16);
          case 2:
            this.helperView.setUint8(tr++, rr >> 8);
          case 1:
            this.helperView.setUint8(tr++, rr);
            break;
          default:
            throw new Error("Bad unsigned int size " + Lr)
        }
        this.writer.write(this.helper.subarray(0, tr))
      }
      writeUnsignedBigInt(rr) {
        let Lr = 0;
        for (let tr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt(rr)) - 1; tr >= 0; tr--) this.helperView.setUint8(Lr++, Number(rr >> BigInt(8 * tr) & 0xffn));
        this.writer.write(this.helper.subarray(0, Lr))
      }
      writeSignedInt(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ct(rr);
        rr < 0 && (rr += 2 ** (8 * Lr)), this.writeUnsignedInt(rr, Lr)
      }
      writeVarInt(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (rr => {
            if (rr < 127) return 1;
            if (rr < 16383) return 2;
            if (rr < 2097151) return 3;
            if (rr < 268435455) return 4;
            if (rr < 2 ** 35 - 1) return 5;
            if (rr < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + rr)
          })(rr),
          tr = 0;
        switch (Lr) {
          case 1:
            this.helperView.setUint8(tr++, 128 | rr);
            break;
          case 2:
            this.helperView.setUint8(tr++, 64 | rr >> 8), this.helperView.setUint8(tr++, rr);
            break;
          case 3:
            this.helperView.setUint8(tr++, 32 | rr >> 16), this.helperView.setUint8(tr++, rr >> 8), this.helperView.setUint8(tr++, rr);
            break;
          case 4:
            this.helperView.setUint8(tr++, 16 | rr >> 24), this.helperView.setUint8(tr++, rr >> 16), this.helperView.setUint8(tr++, rr >> 8), this.helperView.setUint8(tr++, rr);
            break;
          case 5:
            this.helperView.setUint8(tr++, 8 | rr / 2 ** 32 & 7), this.helperView.setUint8(tr++, rr >> 24), this.helperView.setUint8(tr++, rr >> 16), this.helperView.setUint8(tr++, rr >> 8), this.helperView.setUint8(tr++, rr);
            break;
          case 6:
            this.helperView.setUint8(tr++, 4 | rr / 2 ** 40 & 3), this.helperView.setUint8(tr++, rr / 2 ** 32 | 0), this.helperView.setUint8(tr++, rr >> 24), this.helperView.setUint8(tr++, rr >> 16), this.helperView.setUint8(tr++, rr >> 8), this.helperView.setUint8(tr++, rr);
            break;
          default:
            throw new Error("Bad EBML varint size " + Lr)
        }
        this.writer.write(this.helper.subarray(0, tr))
      }
      writeAsciiString(rr) {
        this.writer.write(new Uint8Array(rr.split("").map((rr => rr.charCodeAt(0)))))
      }
      writeEBML(rr) {
        if (null !== rr)
          if (rr instanceof Uint8Array) this.writer.write(rr);
          else if (Array.isArray(rr))
          for (const Lr of rr) this.writeEBML(Lr);
        else if (this.offsets.set(rr, this.writer.getPos()), this.writeUnsignedInt(rr.id), Array.isArray(rr.data)) {
          const Lr = this.writer.getPos(),
            tr = -1 === rr.size ? 1 : rr.size ?? 4; - 1 === rr.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + tr);
          const pr = this.writer.getPos();
          if (this.dataOffsets.set(rr, pr), this.writeEBML(rr.data), -1 !== rr.size) {
            const rr = this.writer.getPos() - pr,
              sr = this.writer.getPos();
            this.writer.seek(Lr), this.writeVarInt(rr, tr), this.writer.seek(sr)
          }
        } else if ("number" === typeof rr.data) {
          const Lr = rr.size ?? jt(rr.data);
          this.writeVarInt(Lr), this.writeUnsignedInt(rr.data, Lr)
        } else if ("bigint" === typeof rr.data) {
          const Lr = rr.size ?? gt(rr.data);
          this.writeVarInt(Lr), this.writeUnsignedBigInt(rr.data, Lr)
        } else if ("string" === typeof rr.data) this.writeVarInt(rr.data.length), this.writeAsciiString(rr.data);
        else if (rr.data instanceof Uint8Array) this.writeVarInt(rr.data.byteLength, rr.size), this.writer.write(rr.data);
        else if (rr.data instanceof et) this.writeVarInt(4), this.writeFloat32(rr.data.value);
        else if (rr.data instanceof Zt) this.writeVarInt(8), this.writeFloat64(rr.data.value);
        else if (rr.data instanceof vt) {
          const Lr = rr.size ?? ct(rr.data.value);
          this.writeVarInt(Lr), this.writeSignedInt(rr.data.value, Lr)
        } else if (rr.data instanceof wt) {
          const Lr = br.hd.encode(rr.data.value);
          this.writeVarInt(Lr.length), this.writer.write(Lr)
        } else(0, br.M)(rr.data)
      }
    }
    const ft = {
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
    const ut = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Ht extends Br {
      constructor(rr, Lr) {
        super(rr), this.trackDatas = [], this.allTracksKnown = (0, br.Dc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Lr
      }
      async start() {
        const rr = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new lt(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Lr of this.output.tracks) Lr.isVideoTrack() && Lr.metadata.decoderConfig ? this.getVideoTrackData(Lr, Lr.metadata.primingPacket ?? null, {
          decoderConfig: Lr.metadata.decoderConfig
        }) : Lr.isAudioTrack() && Lr.metadata.decoderConfig && this.getAudioTrackData(Lr, Lr.metadata.primingPacket ?? null, {
          decoderConfig: Lr.metadata.decoderConfig
        });
        rr()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const rr = {
          id: xt.EBML,
          data: [{
            id: xt.EBMLVersion,
            data: 1
          }, {
            id: xt.EBMLReadVersion,
            data: 1
          }, {
            id: xt.EBMLMaxIDLength,
            data: 4
          }, {
            id: xt.EBMLMaxSizeLength,
            data: 8
          }, {
            id: xt.DocType,
            data: this.format instanceof Ot ? "webm" : "matroska"
          }, {
            id: xt.DocTypeVersion,
            data: 4
          }, {
            id: xt.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(rr), this.format._options.onEbmlHeader) {
          const {
            data: rr,
            start: Lr
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(rr, Lr)
        }
      }
      maybeCreateSeekHead(rr) {
        if (this.format._options.appendOnly) return;
        const Lr = new Uint8Array([28, 83, 187, 107]),
          tr = new Uint8Array([21, 73, 169, 102]),
          pr = new Uint8Array([22, 84, 174, 107]),
          sr = new Uint8Array([25, 65, 164, 105]),
          Kr = new Uint8Array([18, 84, 195, 103]),
          Cr = {
            id: xt.SeekHead,
            data: [{
              id: xt.Seek,
              data: [{
                id: xt.SeekID,
                data: tr
              }, {
                id: xt.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: xt.Seek,
              data: [{
                id: xt.SeekID,
                data: pr
              }, {
                id: xt.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: xt.Seek,
              data: [{
                id: xt.SeekID,
                data: sr
              }, {
                id: xt.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: xt.Seek,
              data: [{
                id: xt.SeekID,
                data: Kr
              }, {
                id: xt.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: xt.Seek,
              data: [{
                id: xt.SeekID,
                data: Lr
              }, {
                id: xt.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Cr
      }
      createSegmentInfo() {
        const rr = {
          id: xt.Duration,
          data: new Zt(0)
        };
        this.segmentDuration = rr;
        const Lr = {
          id: xt.Info,
          data: [{
            id: xt.TimestampScale,
            data: 1e6
          }, {
            id: xt.MuxingApp,
            data: vr.e
          }, {
            id: xt.WritingApp,
            data: vr.e
          }, this.format._options.appendOnly ? null : rr]
        };
        this.segmentInfo = Lr
      }
      createTracks() {
        const rr = {
          id: xt.Tracks,
          data: []
        };
        this.tracksElement = rr;
        for (const Lr of this.trackDatas) {
          let tr = ft[Lr.track.source._codec];
          (0, br.P)(tr), "audio" === Lr.type && "dts" === Lr.track.source._codec && ("dtse" === Lr.info.decoderConfig.codec ? tr = "A_DTS/EXPRESS" : "dtsl" === Lr.info.decoderConfig.codec && (tr = "A_DTS/LOSSLESS"));
          let pr = 0;
          if ("audio" === Lr.type && "opus" === Lr.track.source._codec) {
            pr = 8e7;
            const rr = Lr.info.decoderConfig.description;
            if (rr) {
              const Lr = (0, br.rd)(rr),
                tr = (0, ar.eb)(Lr);
              pr = Math.round(tr.preSkip / sr.n * 1e9)
            }
          }
          rr.data.push({
            id: xt.TrackEntry,
            data: [{
              id: xt.TrackNumber,
              data: Lr.track.id
            }, {
              id: xt.TrackUID,
              data: Lr.track.id
            }, {
              id: xt.TrackType,
              data: ut[Lr.type]
            }, !1 === Lr.track.metadata.disposition?.default ? {
              id: xt.FlagDefault,
              data: 0
            } : null, Lr.track.metadata.disposition?.forced ? {
              id: xt.FlagForced,
              data: 1
            } : null, Lr.track.metadata.disposition?.hearingImpaired ? {
              id: xt.FlagHearingImpaired,
              data: 1
            } : null, Lr.track.metadata.disposition?.visuallyImpaired ? {
              id: xt.FlagVisualImpaired,
              data: 1
            } : null, Lr.track.metadata.disposition?.original ? {
              id: xt.FlagOriginal,
              data: 1
            } : null, Lr.track.metadata.disposition?.commentary ? {
              id: xt.FlagCommentary,
              data: 1
            } : null, {
              id: xt.FlagLacing,
              data: 0
            }, {
              id: xt.Language,
              data: Lr.track.metadata.languageCode ?? br.G
            }, {
              id: xt.CodecID,
              data: tr
            }, Lr.codecPrivate ? {
              id: xt.CodecPrivate,
              data: (0, br.rd)(Lr.codecPrivate)
            } : null, pr > 0 ? {
              id: xt.SeekPreRoll,
              data: pr
            } : null, void 0 !== Lr.track.metadata.name ? {
              id: xt.Name,
              data: new wt(Lr.track.metadata.name)
            } : null, "video" === Lr.type ? this.videoSpecificTrackInfo(Lr) : null, "audio" === Lr.type ? this.audioSpecificTrackInfo(Lr) : null, "subtitle" === Lr.type ? this.subtitleSpecificTrackInfo(Lr) : null]
          })
        }
      }
      videoSpecificTrackInfo(rr) {
        const {
          frameRate: Lr,
          transformationMatrix: tr
        } = rr.track.metadata, pr = [Lr ? {
          id: xt.DefaultDuration,
          data: 1e9 / Lr
        } : null];
        let sr, Kr, Cr;
        if (tr) {
          sr = (0, br.lb)(tr);
          const rr = (0, br.sc)((0, br.Mc)(-sr), tr);
          Kr = Math.sign(rr[0]), Cr = Math.sign(rr[4]), -1 === Cr && (Cr = 1, Kr = -Kr, sr = (0, br.uc)(sr + 180))
        } else sr = rr.track.metadata.rotation ?? 0, Kr = rr.track.metadata.flip ? -1 : 1, Cr = 1;
        const kr = sr ? (0, br.uc)(-1 === Kr ? sr : -sr) : 0,
          Sr = Math.round(Math.acos(Kr) * br.t),
          Rr = Math.round(Math.acos(Cr) * br.t),
          Nr = !!rr.info.aspectRatio && rr.info.aspectRatio.num * rr.info.height !== rr.info.aspectRatio.den * rr.info.width,
          yr = rr.info.decoderConfig.colorSpace,
          qr = {
            id: xt.Video,
            data: [{
              id: xt.PixelWidth,
              data: rr.info.width
            }, {
              id: xt.PixelHeight,
              data: rr.info.height
            }, Nr ? {
              id: xt.DisplayWidth,
              data: rr.info.aspectRatio.num
            } : null, Nr ? {
              id: xt.DisplayHeight,
              data: rr.info.aspectRatio.den
            } : null, Nr ? {
              id: xt.DisplayUnit,
              data: 3
            } : null, rr.info.alphaMode ? {
              id: xt.AlphaMode,
              data: 1
            } : null, (0, br.gb)(yr) ? null : {
              id: xt.Colour,
              data: [{
                id: xt.MatrixCoefficients,
                data: null != yr?.matrix ? br.r[yr.matrix] : 2
              }, {
                id: xt.TransferCharacteristics,
                data: null != yr?.transfer ? br.z[yr.transfer] : 2
              }, {
                id: xt.Primaries,
                data: null != yr?.primaries ? br.h[yr.primaries] : 2
              }, {
                id: xt.Range,
                data: null != yr?.fullRange ? yr.fullRange ? 2 : 1 : 0
              }]
            }, kr || Sr || Rr ? {
              id: xt.Projection,
              data: [{
                id: xt.ProjectionType,
                data: 0
              }, Sr ? {
                id: xt.ProjectionPoseYaw,
                data: new et(Sr)
              } : null, Rr ? {
                id: xt.ProjectionPosePitch,
                data: new et(Rr)
              } : null, kr ? {
                id: xt.ProjectionPoseRoll,
                data: new et((kr + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return pr.push(qr), pr
      }
      audioSpecificTrackInfo(rr) {
        const Lr = sr.p.includes(rr.track.source._codec) ? (0, sr.N)(rr.track.source._codec) : null;
        return [{
          id: xt.Audio,
          data: [{
            id: xt.SamplingFrequency,
            data: new et(rr.info.sampleRate)
          }, {
            id: xt.Channels,
            data: rr.info.numberOfChannels
          }, Lr ? {
            id: xt.BitDepth,
            data: 8 * Lr.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(rr) {
        return []
      }
      maybeCreateTags() {
        const rr = [],
          Lr = (Lr, tr) => {
            rr.push({
              id: xt.SimpleTag,
              data: [{
                id: xt.TagName,
                data: new wt(Lr)
              }, "string" === typeof tr ? {
                id: xt.TagString,
                data: new wt(tr)
              } : {
                id: xt.TagBinary,
                data: tr
              }]
            })
          },
          tr = this.output._metadataTags,
          pr = new Set;
        for (const {
            key: sr,
            value: Kr
          }
          of(0, br.hc)(tr)) switch (sr) {
          case "title":
            Lr("TITLE", Kr), pr.add("TITLE");
            break;
          case "description":
            Lr("DESCRIPTION", Kr), pr.add("DESCRIPTION");
            break;
          case "artist":
            Lr("ARTIST", Kr), pr.add("ARTIST");
            break;
          case "album":
            Lr("ALBUM", Kr), pr.add("ALBUM");
            break;
          case "albumArtist":
            Lr("ALBUM_ARTIST", Kr), pr.add("ALBUM_ARTIST");
            break;
          case "genre":
            Lr("GENRE", Kr), pr.add("GENRE");
            break;
          case "beatsPerMinute":
            Lr("BPM", Kr.toString()), pr.add("BPM");
            break;
          case "comment":
            Lr("COMMENT", Kr), pr.add("COMMENT");
            break;
          case "lyrics":
            Lr("LYRICS", Kr), pr.add("LYRICS");
            break;
          case "date":
            Lr("DATE", Kr.toISOString().slice(0, 10)), pr.add("DATE");
            break;
          case "trackNumber":
            Lr("PART_NUMBER", void 0 !== tr.tracksTotal ? `${Kr}/${tr.tracksTotal}` : Kr.toString()), pr.add("PART_NUMBER");
            break;
          case "discNumber":
            Lr("DISC", void 0 !== tr.discsTotal ? `${Kr}/${tr.discsTotal}` : Kr.toString()), pr.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, br.M)(sr)
        }
        if (tr.raw)
          for (const sr in tr.raw) {
            const rr = tr.raw[sr];
            null == rr || pr.has(sr) || ("string" === typeof rr || rr instanceof Uint8Array) && Lr(sr, rr)
          }
        0 !== rr.length && (this.tagsElement = {
          id: xt.Tags,
          data: [{
            id: xt.Tag,
            data: [{
              id: xt.Targets,
              data: [{
                id: xt.TargetTypeValue,
                data: 50
              }, {
                id: xt.TargetType,
                data: "MOVIE"
              }]
            }, ...rr]
          }]
        })
      }
      maybeCreateAttachments() {
        const rr = this.output._metadataTags,
          Lr = [],
          tr = new Set,
          pr = rr.images ?? [];
        for (const sr of pr) {
          let rr, pr = sr.name;
          if (void 0 === pr) {
            pr = ("coverFront" === sr.kind ? "cover" : "coverBack" === sr.kind ? "back" : "image") + ((0, br.zb)(sr.mimeType) ?? "")
          }
          for (;;) {
            rr = 0n;
            for (let Lr = 0; Lr < 8; Lr++) rr <<= 8n, rr |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== rr && !tr.has(rr)) break
          }
          tr.add(rr), Lr.push({
            id: xt.AttachedFile,
            data: [void 0 !== sr.description ? {
              id: xt.FileDescription,
              data: new wt(sr.description)
            } : null, {
              id: xt.FileName,
              data: new wt(pr)
            }, {
              id: xt.FileMediaType,
              data: sr.mimeType
            }, {
              id: xt.FileData,
              data: sr.data
            }, {
              id: xt.FileUID,
              data: rr
            }]
          })
        }
        for (const [sr, Kr] of Object.entries(rr.raw ?? {})) {
          if (!(Kr instanceof qr.e)) continue;
          /^\d+$/.test(sr) && (pr.find((rr => rr.mimeType === Kr.mimeType && (0, br.vd)(rr.data, Kr.data))) || Lr.push({
            id: xt.AttachedFile,
            data: [void 0 !== Kr.description ? {
              id: xt.FileDescription,
              data: new wt(Kr.description)
            } : null, {
              id: xt.FileName,
              data: new wt(Kr.name ?? "")
            }, {
              id: xt.FileMediaType,
              data: Kr.mimeType ?? ""
            }, {
              id: xt.FileData,
              data: Kr.data
            }, {
              id: xt.FileUID,
              data: BigInt(sr)
            }]
          }))
        }
        0 !== Lr.length && (this.attachmentsElement = {
          id: xt.Attachments,
          data: Lr
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const rr = {
          id: xt.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = rr, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(rr), this.format._options.onSegmentHeader) {
          const {
            data: rr,
            start: Lr
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(rr, Lr)
        }
      }
      createCues() {
        this.cues = {
          id: xt.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, br.P)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const rr of this.output.tracks)
          if (!rr.source._closed && !this.trackDatas.some((Lr => Lr.track === rr))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const rr = this.trackDatas.map((rr => {
          if ("video" === rr.type) return rr.info.decoderConfig.codec;
          if ("audio" === rr.type) return rr.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [rr.track.source._codec]
        }));
        return (rr => {
          let Lr = (rr.hasVideo ? "video/" : rr.hasAudio ? "audio/" : "application/") + (rr.isWebM ? "webm" : "x-matroska");
          rr.codecStrings.length > 0 && (Lr += `; codecs="${[...new Set(rr.codecStrings.filter(Boolean))].join(", ")}"`);
          return Lr
        })({
          isWebM: this.format instanceof Ot,
          hasVideo: this.trackDatas.some((rr => "video" === rr.type)),
          hasAudio: this.trackDatas.some((rr => "audio" === rr.type)),
          codecStrings: rr
        })
      }
      getVideoTrackData(rr, Lr, tr) {
        const pr = this.trackDatas.find((Lr => Lr.track === rr));
        if (pr) return pr;
        (0, sr.S)(tr, rr.source._codec), (0, br.P)(tr), (0, br.P)(tr.decoderConfig), (0, br.P)(void 0 !== tr.decoderConfig.codedWidth), (0, br.P)(void 0 !== tr.decoderConfig.codedHeight);
        const Kr = tr.decoderConfig.displayAspectWidth,
          Cr = tr.decoderConfig.displayAspectHeight,
          kr = void 0 === Kr || void 0 === Cr ? null : (0, br.ed)({
            num: Kr,
            den: Cr
          }),
          Sr = {
            track: rr,
            type: "video",
            info: {
              width: tr.decoderConfig.codedWidth,
              height: tr.decoderConfig.codedHeight,
              aspectRatio: kr,
              decoderConfig: tr.decoderConfig,
              alphaMode: rr.metadata.canBeTransparent || (Lr ? !!Lr.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: tr.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === rr.source._codec ? Sr.codecPrivate = new Uint8Array((0, sr.F)(Sr.info.decoderConfig.codec)) : "av1" === rr.source._codec ? Sr.codecPrivate = new Uint8Array((0, sr.C)(Sr.info.decoderConfig.codec)) : "prores" === rr.source._codec && (Sr.codecPrivate = br.hd.encode(tr.decoderConfig.codec)), this.trackDatas.push(Sr), this.trackDatas.sort(((rr, Lr) => rr.track.id - Lr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Sr
      }
      getAudioTrackData(rr, Lr, tr) {
        const Kr = this.trackDatas.find((Lr => Lr.track === rr));
        if (Kr) return Kr;
        (0, sr.O)(tr, rr.source._codec), (0, br.P)(tr), (0, br.P)(tr.decoderConfig);
        const Cr = {
          ...tr.decoderConfig
        };
        let Sr = !1;
        if ("aac" === rr.source._codec && !Cr.description) {
          if (!Lr) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const rr = St(kr.tempFromBytes(Lr.data));
          if (!rr) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const tr = pr.e[rr.samplingFrequencyIndex],
            sr = pr.b[rr.channelConfiguration];
          if (void 0 === tr || void 0 === sr) throw new Error("Invalid ADTS frame header.");
          Cr.description = (0, pr.i)({
            objectType: rr.objectType,
            outputSampleRate: tr,
            outputNumberOfChannels: sr
          }), Sr = !0
        }
        const Rr = {
          track: rr,
          type: "audio",
          info: {
            numberOfChannels: tr.decoderConfig.numberOfChannels,
            sampleRate: tr.decoderConfig.sampleRate,
            decoderConfig: Cr,
            requiresAdtsStripping: Sr
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Cr.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Rr), this.trackDatas.sort(((rr, Lr) => rr.track.id - Lr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Rr
      }
      getSubtitleTrackData(rr, Lr) {
        const tr = this.trackDatas.find((Lr => Lr.track === rr));
        if (tr) return tr;
        (0, sr.Q)(Lr), (0, br.P)(Lr), (0, br.P)(Lr.config);
        const pr = {
          track: rr,
          type: "subtitle",
          info: {
            config: Lr.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: br.hd.encode(Lr.config.description),
          closed: !1
        };
        return this.trackDatas.push(pr), this.trackDatas.sort(((rr, Lr) => rr.track.id - Lr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pr
      }
      async addEncodedVideoPacket(rr, Lr, tr) {
        const pr = await this.mutex.acquire();
        try {
          const pr = this.getVideoTrackData(rr, Lr, tr);
          pr.info.alphaMode ??= !!Lr.sideData.alpha;
          let sr = Lr.data;
          if ("prores" === rr.source._codec) {
            if (sr.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            sr = sr.subarray(8)
          }
          const Kr = "key" === Lr.type;
          this.validateTimestamp(pr.track, Lr.timestamp, Kr);
          let Cr = Lr.timestamp,
            kr = Lr.duration;
          void 0 !== rr.metadata.frameRate && (Cr = (0, br.Qc)(Cr, rr.metadata.frameRate), kr = (0, br.Qc)(kr, rr.metadata.frameRate));
          const Sr = pr.info.alphaMode ? Lr.sideData.alpha ?? null : null,
            Rr = this.createInternalChunk(sr, Cr, kr, Lr.type, Sr);
          "vp9" === rr.source._codec && this.fixVP9ColorSpace(pr, Rr), pr.chunkQueue.push(Rr), await this.interleaveChunks()
        } finally {
          pr()
        }
      }
      async addEncodedAudioPacket(rr, Lr, tr) {
        const pr = await this.mutex.acquire();
        try {
          const pr = this.getAudioTrackData(rr, Lr, tr);
          let sr = Lr.data;
          if (pr.info.requiresAdtsStripping) {
            const rr = St(kr.tempFromBytes(sr));
            if (!rr) throw new Error("Expected ADTS frame, didn't get one.");
            const Lr = null === rr.crcCheck ? 7 : 9;
            sr = sr.subarray(Lr)
          }
          const Kr = "key" === Lr.type;
          this.validateTimestamp(pr.track, Lr.timestamp, Kr);
          const Cr = this.createInternalChunk(sr, Lr.timestamp, Lr.duration, Lr.type);
          pr.chunkQueue.push(Cr), await this.interleaveChunks()
        } finally {
          pr()
        }
      }
      async addSubtitleCue(rr, Lr, tr) {
        const pr = await this.mutex.acquire();
        try {
          const pr = this.getSubtitleTrackData(rr, tr);
          this.validateTimestamp(pr.track, Lr.timestamp, !0);
          let sr = Lr.text;
          const Kr = Math.round(1e3 * Lr.timestamp);
          Zr.k.lastIndex = 0, sr = sr.replace(Zr.k, (rr => {
            const Lr = (0, Zr.n)(rr.slice(1, -1)) - Kr;
            return `<${(0,Zr.g)(Lr)}>`
          }));
          const Cr = br.hd.encode(sr),
            kr = `${Lr.settings??""}\n${Lr.identifier??""}\n${Lr.notes??""}`,
            Sr = this.createInternalChunk(Cr, Lr.timestamp, Lr.duration, "key", kr.trim() ? br.hd.encode(kr) : null);
          pr.chunkQueue.push(Sr), await this.interleaveChunks()
        } finally {
          pr()
        }
      }
      async interleaveChunks() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (rr || this.allTracksAreKnown()) {
          rr: for (;;) {
            let Lr = null,
              tr = 1 / 0;
            for (const sr of this.trackDatas) {
              if (!rr && 0 === sr.chunkQueue.length && !sr.closed) break rr;
              sr.chunkQueue.length > 0 && sr.chunkQueue[0].timestamp < tr && (Lr = sr, tr = sr.chunkQueue[0].timestamp)
            }
            if (!Lr) break;
            const pr = Lr.chunkQueue.shift();
            this.writeBlock(Lr, pr)
          }
          rr || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(rr, Lr) {
        if ("key" !== Lr.type) return;
        if (!rr.info.decoderConfig.colorSpace || !rr.info.decoderConfig.colorSpace.matrix) return;
        const tr = new er.d(Lr.data);
        tr.skipBits(2);
        const pr = tr.readBits(1),
          sr = (tr.readBits(1) << 1) + pr;
        3 === sr && tr.skipBits(1);
        if (tr.readBits(1)) return;
        if (0 !== tr.readBits(1)) return;
        tr.skipBits(2);
        if (4817730 !== tr.readBits(24)) return;
        sr >= 2 && tr.skipBits(1);
        const Kr = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [rr.info.decoderConfig.colorSpace.matrix];
        (0, br.Cd)(Lr.data, tr.pos, tr.pos + 3, Kr)
      }
      createInternalChunk(rr, Lr, tr, pr) {
        return {
          data: rr,
          type: pr,
          timestamp: Lr,
          duration: tr,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(rr, Lr) {
        this.segment || this.createSegment();
        const tr = Math.round(1e3 * Lr.timestamp),
          pr = this.trackDatas.every((tr => {
            if (rr === tr) return "key" === Lr.type;
            const pr = tr.chunkQueue[0];
            return pr ? "key" === pr.type : tr.closed
          }));
        let sr = !1;
        if (this.currentCluster) {
          (0, br.P)(null !== this.currentClusterStartMsTimestamp), (0, br.P)(null !== this.currentClusterMaxMsTimestamp);
          const rr = tr - this.currentClusterStartMsTimestamp;
          sr = pr && tr > this.currentClusterMaxMsTimestamp && rr >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || rr > 32767
        } else sr = !0;
        sr && this.createNewCluster(tr);
        const Kr = tr - this.currentClusterStartMsTimestamp;
        if (Kr < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const rr = this.format instanceof Ot ? "WebM" : "Matroska";
            Cr.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${rr}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const kr = new Uint8Array(4),
          Sr = new DataView(kr.buffer);
        Sr.setUint8(0, 128 | rr.track.id), Sr.setInt16(1, Kr, !1);
        const Rr = Math.round(1e3 * Lr.duration);
        if (!!Lr.additions || "subtitle" === rr.type) {
          const pr = {
            id: xt.BlockGroup,
            data: [{
              id: xt.Block,
              data: [kr, Lr.data]
            }, "delta" === Lr.type ? {
              id: xt.ReferenceBlock,
              data: new vt(rr.lastWrittenMsTimestamp - tr)
            } : null, Lr.additions ? {
              id: xt.BlockAdditions,
              data: [{
                id: xt.BlockMore,
                data: [{
                  id: xt.BlockAddID,
                  data: 1
                }, {
                  id: xt.BlockAdditional,
                  data: Lr.additions
                }]
              }]
            } : null, Rr > 0 ? {
              id: xt.BlockDuration,
              data: Rr
            } : null]
          };
          this.ebmlWriter.writeEBML(pr)
        } else {
          Sr.setUint8(3, Number("key" === Lr.type) << 7);
          const rr = {
            id: xt.SimpleBlock,
            data: [kr, Lr.data]
          };
          this.ebmlWriter.writeEBML(rr)
        }
        this.startTimestamp = Math.min(this.startTimestamp, tr), this.endTimestamp = Math.max(this.endTimestamp, tr + Rr), rr.lastWrittenMsTimestamp = tr, this.trackDatasInCurrentCluster.has(rr) || this.trackDatasInCurrentCluster.set(rr, {
          firstMsTimestamp: tr
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, tr)
      }
      createNewCluster(rr) {
        rr = Math.max(0, rr), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: xt.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: xt.Timestamp,
            data: rr
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = rr, this.currentClusterMaxMsTimestamp = rr, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, br.P)(this.currentCluster), !this.format._options.appendOnly) {
          const rr = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Lr = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(rr, 5), this.writer.seek(Lr)
        }
        if (this.format._options.onCluster) {
          (0, br.P)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: rr,
            start: Lr
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(rr, Lr, this.currentClusterStartMsTimestamp / 1e3)
        }
        const rr = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Lr = new Map;
        for (const [pr, {
            firstMsTimestamp: sr
          }] of this.trackDatasInCurrentCluster) Lr.has(sr) || Lr.set(sr, []), Lr.get(sr).push(pr);
        const tr = [...Lr.entries()].sort(((rr, Lr) => rr[0] - Lr[0]));
        for (const [pr, sr] of tr)(0, br.P)(this.cues), this.cues.data.push({
          id: xt.CuePoint,
          data: [{
            id: xt.CueTime,
            data: Math.max(0, pr)
          }, ...sr.map((Lr => ({
            id: xt.CueTrackPositions,
            data: [{
              id: xt.CueTrack,
              data: Lr.track.id
            }, {
              id: xt.CueClusterPosition,
              data: rr
            }]
          })))]
        })
      }
      async onTrackClose(rr) {
        const Lr = await this.mutex.acquire(),
          tr = this.trackDatas.find((Lr => Lr.track === rr));
        tr && (tr.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Lr()
      }
      async finalize() {
        const rr = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Lr of this.trackDatas) Lr.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, br.P)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const rr = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(rr, 6);
          const Lr = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Zt(Lr), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, br.P)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        rr()
      }
    }
    const Et = new Uint32Array(256);
    for (let At = 0; At < 256; At++) {
      let rr = At << 24;
      for (let Lr = 0; Lr < 8; Lr++) rr = 2147483648 & rr ? rr << 1 ^ 79764919 : rr << 1;
      Et[At] = rr >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Yt = new Uint32Array(256);
    for (let At = 0; At < 256; At++) {
      let rr = At << 24;
      for (let Lr = 0; Lr < 8; Lr++) rr = 2147483648 & rr ? rr << 1 ^ 79764919 : rr << 1;
      Yt[At] = rr >>> 0 & 4294967295
    }
    const Ft = rr => {
        let Lr = 4294967295;
        for (let tr = 0; tr < rr.length; tr++) {
          const pr = rr[tr];
          Lr = (Lr << 8 ^ Yt[Lr >>> 24 ^ pr]) >>> 0
        }
        return Lr
      },
      it = new Uint8Array(16);
    {
      const rr = (0, br.nd)(it);
      it[0] = 0, rr.setUint16(1, 45069, !1), rr.setUint16(3, 1, !1), it[5] = 193, it[6] = 0, it[7] = 0, rr.setUint16(8, 1, !1), rr.setUint16(10, 61440, !1), rr.setUint32(12, Ft(it.subarray(0, 12)), !1)
    }
    var nt;
    tr(42421);
    ! function(rr) {
      rr[rr.PCM = 1] = "PCM", rr[rr.IEEE_FLOAT = 3] = "IEEE_FLOAT", rr[rr.ALAW = 6] = "ALAW", rr[rr.MULAW = 7] = "MULAW", rr[rr.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(nt || (nt = {}));
    tr(42429), tr(42441), tr(42340);
    class Dt {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((rr => sr.u.includes(rr)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((rr => sr.e.includes(rr)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((rr => sr.r.includes(rr)))
      }
      _codecUnsupportedHint(rr) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Tt extends Dt {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(rr.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== rr.minimumFragmentDuration && (!(0, br.Rb)(rr.minimumFragmentDuration) || rr.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== rr.onFtyp && "function" !== typeof rr.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== rr.onMoov && "function" !== typeof rr.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== rr.onMdat && "function" !== typeof rr.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== rr.onMoof && "function" !== typeof rr.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== rr.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(rr.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = rr
      }
      getSupportedTrackCounts() {
        const rr = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: rr
          },
          audio: {
            min: 0,
            max: rr
          },
          subtitle: {
            min: 0,
            max: rr
          },
          total: {
            min: 0,
            max: rr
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
      _createMuxer(rr) {
        return new Bt(rr, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Jt extends Tt {
      constructor(rr) {
        super(rr)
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
        return [...sr.u, ...sr.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sr.r]
      }
      _codecUnsupportedHint(rr) {
        return (new Pt).getSupportedCodecs().includes(rr) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Wt extends Tt {
      constructor(rr) {
        super(rr)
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
        return [...sr.u, ...sr.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sr.r]
      }
    }
    class Pt extends Tt {
      constructor(rr) {
        super(rr)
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
        return [...sr.u, ...sr.e]
      }
      _codecUnsupportedHint(rr) {
        return (new Jt).getSupportedCodecs().includes(rr) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class ot extends Dt {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.appendOnly && "boolean" !== typeof rr.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== rr.minimumClusterDuration && (!(0, br.Rb)(rr.minimumClusterDuration) || rr.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== rr.onEbmlHeader && "function" !== typeof rr.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== rr.onSegmentHeader && "function" !== typeof rr.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== rr.onCluster && "function" !== typeof rr.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = rr
      }
      _createMuxer(rr) {
        return new Ht(rr, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const rr = 127;
        return {
          video: {
            min: 0,
            max: rr
          },
          audio: {
            min: 0,
            max: rr
          },
          subtitle: {
            min: 0,
            max: rr
          },
          total: {
            min: 0,
            max: rr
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
        return [...sr.u, ...sr.m, ...sr.p.filter((rr => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(rr))), ...sr.r]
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
    class Ot extends ot {
      constructor(rr) {
        super(rr)
      }
      getSupportedCodecs() {
        return [...sr.u.filter((rr => ["vp8", "vp9", "av1"].includes(rr))), ...sr.e.filter((rr => ["opus", "vorbis"].includes(rr))), ...sr.r]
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
      _codecUnsupportedHint(rr) {
        return (new ot).getSupportedCodecs().includes(rr) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42340: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => wr
    });
    var pr = tr(42347),
      sr = tr(42356),
      Kr = tr(42360),
      Cr = tr(42441),
      br = tr(42413),
      kr = tr(42410),
      Sr = tr(42395),
      Rr = tr(42421),
      Nr = tr(42383);
    const yr = ["video", "audio", "subtitle"];
    class qr {
      constructor(rr, Lr, tr, pr, sr) {
        this.id = rr, this.output = Lr, this.type = tr, this.source = pr, this.metadata = sr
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
      canBePairedWith(rr) {
        if (!(rr instanceof qr)) throw new TypeError("other must be an OutputTrack.");
        if (this === rr) return !1;
        const Lr = (0, pr.jd)(this.metadata.group),
          tr = (0, pr.jd)(rr.metadata.group);
        for (const pr of Lr) {
          if (this.type !== rr.type && tr.some((rr => pr === rr))) return !0;
          if (tr.some((rr => pr._pairedGroups.has(rr)))) return !0
        }
        return !1
      }
    }
    class Br extends qr {
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, "video", tr, pr)
      }
    }
    class ar extends qr {
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, "audio", tr, pr)
      }
    }
    class er extends qr {
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, "subtitle", tr, pr)
      }
    }
    class Zr {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(rr) {
        if (!(rr instanceof Zr)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === rr) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(rr), rr._pairedGroups.add(this)
      }
    }
    const vr = rr => {
      if (!rr || "object" !== typeof rr) throw new TypeError("metadata must be an object.");
      if (void 0 !== rr.languageCode && !(0, pr.Mb)(rr.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== rr.name && "string" !== typeof rr.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== rr.disposition && (0, sr.q)(rr.disposition), void 0 !== rr.maximumPacketCount && (!Number.isInteger(rr.maximumPacketCount) || rr.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== rr.bitrate && (!Number.isFinite(rr.bitrate) || rr.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== rr.averageBitrate && (!Number.isFinite(rr.averageBitrate) || rr.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== rr.group && !(rr.group instanceof Zr) && (!Array.isArray(rr.group) || rr.group.some((rr => !(rr instanceof Zr))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class wr extends pr.m {
      get target() {
        const rr = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(rr);
        const Lr = this._getRootTarget();
        if ((0, pr.Wb)(Lr)) throw new TypeError(rr);
        return Lr
      }
      constructor(rr) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Zr, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new pr.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (!(rr.format instanceof Kr.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(rr.target instanceof br.l || rr.target instanceof br.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (rr.target instanceof br.l && this._rememberTarget(rr.target), void 0 !== rr.initTarget && !(rr.initTarget instanceof br.l) && "function" !== typeof rr.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== rr.onFinalize && "function" !== typeof rr.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = rr.format, this.dN = rr.target, this._onFinalize = rr.onFinalize ?? null, this._initTarget = rr.initTarget ?? null, this._initTarget instanceof br.l && this._rememberTarget(this._initTarget), this._muxer = rr.format._createMuxer(this)
      }
      _getTargetValidated(rr) {
        (0, pr.P)(this.dN instanceof br.j);
        const Lr = this.dN.getTarget(rr),
          tr = rr => {
            if (!(rr instanceof br.l)) throw new TypeError("getTarget must return a Target.");
            return rr
          };
        return (0, pr.Wb)(Lr) ? Lr.then(tr) : tr(Lr)
      }
      async _getTarget(rr) {
        (0, pr.P)(this.dN instanceof br.j);
        const Lr = await this._getTargetValidated(rr);
        return this._emit("target", {
          target: Lr,
          request: rr,
          isRoot: rr.isRoot
        }), "canceled" === this.state ? await Lr._close() : this._rememberTarget(Lr), Lr
      }
      _rememberTarget(rr) {
        this._unfinalizedTargets.add(rr), rr.on("finalized", (() => this._unfinalizedTargets.delete(rr)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, pr.P)(null !== this._initTarget), this._initTarget instanceof br.l) return this._initTarget;
        const rr = await this._initTarget();
        return "canceled" === this.state ? await rr._close() : this._rememberTarget(rr), rr
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.dN instanceof br.l) return this._emit("target", {
          target: this.dN,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.dN, this.dN;
        const rr = {
            path: this.dN.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Lr = this._getTargetValidated(rr),
          tr = Lr => ("canceled" === this.state ? Lr._close() : this._rememberTarget(Lr), this._emit("target", {
            target: Lr,
            request: rr,
            isRoot: !0
          }), this._rootTarget = Lr, Lr);
        return (0, pr.Wb)(Lr) ? this._rootTargetPromise = Lr.then(tr) : tr(Lr)
      }
      _getRootWriter(rr) {
        return this._rootWriterPromise ??= (async () => {
          const Lr = await this._getRootTarget(),
            tr = new kr.d(Lr, "boolean" === typeof rr ? rr : rr(Lr));
          return tr.start(), tr
        })()
      }
      addVideoTrack(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(rr instanceof Cr.n)) throw new TypeError("source must be a VideoSource.");
        if (vr(Lr), void 0 !== Lr.rotation && ![0, 90, 180, 270].includes(Lr.rotation)) throw new TypeError(`Invalid video rotation: ${Lr.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Lr.flip && "boolean" !== typeof Lr.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Lr.transformationMatrix && (!Array.isArray(Lr.transformationMatrix) || 9 !== Lr.transformationMatrix.length || !Lr.transformationMatrix.every((rr => Number.isFinite(rr))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Lr.frameRate && (!Number.isFinite(Lr.frameRate) || Lr.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Lr.frameRate}. Must be a positive number.`);
        if (void 0 !== Lr.hasOnlyKeyPackets && "boolean" !== typeof Lr.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Lr.canBeTransparent && "boolean" !== typeof Lr.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Lr.decoderConfig && (0, Nr.S)({
            decoderConfig: Lr.decoderConfig
          }, rr._codec), void 0 !== Lr.primingPacket) {
          if (!(Lr.primingPacket instanceof Rr.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Lr.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const tr = {
          ...Lr
        };
        return tr.group ??= this.defaultTrackGroup, this._addTrack(new Br(this.tracks.length + 1, this, rr, tr))
      }
      addAudioTrack(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(rr instanceof Cr.e)) throw new TypeError("source must be an AudioSource.");
        if (vr(Lr), void 0 !== Lr.decoderConfig && (0, Nr.O)({
            decoderConfig: Lr.decoderConfig
          }, rr._codec), void 0 !== Lr.primingPacket) {
          if (!(Lr.primingPacket instanceof Rr.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Lr.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const tr = {
          ...Lr
        };
        return tr.group ??= this.defaultTrackGroup, this._addTrack(new ar(this.tracks.length + 1, this, rr, tr))
      }
      addSubtitleTrack(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(rr instanceof Cr.m)) throw new TypeError("source must be a SubtitleSource.");
        vr(Lr);
        const tr = {
          ...Lr
        };
        return tr.group ??= this.defaultTrackGroup, this._addTrack(new er(this.tracks.length + 1, this, rr, tr))
      }
      setMetadataTags(rr) {
        if ((0, sr.o)(rr), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = rr
      }
      _addTrack(rr) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (rr.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Lr = this.format.getSupportedTrackCounts(),
          tr = this.tracks.reduce(((Lr, tr) => Lr + (tr.type === rr.type ? 1 : 0)), 0),
          pr = Lr[rr.type].max;
        if (tr === pr) throw new Error(0 === pr ? `${this.format._name} does not support ${rr.type} tracks.` : `${this.format._name} does not support more than ${pr} ${rr.type} track` + (1 === pr ? "" : "s") + ".");
        const sr = Lr.total.max;
        if (this.tracks.length === sr) throw new Error(`${this.format._name} does not support more than ${sr} tracks` + (1 === sr ? "" : "s") + " in total.");
        if (rr.isVideoTrack()) {
          const Lr = this.format.getSupportedVideoCodecs();
          if (0 === Lr.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(rr.source._codec));
          if (!Lr.includes(rr.source._codec)) throw new Error(`Codec '${rr.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Lr.map((rr=>`'${rr}'`)).join(", ")}.` + this.format._codecUnsupportedHint(rr.source._codec))
        } else if (rr.isAudioTrack()) {
          const Lr = this.format.getSupportedAudioCodecs();
          if (0 === Lr.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(rr.source._codec));
          if (!Lr.includes(rr.source._codec)) throw new Error(`Codec '${rr.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Lr.map((rr=>`'${rr}'`)).join(", ")}.` + this.format._codecUnsupportedHint(rr.source._codec))
        } else if (rr.isSubtitleTrack()) {
          const Lr = this.format.getSupportedSubtitleCodecs();
          if (0 === Lr.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(rr.source._codec));
          if (!Lr.includes(rr.source._codec)) throw new Error(`Codec '${rr.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Lr.map((rr=>`'${rr}'`)).join(", ")}.` + this.format._codecUnsupportedHint(rr.source._codec))
        }
        return this.tracks.push(rr), rr.source._connectedTrack = rr, rr
      }
      hasEnoughTracks() {
        const rr = this.format.getSupportedTrackCounts();
        for (const tr of yr) {
          if (this.tracks.reduce(((rr, Lr) => rr + (Lr.type === tr ? 1 : 0)), 0) < rr[tr].min) return !1
        }
        const Lr = rr.total.min;
        return !(this.tracks.length < Lr)
      }
      async start() {
        const rr = this.format.getSupportedTrackCounts();
        for (const tr of yr) {
          const Lr = this.tracks.reduce(((rr, Lr) => rr + (Lr.type === tr ? 1 : 0)), 0),
            pr = rr[tr].min;
          if (Lr < pr) throw new Error(pr === rr[tr].max ? `${this.format._name} requires exactly ${pr} ${tr} track${1===pr?"":"s"}.` : `${this.format._name} requires at least ${pr} ${tr} track${1===pr?"":"s"}.`)
        }
        const Lr = rr.total.min;
        if (this.tracks.length < Lr) throw new Error(Lr === rr.total.max ? `${this.format._name} requires exactly ${Lr} track` + (1 === Lr ? "" : "s") + "." : `${this.format._name} requires at least ${Lr} track` + (1 === Lr ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Sr.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const rr = this._mutex.acquire();
          try {
            await this._muxer.start();
            const rr = this.tracks.map((rr => rr.source._start()));
            await Promise.all(rr)
          } finally {
            (await rr)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const rr = await this._mutex.acquire();
          try {
            const rr = this.tracks.map((rr => rr.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(rr), await Promise.all([...this._unfinalizedTargets].map((rr => rr._close()))), this._unfinalizedTargets.clear()
          } finally {
            rr()
          }
        })() : void("finalized" === this.state && Sr.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Sr.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const rr = await this._mutex.acquire();
          try {
            const rr = this.tracks.map((rr => rr.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(rr), await this._muxer.finalize(), this._rootWriterPromise) {
              const rr = await this._rootWriterPromise;
              rr.finalized || (await rr.flush(), await rr.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Lr) {
            throw this.state = "canceled", Lr
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((rr => rr._close().catch((() => {}))))), this._unfinalizedTargets.clear(), rr()
          }
        })()
      }
    }
  },
  42421: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      g: () => sr
    });
    var pr = tr(42347);
    const sr = new Uint8Array(0);
    class Kr {
      constructor(rr, Lr, tr, pr) {
        let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Cr = arguments.length > 5 ? arguments[5] : void 0,
          br = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = rr, this.type = Lr, this.timestamp = tr, this.duration = pr, this.sequenceNumber = Kr, rr === sr && void 0 === Cr) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Cr && (Cr = rr.byteLength), !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Lr && "delta" !== Lr) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(tr)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(pr) || pr < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Kr)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Cr) || Cr < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== br && ("object" !== typeof br || !br)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== br?.alpha && !(br.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== br?.alphaByteLength && (!Number.isInteger(br.alphaByteLength) || br.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Cr, this.sideData = br ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === sr
      }
      get microsecondTimestamp() {
        return Math.trunc(pr.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pr.w * this.duration)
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: rr,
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
      static fromEncodedChunk(rr, Lr) {
        if (!(rr instanceof EncodedVideoChunk || rr instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const tr = new Uint8Array(rr.byteLength);
        return rr.copyTo(tr), new Kr(tr, rr.type, rr.timestamp / 1e6, (rr.duration ?? 0) / 1e6, void 0, void 0, Lr)
      }
      clone(rr) {
        if (void 0 !== rr && ("object" !== typeof rr || null === rr)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== rr?.data && !(rr.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== rr?.type && "key" !== rr.type && "delta" !== rr.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== rr?.timestamp && !Number.isFinite(rr.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== rr?.duration && !Number.isFinite(rr.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== rr?.sequenceNumber && !Number.isFinite(rr.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== rr?.sideData && ("object" !== typeof rr.sideData || null === rr.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Kr(rr?.data ?? this.data, rr?.type ?? this.type, rr?.timestamp ?? this.timestamp, rr?.duration ?? this.duration, rr?.sequenceNumber ?? this.sequenceNumber, this.byteLength, rr?.sideData ?? this.sideData)
      }
    }
  },
  42434: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ir,
      g: () => qr,
      h: () => Or,
      l: () => Pr,
      o: () => jr
    });
    var pr = tr(42347),
      sr = tr(42395),
      Kr = function(rr, Lr, tr) {
        if (null !== Lr && void 0 !== Lr) {
          if ("object" !== typeof Lr && "function" !== typeof Lr) throw new TypeError("Object expected.");
          var pr, sr;
          if (tr) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            pr = Lr[Symbol.asyncDispose]
          }
          if (void 0 === pr) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            pr = Lr[Symbol.dispose], tr && (sr = pr)
          }
          if ("function" !== typeof pr) throw new TypeError("Object not disposable.");
          sr && (pr = function() {
            try {
              sr.call(this)
            } catch (rr) {
              return Promise.reject(rr)
            }
          }), rr.stack.push({
            value: Lr,
            dispose: pr,
            async: tr
          })
        } else tr && rr.stack.push({
          async: !0
        });
        return Lr
      },
      Cr = function(rr) {
        return function(Lr) {
          function tr(tr) {
            Lr.error = Lr.hasError ? new rr(tr, Lr.error, "An error was suppressed during disposal.") : tr, Lr.hasError = !0
          }
          var pr, sr = 0;
          return function rr() {
            for (; pr = Lr.stack.pop();) try {
              if (!pr.async && 1 === sr) return sr = 0, Lr.stack.push(pr), Promise.resolve().then(rr);
              if (pr.dispose) {
                var Kr = pr.dispose.call(pr.value);
                if (pr.async) return sr |= 2, Promise.resolve(Kr).then(rr, (function(Lr) {
                  return tr(Lr), rr()
                }))
              } else sr |= 1
            } catch (Cr) {
              tr(Cr)
            }
            if (1 === sr) return Lr.hasError ? Promise.reject(Lr.error) : Promise.resolve();
            if (Lr.hasError) throw Lr.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(rr, Lr, tr) {
        var pr = new Error(tr);
        return pr.name = "SuppressedError", pr.error = rr, pr.suppressed = Lr, pr
      });
    (0, pr.yc)();
    let br = -1 / 0,
      kr = -1 / 0,
      Sr = null;
    "undefined" !== typeof FinalizationRegistry && (Sr = new FinalizationRegistry((rr => {
      const Lr = performance.now();
      "video" === rr.type ? (Lr - br >= 1e3 && (sr.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), br = Lr), "undefined" !== typeof VideoFrame && rr.data instanceof VideoFrame && rr.data.close()) : (Lr - kr >= 1e3 && (sr.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), kr = Lr), "undefined" !== typeof AudioData && rr.data instanceof AudioData && rr.data.close())
    })));
    class Rr {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Nr = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      yr = new Set(Nr);
    class qr {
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
        return Math.trunc(pr.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pr.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(rr, Lr) {
        if (this._closed = !1, rr instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && rr instanceof SharedArrayBuffer || ArrayBuffer.isView(rr)) {
          if (!Lr || "object" !== typeof Lr) throw new TypeError("init must be an object.");
          if (void 0 === Lr.format || !yr.has(Lr.format)) throw new TypeError("init.format must be one of: " + Nr.join(", "));
          if (!Number.isInteger(Lr.codedWidth) || Lr.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Lr.codedHeight) || Lr.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Lr.rotation && ![0, 90, 180, 270].includes(Lr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lr.flip && "boolean" !== typeof Lr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Lr.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Lr.duration && (!Number.isFinite(Lr.duration) || Lr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Lr.layout) {
            if (!Array.isArray(Lr.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const rr of Lr.layout) {
              if (!rr || "object" !== typeof rr || Array.isArray(rr)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(rr.offset) || rr.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(rr.stride) || rr.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Lr.visibleRect && (0, pr.zd)(Lr.visibleRect, "init.visibleRect"), void 0 !== Lr.displayWidth && (!Number.isInteger(Lr.displayWidth) || Lr.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Lr.displayHeight && (!Number.isInteger(Lr.displayHeight) || Lr.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Lr.displayWidth !== (void 0 !== Lr.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Lr.format, this.rotation = Lr.rotation ?? 0, this.flip = Lr.flip ?? !1, this.timestamp = Lr.timestamp, this.duration = Lr.duration ?? 0;
          const tr = Lr.layout ?? cr(Lr.format, Lr.codedWidth, Lr.codedHeight);
          let sr = Lr.colorSpace ?? null;
          null === sr && (sr = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Lr.visibleRect?.left ?? 0,
            top: Lr.visibleRect?.top ?? 0,
            width: Lr.visibleRect?.width ?? Lr.codedWidth,
            height: Lr.visibleRect?.height ?? Lr.codedHeight
          }, void 0 !== Lr.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Lr.displayWidth : Lr.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Lr.displayHeight : Lr.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Lr._doNotCopy ? (0, pr.rd)(rr) : (0, pr.rd)(rr).slice(), this._layout = tr, this.colorSpace = new vr(sr)
        } else if ("undefined" !== typeof VideoFrame && rr instanceof VideoFrame) {
          if (void 0 !== Lr?.rotation && ![0, 90, 180, 270].includes(Lr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lr?.flip && "boolean" !== typeof Lr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Lr?.timestamp && !Number.isFinite(Lr?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Lr?.duration && (!Number.isFinite(Lr.duration) || Lr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Lr?.visibleRect && (0, pr.zd)(Lr.visibleRect, "init.visibleRect"), this._data = rr, this._layout = null, this.format = rr.format, this.visibleRect = {
            left: rr.visibleRect?.x ?? 0,
            top: rr.visibleRect?.y ?? 0,
            width: rr.visibleRect?.width ?? rr.codedWidth,
            height: rr.visibleRect?.height ?? rr.codedHeight
          }, this.rotation = Lr?.rotation ?? 0, this.flip = Lr?.flip ?? !1, this.squarePixelWidth = rr.displayWidth, this.squarePixelHeight = rr.displayHeight, this.timestamp = Lr?.timestamp ?? rr.timestamp / 1e6, this.duration = Lr?.duration ?? (rr.duration ?? 0) / 1e6, this.colorSpace = new vr(rr.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && rr instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && rr instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && rr instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && rr instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && rr instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && rr instanceof OffscreenCanvas) {
          if (!Lr || "object" !== typeof Lr) throw new TypeError("init must be an object.");
          if (void 0 !== Lr.rotation && ![0, 90, 180, 270].includes(Lr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lr.flip && "boolean" !== typeof Lr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Lr.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Lr.duration && (!Number.isFinite(Lr.duration) || Lr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Lr.visibleRect && (0, pr.zd)(Lr.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new qr(new VideoFrame(rr, {
            timestamp: Math.trunc(Lr.timestamp * pr.w),
            duration: Math.trunc((Lr.duration ?? 0) * pr.w) || void 0,
            visibleRect: Lr.visibleRect && {
              x: Lr.visibleRect.left,
              y: Lr.visibleRect.top,
              width: Lr.visibleRect.width,
              height: Lr.visibleRect.height
            }
          }), Lr);
          let tr = 0,
            sr = 0;
          if ("naturalWidth" in rr ? (tr = rr.naturalWidth, sr = rr.naturalHeight) : "videoWidth" in rr ? (tr = rr.videoWidth, sr = rr.videoHeight) : "width" in rr && (tr = Number(rr.width), sr = Number(rr.height)), !tr || !sr) throw new TypeError("Could not determine dimensions.");
          const Kr = Lr.visibleRect ?? {
              left: 0,
              top: 0,
              width: tr,
              height: sr
            },
            Cr = new OffscreenCanvas(Kr.width, Kr.height),
            br = Cr.getContext("2d", {
              alpha: (0, pr.Kb)(),
              willReadFrequently: !0
            });
          if (!br) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          br.drawImage(rr, -Kr.left, -Kr.top), this._data = Cr, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Kr.width,
            height: Kr.height
          }, this.squarePixelWidth = Kr.width, this.squarePixelHeight = Kr.height, this.rotation = Lr.rotation ?? 0, this.flip = Lr.flip ?? !1, this.timestamp = Lr.timestamp, this.duration = Lr.duration ?? 0, this.colorSpace = new vr({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(rr instanceof Rr)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Lr || "object" !== typeof Lr) throw new TypeError("init must be an object.");
          if (void 0 !== Lr.rotation && ![0, 90, 180, 270].includes(Lr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lr.flip && "boolean" !== typeof Lr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Lr.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Lr.duration && (!Number.isFinite(Lr.duration) || Lr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = rr, rr._referenceCount++, this.format = rr.getFormat(), null !== this.format && !Nr.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: rr.getCodedWidth(),
              height: rr.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = rr.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = rr.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Lr.rotation ?? 0, this.flip = Lr.flip ?? !1, this.timestamp = Lr.timestamp, this.duration = Lr.duration ?? 0, this.colorSpace = rr.getColorSpace()
        }
        this.encodeOptions = Lr?.encodeOptions ?? {}, this.pixelAspectRatio = (0, pr.ed)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Sr?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, pr.P)(null !== this._data), this._data instanceof Rr ? new qr(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : wr(this._data) ? new qr(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, pr.P)(this._layout), new qr(this._data, {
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
        })) : new qr(this._data, {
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
        this._closed || (Sr?.unregister(this), this._data instanceof Rr ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : wr(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (gr(rr), this._closed) throw new Error("VideoSample is closed.");
        if (null == (rr.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (wr(this._data)) return this._data.allocationSize(rr);
        return fr(this, rr).allocationSize
      }
      async copyTo(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, pr.Bb)(rr)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (gr(Lr), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Lr.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, pr.P)(null !== this._data), wr(this._data)) return this._data.copyTo(rr, Lr);
        if (Lr.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Lr.format)) {
          if (!(this._data instanceof Rr)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const tr = this.toVideoFrame(),
              pr = await tr.copyTo(rr, Lr);
            return tr.close(), pr
          } {
            const tr = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const pr = Kr(tr, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Lr.colorSpace ?? "srgb"), !1);
              if (!(pr instanceof qr)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(pr.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${pr.format}' instead.`);
              return await pr.copyTo(rr, Lr)
            } catch (yr) {
              tr.error = yr, tr.hasError = !0
            } finally {
              Cr(tr)
            }
          }
        }
        const tr = fr(this, Lr);
        (0, pr.P)(this.format);
        const sr = (0, pr.rd)(rr);
        if (sr.byteLength < tr.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${tr.allocationSize}, Available: ${sr.byteLength}`);
        const br = lr(this.format);
        let kr;
        if (this._data instanceof Rr) {
          let rr = this._data.getDataPlanes();
          if ((0, pr.Wb)(rr) && (rr = await rr), !Array.isArray(rr) || rr.some((rr => !(rr.data instanceof Uint8Array) || !Number.isInteger(rr.stride) || rr.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          kr = rr
        } else if (this._data instanceof Uint8Array)(0, pr.P)(this._layout), (0, pr.P)(this._layout.length === br.length), kr = this._layout.map(((rr, Lr) => {
          const tr = Math.ceil(this.codedHeight / br[Lr].heightDivisor);
          return {
            data: this._data.subarray(rr.offset, rr.offset + rr.stride * tr),
            stride: rr.stride
          }
        }));
        else {
          const rr = this._data.getContext("2d");
          (0, pr.P)(rr);
          const Lr = rr.getImageData(0, 0, this.codedWidth, this.codedHeight);
          kr = [{
            data: (0, pr.rd)(Lr.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Sr = [],
          Nr = br.length;
        for (let pr = 0; pr < Nr; pr++) {
          const rr = tr.computedLayouts[pr],
            Lr = kr[pr].stride,
            Kr = kr[pr].data;
          let Cr = rr.sourceTop * Lr;
          Cr += rr.sourceLeftBytes;
          let br = rr.destinationOffset;
          const Rr = rr.sourceWidthBytes,
            Nr = {
              offset: br,
              stride: rr.destinationStride
            };
          for (let tr = 0; tr < rr.sourceHeight; tr++) {
            if (Cr + Rr > Kr.byteLength) throw new Error("Source buffer OOB read.");
            if (br + Rr > sr.byteLength) throw new Error("Destination buffer OOB write.");
            const tr = Kr.subarray(Cr, Cr + Rr);
            sr.set(tr, br), Cr += Lr, br += rr.destinationStride
          }
          Sr.push(Nr)
        }
        if (void 0 !== Lr.format) {
          const rr = this.format.startsWith("RGB") !== Lr.format.startsWith("RGB"),
            pr = this.format.includes("X") && Lr.format.includes("A");
          if (rr || pr)
            for (let Lr = 0; Lr < tr.allocationSize; Lr += 4) {
              if (rr) {
                const rr = sr[Lr],
                  tr = sr[Lr + 2];
                sr[Lr] = tr, sr[Lr + 2] = rr
              }
              pr && (sr[Lr + 3] = 255)
            }
        }
        return Sr
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, pr.P)(null !== this._data), this._data instanceof Rr) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const rr = this._data.getDataPlanes();
          if ((0, pr.Wb)(rr)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Lr = rr.reduce(((rr, Lr) => rr + Lr.data.byteLength), 0),
            tr = new Uint8Array(Lr);
          let sr = 0;
          const Kr = [];
          for (const pr of rr) tr.set(pr.data, sr), Kr.push(sr), sr += pr.data.byteLength;
          return new VideoFrame(tr, {
            format: this.format,
            layout: rr.map(((rr, Lr) => ({
              offset: Kr[Lr],
              stride: rr.stride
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
        return wr(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, pr.P)(this._layout), new VideoFrame(this._data, {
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
      draw(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        let Sr = 0,
          Rr = 0,
          Nr = this.displayWidth,
          yr = this.displayHeight,
          qr = 0,
          Br = 0,
          ar = this.displayWidth,
          er = this.displayHeight;
        if (void 0 !== Kr ? (Sr = Lr, Rr = tr, Nr = pr, yr = sr, qr = Kr, Br = Cr, void 0 !== br ? (ar = br, er = kr) : (ar = Nr, er = yr)) : (qr = Lr, Br = tr, void 0 !== pr && (ar = pr, er = sr)), !("undefined" !== typeof CanvasRenderingContext2D && rr instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && rr instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Sr)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Rr)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Nr) || Nr < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(yr) || yr < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(qr)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Br)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(ar) || ar < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(er) || er < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Sr,
          sy: Rr,
          sWidth: Nr,
          sHeight: yr
        } = this._unmapSourceRegion(Sr, Rr, Nr, yr, this.rotation, this.flip));
        const Zr = this.toCanvasImageSource();
        rr.save();
        const vr = qr + ar / 2,
          wr = Br + er / 2;
        rr.translate(vr, wr), this.flip && rr.scale(-1, 1), rr.rotate(this.rotation * Math.PI / 180);
        const xr = this.rotation % 180 === 0 ? 1 : ar / er;
        rr.scale(1 / xr, xr), rr.drawImage(Zr, Sr, Rr, Nr, yr, -ar / 2, -er / 2, ar, er), rr.restore()
      }
      drawWithFit(rr, Lr) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && rr instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && rr instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Lr || "object" !== typeof Lr) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Lr.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Lr.rotation && ![0, 90, 180, 270].includes(Lr.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Lr.flip && "boolean" !== typeof Lr.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Lr.crop && jr(Lr.crop, "options.");
        const tr = rr.canvas.width,
          pr = rr.canvas.height,
          sr = Lr.rotation ?? this.rotation,
          Kr = Lr.flip ?? this.flip,
          [Cr, br] = sr % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let kr, Sr, Rr, Nr, yr = Lr.crop;
        yr && (yr = xr(yr, Cr, br));
        const {
          sx: qr,
          sy: Br,
          sWidth: ar,
          sHeight: er
        } = this._unmapSourceRegion(Lr.crop?.left ?? 0, Lr.crop?.top ?? 0, Lr.crop?.width ?? Cr, Lr.crop?.height ?? br, sr, Kr);
        if ("fill" === Lr.fit) kr = 0, Sr = 0, Rr = tr, Nr = pr;
        else {
          const [rr, sr] = Lr.crop ? [Lr.crop.width, Lr.crop.height] : [Cr, br], Kr = "contain" === Lr.fit ? Math.min(tr / rr, pr / sr) : Math.max(tr / rr, pr / sr);
          Rr = rr * Kr, Nr = sr * Kr, kr = (tr - Rr) / 2, Sr = (pr - Nr) / 2
        }
        rr.save();
        const Zr = sr % 180 === 0 ? 1 : Rr / Nr;
        rr.translate(tr / 2, pr / 2), Kr && rr.scale(-1, 1), rr.rotate(sr * Math.PI / 180), rr.scale(1 / Zr, Zr), rr.translate(-tr / 2, -pr / 2), rr.drawImage(this.toCanvasImageSource(), qr, Br, ar, er, kr, Sr, Rr, Nr), rr.restore()
      }
      _unmapSourceRegion(rr, Lr, tr, pr, sr, Kr) {
        if (Kr) {
          rr = (sr % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - rr - tr
        }
        return 90 === sr ? [rr, Lr, tr, pr] = [Lr, this.squarePixelHeight - rr - tr, pr, tr] : 180 === sr ? [rr, Lr] = [this.squarePixelWidth - rr - tr, this.squarePixelHeight - Lr - pr] : 270 === sr && ([rr, Lr, tr, pr] = [this.squarePixelWidth - Lr - pr, rr, pr, tr]), {
          sx: rr,
          sy: Lr,
          sWidth: tr,
          sHeight: pr
        }
      }
      _drawWithFitAndMipmapping(rr, Lr, tr) {
        const pr = rr.width,
          sr = rr.height,
          [Kr, Cr] = tr.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          br = tr.crop ? tr.crop.width : Kr,
          kr = tr.crop ? tr.crop.height : Cr;
        let Sr = 0;
        2 * pr < br && 2 * sr < kr && (Sr = Math.floor(Math.log2(Math.min(br / pr, kr / sr))));
        const Rr = pr * 2 ** Sr,
          Nr = sr * 2 ** Sr,
          {
            canvas: yr,
            context: qr,
            isNew: Br
          } = Sr > 0 ? Zr(Rr, Nr) : {
            canvas: rr,
            context: Lr,
            isNew: tr.targetIsFresh
          };
        qr.imageSmoothingQuality = "high", tr.fillBlack ? (qr.fillStyle = "black", qr.fillRect(0, 0, Rr, Nr)) : Br || qr.clearRect(0, 0, Rr, Nr), this.drawWithFit(qr, {
          fit: tr.fit,
          rotation: tr.rotation,
          flip: tr.flip,
          crop: tr.crop
        }), qr.globalCompositeOperation = "copy";
        for (let ar = Sr; ar > 1; ar--) {
          const rr = pr * 2 ** ar,
            Lr = sr * 2 ** ar;
          qr.drawImage(yr, 0, 0, rr, Lr, 0, 0, rr / 2, Lr / 2)
        }
        qr.globalCompositeOperation = "source-over", Sr > 0 && (Lr.imageSmoothingQuality = "high", Lr.globalCompositeOperation = "copy", Lr.drawImage(yr, 0, 0, 2 * pr, 2 * sr, 0, 0, pr, sr), Lr.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, pr.P)(null !== this._data), this._data instanceof Rr || this._data instanceof Uint8Array) {
          const rr = this.toVideoFrame();
          return queueMicrotask((() => rr.close())), rr
        }
        return this._data
      }
      async transform(rr) {
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.width && (!Number.isInteger(rr.width) || rr.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== rr.height && (!Number.isInteger(rr.height) || rr.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== rr.roundDimensionsTo && (!Number.isInteger(rr.roundDimensionsTo) || rr.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== rr.fit && !["fill", "contain", "cover"].includes(rr.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== rr.width && void 0 !== rr.height && void 0 === rr.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== rr.rotate && ![0, 90, 180, 270].includes(rr.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== rr.flip && "boolean" !== typeof rr.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== rr.crop && jr(rr.crop, "options."), void 0 !== rr.alpha && !["keep", "discard"].includes(rr.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Lr,
          flip: tr
        } = (0, pr.jb)(this.rotation, this.flip, rr.rotate ?? 0, rr.flip ?? !1), [sr, Kr] = Lr % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Cr = rr.crop;
        Cr && (Cr = xr(Cr, sr, Kr));
        const br = Cr ? Cr.width : sr,
          kr = Cr ? Cr.height : Kr,
          Sr = br / kr;
        let Rr, Nr;
        void 0 !== rr.width && void 0 === rr.height ? (Rr = rr.width, Nr = Rr / Sr) : void 0 === rr.width && void 0 !== rr.height ? (Nr = rr.height, Rr = Nr * Sr) : void 0 !== rr.width && void 0 !== rr.height ? (Rr = rr.width, Nr = rr.height) : (Rr = br, Nr = kr), Rr = (0, pr.Sc)(Rr, rr.roundDimensionsTo ?? 1), Nr = (0, pr.Sc)(Nr, rr.roundDimensionsTo ?? 1);
        const yr = {
          width: Rr,
          height: Nr,
          fit: rr.fit ?? "fill",
          rotation: Lr,
          flip: tr,
          crop: Cr ?? {
            left: 0,
            top: 0,
            width: sr,
            height: Kr
          },
          alpha: rr.alpha ?? "keep"
        };
        for (const qr of Br) {
          let rr = qr(this, yr);
          if ((0, pr.Wb)(rr) && (rr = await rr), null !== rr) return rr
        }
        const {
          canvas: ar,
          context: er,
          isNew: vr
        } = Zr(yr.width, yr.height);
        return this._drawWithFitAndMipmapping(ar, er, {
          fit: yr.fit,
          rotation: yr.rotation,
          flip: yr.flip,
          crop: yr.crop,
          targetIsFresh: vr,
          fillBlack: "discard" === yr.alpha
        }), new qr(ar, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(rr) {
        if (![0, 90, 180, 270].includes(rr)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = rr
      }
      setFlip(rr) {
        if ("boolean" !== typeof rr) throw new TypeError("newFlip must be a boolean.");
        this.flip = rr
      }
      setTimestamp(rr) {
        if (!Number.isFinite(rr)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = rr
      }
      setDuration(rr) {
        if (!Number.isFinite(rr) || rr < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = rr
      }
      setEncodeOptions(rr) {
        if (!rr || "object" !== typeof rr) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = rr
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Br = [],
      ar = [];
    let er = 0;
    const Zr = (rr, Lr) => {
      for (const pr of ar)
        if (pr.canvas.width === rr && pr.canvas.height === Lr) return pr.age = er++, {
          canvas: pr.canvas,
          context: pr.context,
          isNew: !1
        };
      let tr;
      if ("undefined" !== typeof OffscreenCanvas) tr = new OffscreenCanvas(rr, Lr);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        tr = document.createElement("canvas"), tr.width = rr, tr.height = Lr
      }
      const sr = tr.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!sr) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return ar.length >= 3 && ar.splice((0, pr.J)(ar, (rr => rr.age)), 1), ar.push({
        canvas: tr,
        context: sr,
        age: er++
      }), {
        canvas: tr,
        context: sr,
        isNew: !0
      }
    };
    class vr {
      constructor(rr) {
        if (void 0 !== rr) {
          if (!rr || "object" !== typeof rr) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Lr = Object.keys(pr.h);
          if (null != rr.primaries && !Lr.includes(rr.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Lr.join(", ")}.`);
          const tr = Object.keys(pr.z);
          if (null != rr.transfer && !tr.includes(rr.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${tr.join(", ")}.`);
          const sr = Object.keys(pr.r);
          if (null != rr.matrix && !sr.includes(rr.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${sr.join(", ")}.`);
          if (null != rr.fullRange && "boolean" !== typeof rr.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = rr?.primaries ?? null, this.transfer = rr?.transfer ?? null, this.matrix = rr?.matrix ?? null, this.fullRange = rr?.fullRange ?? null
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
    const wr = rr => "undefined" !== typeof VideoFrame && rr instanceof VideoFrame,
      xr = (rr, Lr, tr) => {
        const sr = Math.min(rr.left, Lr),
          Kr = Math.min(rr.top, tr),
          Cr = Math.min(rr.width, Lr - sr),
          br = Math.min(rr.height, tr - Kr);
        return (0, pr.P)(Cr >= 0), (0, pr.P)(br >= 0), {
          left: sr,
          top: Kr,
          width: Cr,
          height: br
        }
      },
      jr = (rr, Lr) => {
        if (!rr || "object" !== typeof rr) throw new TypeError(Lr + "crop, when provided, must be an object.");
        if (!Number.isInteger(rr.left) || rr.left < 0) throw new TypeError(Lr + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(rr.top) || rr.top < 0) throw new TypeError(Lr + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(rr.width) || rr.width < 0) throw new TypeError(Lr + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(rr.height) || rr.height < 0) throw new TypeError(Lr + "crop.height must be a non-negative integer.")
      },
      gr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.colorSpace && !["display-p3", "srgb"].includes(rr.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== rr.format && "string" !== typeof rr.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== rr.layout) {
          if (!Array.isArray(rr.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Lr of rr.layout) {
            if (!Lr || "object" !== typeof Lr) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Lr.offset) || Lr.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Lr.stride) || Lr.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== rr.rect) {
          if (!rr.rect || "object" !== typeof rr.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== rr.rect.x && (!Number.isInteger(rr.rect.x) || rr.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== rr.rect.y && (!Number.isInteger(rr.rect.y) || rr.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== rr.rect.width && (!Number.isInteger(rr.rect.width) || rr.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== rr.rect.height && (!Number.isInteger(rr.rect.height) || rr.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      cr = (rr, Lr, tr) => {
        const pr = lr(rr),
          sr = [];
        let Kr = 0;
        for (const Cr of pr) {
          const rr = Math.ceil(Lr / Cr.widthDivisor),
            pr = Math.ceil(tr / Cr.heightDivisor),
            br = rr * Cr.sampleBytes,
            kr = br * pr;
          sr.push({
            offset: Kr,
            stride: br
          }), Kr += kr
        }
        return sr
      },
      lr = rr => {
        const Lr = (rr, Lr, tr, pr, sr) => {
          const Kr = [{
            sampleBytes: rr,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Lr,
            widthDivisor: tr,
            heightDivisor: pr
          }, {
            sampleBytes: Lr,
            widthDivisor: tr,
            heightDivisor: pr
          }];
          return sr && Kr.push({
            sampleBytes: rr,
            widthDivisor: 1,
            heightDivisor: 1
          }), Kr
        };
        switch (rr) {
          case "I420":
            return Lr(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Lr(2, 2, 2, 2, !1);
          case "I420A":
            return Lr(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Lr(2, 2, 2, 2, !0);
          case "I422":
            return Lr(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Lr(2, 2, 2, 1, !1);
          case "I422A":
            return Lr(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Lr(2, 2, 2, 1, !0);
          case "I444":
            return Lr(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Lr(2, 2, 1, 1, !1);
          case "I444A":
            return Lr(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Lr(2, 2, 1, 1, !0);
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
            (0, pr.M)(rr), (0, pr.P)(!1)
        }
      },
      fr = (rr, Lr) => {
        const tr = {
            left: 0,
            top: 0,
            width: rr.codedWidth,
            height: rr.codedHeight
          },
          pr = Lr.rect,
          sr = ur(tr, pr, rr.codedWidth, rr.codedHeight, rr.format),
          Kr = Lr.layout;
        let Cr;
        if (Lr.format && Lr.format !== rr.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Lr.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Cr = Lr.format
        } else Cr = rr.format;
        return Er(sr, Cr, Kr)
      },
      ur = (rr, Lr, tr, pr, sr) => {
        const Kr = {
          ...rr
        };
        if (void 0 !== Lr) {
          if (0 === Lr.width || 0 === Lr.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Lr.x || 0) + (Lr.width || 0) > tr) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Lr.y || 0) + (Lr.height || 0) > pr) throw new TypeError("visibleRect exceeds codedHeight.");
          Kr.x = Lr.x || 0, Kr.y = Lr.y || 0, Kr.width = Lr.width || 0, Kr.height = Lr.height || 0
        }
        if (!Hr(sr, Kr)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Kr
      },
      Hr = (rr, Lr) => {
        if (null === rr) return !0;
        const tr = lr(rr);
        for (let pr = 0; pr < tr.length; pr++) {
          const rr = tr[pr],
            sr = rr.widthDivisor,
            Kr = rr.heightDivisor;
          if ((Lr.x || 0) % sr !== 0) return !1;
          if ((Lr.y || 0) % Kr !== 0) return !1
        }
        return !0
      },
      Er = (rr, Lr, tr) => {
        const pr = lr(Lr),
          sr = pr.length;
        if (void 0 !== tr && tr.length !== sr) throw new TypeError(`Layout must have ${sr} planes.`);
        let Kr = 0;
        const Cr = [],
          br = [];
        for (let kr = 0; kr < sr; kr++) {
          const Lr = pr[kr],
            sr = Lr.sampleBytes,
            Sr = Lr.widthDivisor,
            Rr = Lr.heightDivisor,
            Nr = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Nr.sourceTop = Math.ceil(Math.trunc(rr.y || 0) / Rr), Nr.sourceHeight = Math.ceil(Math.trunc(rr.height || 0) / Rr), Nr.sourceLeftBytes = Math.floor(Math.trunc(rr.x || 0) / Sr) * sr, Nr.sourceWidthBytes = Math.floor(Math.trunc(rr.width || 0) / Sr) * sr, void 0 !== tr) {
            const rr = tr[kr];
            if (rr.stride < Nr.sourceWidthBytes) throw new TypeError(`Stride for plane ${kr} is too small.`);
            Nr.destinationOffset = rr.offset, Nr.destinationStride = rr.stride
          } else Nr.destinationOffset = Kr, Nr.destinationStride = Nr.sourceWidthBytes;
          const yr = Nr.destinationStride * Nr.sourceHeight + Nr.destinationOffset;
          if (yr > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          br.push(yr), Kr = Math.max(Kr, yr);
          for (let rr = 0; rr < kr; rr++) {
            const Lr = Cr[rr];
            if (!(br[kr] <= Lr.destinationOffset || br[rr] <= Nr.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Cr.push(Nr)
        }
        return {
          allocationSize: Kr,
          computedLayouts: Cr
        }
      },
      Yr = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Fr {
      constructor() {
        this._referenceCount = 0
      }
    }
    class ir {
      get microsecondTimestamp() {
        return Math.trunc(pr.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pr.w * this.duration)
      }
      constructor(rr) {
        if (this._closed = !1, Wr(rr)) {
          if (null === rr.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = rr, this.format = rr.format, this.sampleRate = rr.sampleRate, this.numberOfFrames = rr.numberOfFrames, this.numberOfChannels = rr.numberOfChannels, this.timestamp = rr.timestamp / 1e6, this.duration = rr.numberOfFrames / rr.sampleRate
        } else if (rr instanceof Fr) {
          if (this._data = rr, rr._referenceCount++, this.format = rr.getFormat(), !Yr.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = rr.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = rr.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = rr.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = rr.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!rr || "object" !== typeof rr) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Yr.has(rr.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(rr.sampleRate) || rr.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(rr.numberOfChannels) || 0 === rr.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(rr?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Lr = rr.data.byteLength / (nr(rr.format) * rr.numberOfChannels);
          if (!Number.isInteger(Lr)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let tr;
          if (this.format = rr.format, this.sampleRate = rr.sampleRate, this.numberOfFrames = Lr, this.numberOfChannels = rr.numberOfChannels, this.timestamp = rr.timestamp, this.duration = Lr / rr.sampleRate, rr.data instanceof ArrayBuffer) tr = new Uint8Array(rr.data);
          else {
            if (!ArrayBuffer.isView(rr.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            tr = new Uint8Array(rr.data.buffer, rr.data.byteOffset, rr.data.byteLength)
          }
          const pr = this.numberOfFrames * this.numberOfChannels * nr(this.format);
          if (tr.byteLength < pr) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = tr
        }
        Sr?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(rr) {
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (!Number.isInteger(rr.planeIndex) || rr.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== rr.format && !Yr.has(rr.format)) throw new TypeError("Invalid format.");
        if (void 0 !== rr.frameOffset && (!Number.isInteger(rr.frameOffset) || rr.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== rr.frameCount && (!Number.isInteger(rr.frameCount) || rr.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Lr = rr.format ?? this.format,
          tr = rr.frameOffset ?? 0;
        if (tr >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const pr = void 0 !== rr.frameCount ? rr.frameCount : this.numberOfFrames - tr;
        if (pr > this.numberOfFrames - tr) throw new RangeError("frameCount out of range");
        const sr = nr(Lr),
          Kr = Dr(Lr);
        if (Kr && rr.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Kr && 0 !== rr.planeIndex) throw new RangeError("planeIndex out of range");
        return (Kr ? pr : pr * this.numberOfChannels) * sr
      }
      copyTo(rr, Lr) {
        if (!(0, pr.Bb)(rr)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Lr || "object" !== typeof Lr) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Lr.planeIndex) || Lr.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Lr.format && !Yr.has(Lr.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Lr.frameOffset && (!Number.isInteger(Lr.frameOffset) || Lr.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Lr.frameCount && (!Number.isInteger(Lr.frameCount) || Lr.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: tr,
          frameCount: sr,
          frameOffset: Kr
        } = Lr;
        let {
          planeIndex: Cr
        } = Lr, br = this.format;
        const kr = tr ?? this.format;
        if (!kr) throw new Error("Destination format not determined");
        const Sr = this.numberOfFrames,
          Rr = this.numberOfChannels,
          Nr = Kr ?? 0;
        if (Nr >= Sr) throw new RangeError("frameOffset out of range");
        const yr = void 0 !== sr ? sr : Sr - Nr;
        if (yr > Sr - Nr) throw new RangeError("frameCount out of range");
        const qr = nr(kr),
          Br = Dr(kr);
        if (Br && Cr >= Rr) throw new RangeError("planeIndex out of range");
        if (!Br && 0 !== Cr) throw new RangeError("planeIndex out of range");
        const ar = (Br ? yr : yr * Rr) * qr;
        if (rr.byteLength < ar) throw new RangeError("Destination buffer is too small");
        const er = (0, pr.nd)(rr),
          Zr = Jr(kr);
        if (Wr(this._data)) {
          if ((0, pr.bc)() && Rr > 2 && kr !== br) return void or(this._data, er, br, kr, Rr, Cr, Nr, yr);
          try {
            return void this._data.copyTo(rr, {
              planeIndex: Cr,
              frameOffset: Nr,
              frameCount: yr,
              format: kr
            })
          } catch (cr) {
            if ("f32-planar" === kr) throw cr;
            br = "f32-planar"
          }
        }
        const vr = Tr(br),
          wr = nr(br),
          xr = Dr(br);
        let jr;
        if (this._data instanceof Fr) {
          const rr = rr => {
            const Lr = this._data.getDataPlane(rr);
            if (!(Lr instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const tr = Sr * wr * (xr ? 1 : Rr);
            if (Lr.byteLength !== tr) throw new TypeError(`Data plane ${rr} has invalid size. Expected exactly ${tr} bytes, got ${Lr.byteLength} bytes.`);
            return Lr
          };
          if (xr)
            if (Br) jr = rr(Cr), Cr = 0;
            else {
              jr = new Uint8Array(Sr * wr * Rr);
              for (let Lr = 0; Lr < Rr; Lr++) {
                const tr = rr(Lr);
                jr.set(tr, Lr * Sr * wr)
              }
            }
          else jr = rr(0)
        } else if (this._data instanceof Uint8Array) jr = this._data;
        else if ((0, pr.P)("f32-planar" === br), Br) jr = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Cr
        })), this._data.copyTo(jr, {
          format: "f32-planar",
          planeIndex: Cr
        }), Cr = 0;
        else {
          jr = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Rr);
          for (let rr = 0; rr < Rr; rr++) this._data.copyTo(jr.subarray(rr * Sr * wr, (rr + 1) * Sr * wr), {
            format: "f32-planar",
            planeIndex: rr
          })
        }
        const gr = (0, pr.nd)(jr);
        for (let pr = 0; pr < yr; pr++)
          if (Br) {
            let rr;
            rr = xr ? (Cr * Sr + (pr + Nr)) * wr : ((pr + Nr) * Rr + Cr) * wr;
            Zr(er, pr * qr, vr(gr, rr))
          } else
            for (let rr = 0; rr < Rr; rr++) {
              let Lr;
              Lr = xr ? (rr * Sr + (pr + Nr)) * wr : ((pr + Nr) * Rr + rr) * wr;
              Zr(er, (pr * Rr + rr) * qr, vr(gr, Lr))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Fr) {
          const rr = new ir(this._data);
          return rr.setTimestamp(this.timestamp), rr
        }
        if (Wr(this._data)) {
          const rr = new ir(this._data.clone());
          return rr.setTimestamp(this.timestamp), rr
        }
        return new ir({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(rr) || rr < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Lr) || Lr < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (rr > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Lr > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Lr < rr) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const tr = Lr - rr,
          pr = nr(this.format);
        let sr;
        if (Dr(this.format)) {
          const Lr = tr * pr;
          if (sr = new Uint8Array(Lr * this.numberOfChannels), tr > 0)
            for (let pr = 0; pr < this.numberOfChannels; pr++) this.copyTo(sr.subarray(pr * Lr, (pr + 1) * Lr), {
              planeIndex: pr,
              format: this.format,
              frameOffset: rr,
              frameCount: tr
            })
        } else sr = new Uint8Array(tr * this.numberOfChannels * pr), tr > 0 && this.copyTo(sr, {
          planeIndex: 0,
          format: this.format,
          frameOffset: rr,
          frameCount: tr
        });
        return new ir({
          data: sr,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + rr / this.sampleRate
        })
      }
      close() {
        this._closed || (Sr?.unregister(this), this._data instanceof Fr ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Wr(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Fr ? this._createAudioDataFromData() : Wr(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Dr(this.format)) {
          const rr = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Lr = new ArrayBuffer(rr * this.numberOfChannels);
          for (let tr = 0; tr < this.numberOfChannels; tr++) this.copyTo(new Uint8Array(Lr, tr * rr, rr), {
            planeIndex: tr,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Lr
          })
        } {
          const rr = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(rr, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: rr
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const rr = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Lr = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let tr = 0; tr < this.numberOfChannels; tr++) this.copyTo(Lr, {
          planeIndex: tr,
          format: "f32-planar"
        }), rr.copyToChannel(Lr, tr);
        return rr
      }
      setTimestamp(rr) {
        if (!Number.isFinite(rr)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = rr
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(rr, Lr) {
        if (!(rr instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const tr = rr.numberOfChannels,
          pr = rr.sampleRate,
          sr = rr.length,
          Kr = Math.floor(24e4 / tr);
        let Cr = 0,
          br = sr;
        for (; br > 0;) {
          const sr = Math.min(Kr, br),
            kr = new Float32Array(tr * sr);
          for (let Lr = 0; Lr < tr; Lr++) rr.copyFromChannel(kr.subarray(Lr * sr, (Lr + 1) * sr), Lr, Cr);
          yield new ir({
            format: "f32-planar",
            sampleRate: pr,
            numberOfFrames: sr,
            numberOfChannels: tr,
            timestamp: Lr + Cr / pr,
            data: kr
          }), Cr += sr, br -= sr
        }
      }
      static fromAudioBuffer(rr, Lr) {
        if (!(rr instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const tr = rr.numberOfChannels,
          pr = rr.sampleRate,
          sr = rr.length,
          Kr = Math.floor(24e4 / tr);
        let Cr = 0,
          br = sr;
        const kr = [];
        for (; br > 0;) {
          const sr = Math.min(Kr, br),
            Sr = new Float32Array(tr * sr);
          for (let Lr = 0; Lr < tr; Lr++) rr.copyFromChannel(Sr.subarray(Lr * sr, (Lr + 1) * sr), Lr, Cr);
          const Rr = new ir({
            format: "f32-planar",
            sampleRate: pr,
            numberOfFrames: sr,
            numberOfChannels: tr,
            timestamp: Lr + Cr / pr,
            data: Sr
          });
          kr.push(Rr), Cr += sr, br -= sr
        }
        return kr
      }
    }
    const nr = rr => {
        switch (rr) {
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
      Dr = rr => {
        switch (rr) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Tr = rr => {
        switch (rr) {
          case "u8":
          case "u8-planar":
            return (rr, Lr) => (rr.getUint8(Lr) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (rr, Lr) => rr.getInt16(Lr, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (rr, Lr) => rr.getInt32(Lr, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (rr, Lr) => rr.getFloat32(Lr, !0)
        }
      },
      Jr = rr => {
        switch (rr) {
          case "u8":
          case "u8-planar":
            return (rr, Lr, tr) => rr.setUint8(Lr, (0, pr.$)(Math.round(128 * tr) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (rr, Lr, tr) => rr.setInt16(Lr, (0, pr.$)(Math.round(32768 * tr), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (rr, Lr, tr) => rr.setInt32(Lr, (0, pr.$)(Math.round(2147483648 * tr), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (rr, Lr, tr) => rr.setFloat32(Lr, tr, !0)
        }
      },
      Wr = rr => "undefined" !== typeof AudioData && rr instanceof AudioData,
      Pr = rr => {
        switch (rr) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return rr
        }
      },
      or = (rr, Lr, tr, sr, Kr, Cr, br, kr) => {
        const Sr = Tr(tr),
          Rr = Jr(sr),
          Nr = nr(tr),
          yr = nr(sr),
          qr = Dr(tr);
        if (Dr(sr))
          if (qr) {
            const sr = new ArrayBuffer(kr * Nr),
              Kr = (0, pr.nd)(sr);
            rr.copyTo(sr, {
              planeIndex: Cr,
              frameOffset: br,
              frameCount: kr,
              format: tr
            });
            for (let rr = 0; rr < kr; rr++) {
              Rr(Lr, rr * yr, Sr(Kr, rr * Nr))
            }
          } else {
            const sr = new ArrayBuffer(kr * Kr * Nr),
              qr = (0, pr.nd)(sr);
            rr.copyTo(sr, {
              planeIndex: 0,
              frameOffset: br,
              frameCount: kr,
              format: tr
            });
            for (let rr = 0; rr < kr; rr++) {
              Rr(Lr, rr * yr, Sr(qr, (rr * Kr + Cr) * Nr))
            }
          }
        else if (qr) {
          const sr = new ArrayBuffer(kr * Nr),
            Cr = (0, pr.nd)(sr);
          for (let pr = 0; pr < Kr; pr++) {
            rr.copyTo(sr, {
              planeIndex: pr,
              frameOffset: br,
              frameCount: kr,
              format: tr
            });
            for (let rr = 0; rr < kr; rr++) {
              Rr(Lr, (rr * Kr + pr) * yr, Sr(Cr, rr * Nr))
            }
          }
        } else {
          const sr = new ArrayBuffer(kr * Kr * Nr),
            Cr = (0, pr.nd)(sr);
          rr.copyTo(sr, {
            planeIndex: 0,
            frameOffset: br,
            frameCount: kr,
            format: tr
          });
          for (let rr = 0; rr < kr; rr++)
            for (let tr = 0; tr < Kr; tr++) {
              const pr = rr * Kr + tr;
              Rr(Lr, pr * yr, Sr(Cr, pr * Nr))
            }
        }
      },
      Or = (rr, Lr) => {
        const tr = rr.allocationSize({
            format: Lr,
            planeIndex: 0
          }),
          pr = new ArrayBuffer(tr);
        return rr.copyTo(pr, {
          format: Lr,
          planeIndex: 0
        }), new ir({
          data: pr,
          format: Lr,
          numberOfChannels: rr.numberOfChannels,
          sampleRate: rr.sampleRate,
          timestamp: rr.timestamp,
          duration: rr.duration
        })
      }
  },
  42407: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      g: () => Sr,
      k: () => Kr,
      n: () => kr
    });
    const pr = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      sr = /^WEBVTT(.|\n)*?\n{2}/,
      Kr = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Cr {
      constructor(rr) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = rr
      }
      parse(rr) {
        let Lr;
        if (rr = rr.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), pr.lastIndex = 0, !this.preambleText) {
          if (!sr.test(rr)) throw new Error("WebVTT preamble incorrect.");
          Lr = pr.exec(rr);
          const tr = rr.slice(0, Lr?.index ?? rr.length).trimEnd();
          if (!tr) throw new Error("No WebVTT preamble provided.");
          this.preambleText = tr, Lr && (rr = rr.slice(Lr.index), pr.lastIndex = 0)
        }
        for (; Lr = pr.exec(rr);) {
          const tr = rr.slice(0, Lr.index),
            sr = Lr[1],
            Kr = Lr.index + Lr[0].length,
            Cr = rr.indexOf("\n", Kr) + 1,
            br = rr.slice(Kr, Cr).trim();
          let Sr = rr.indexOf("\n\n", Kr); - 1 === Sr && (Sr = rr.length);
          const Rr = kr(Lr[2]),
            Nr = kr(Lr[3]) - Rr,
            yr = rr.slice(Cr, Sr).trim();
          rr = rr.slice(Sr).trimStart(), pr.lastIndex = 0;
          const qr = {
              timestamp: Rr / 1e3,
              duration: Nr / 1e3,
              text: yr,
              identifier: sr,
              settings: br,
              notes: tr
            },
            Br = {};
          this.preambleEmitted || (Br.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(qr, Br)
        }
      }
    }
    const br = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      kr = rr => {
        const Lr = br.exec(rr);
        if (!Lr) throw new Error("Expected match.");
        return 36e5 * Number(Lr[1] || "0") + 6e4 * Number(Lr[2]) + 1e3 * Number(Lr[3]) + Number(Lr[4])
      },
      Sr = rr => {
        const Lr = Math.floor(rr / 36e5),
          tr = Math.floor(rr % 36e5 / 6e4),
          pr = Math.floor(rr % 6e4 / 1e3),
          sr = rr % 1e3;
        return Lr.toString().padStart(2, "0") + ":" + tr.toString().padStart(2, "0") + ":" + pr.toString().padStart(2, "0") + "." + sr.toString().padStart(3, "0")
      }
  },
  42413: (rr, Lr, tr) => {
    var pr;
    tr.d(Lr, {
      e: () => Sr,
      i: () => Rr,
      j: () => yr,
      l: () => Cr
    });
    var sr = tr(42416),
      Kr = tr(42347);
    "undefined" !== typeof(pr || (pr = tr.t(sr, 2))) && (pr || (pr = tr.t(sr, 2)));
    class Cr extends Kr.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(rr) {
        !1 !== this._monotonicity && (this._monotonicity = rr)
      }
      _dispatchWrite(rr, Lr) {
        this.onwrite?.(rr, Lr), this._emit("write", {
          start: rr,
          end: Lr
        })
      }
      slice(rr) {
        if (!Number.isInteger(rr) || rr < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Nr(this, rr)
      }
    }
    const br = 65536,
      kr = 2 ** 32;
    class Sr extends Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !rr || "object" !== typeof rr) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== rr.onFinalize && "function" !== typeof rr.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = rr, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(br, {
            maxByteLength: kr
          })
        } catch {
          this._buffer = new ArrayBuffer(br), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(br);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(rr) {
        let Lr = this._buffer.byteLength;
        for (; Lr < rr;) Lr *= 2;
        if (Lr !== this._buffer.byteLength) {
          if (Lr > kr) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Lr);
          else {
            const rr = new ArrayBuffer(Lr),
              tr = new Uint8Array(rr);
            tr.set(this._bytes, 0), this._buffer = rr, this._bytes = tr
          }
        }
      }
      _start() {}
      _write(rr, Lr) {
        this._ensureSize(Lr + rr.byteLength), this._bytes.set(rr, Lr), this._maxPos = Math.max(this._maxPos, Lr + rr.byteLength), this._dispatchWrite(Lr, Lr + rr.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(rr, Lr) {
        return this._bytes.slice(rr, Lr)
      }
    }
    class Rr extends Cr {
      _start() {}
      _write(rr, Lr) {
        this._dispatchWrite(Lr, Lr + rr.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Nr extends Cr {
      constructor(rr, Lr) {
        super(), this._baseTarget = rr, this._offset = Lr
      }
      _start() {}
      _write(rr, Lr) {
        this._baseTarget._write(rr, this._offset + Lr), this._dispatchWrite(Lr, Lr + rr.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(rr) {
        super._setMonotonicity(rr), this._baseTarget._setMonotonicity(rr)
      }
    }
    class yr {
      constructor(rr, Lr) {
        if (this.rootPath = rr, this.getTarget = Lr, "string" !== typeof rr) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Lr) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42404: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    const pr = "Mediabunny v1.61.3"
  },
  42410: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr
    });
    var pr = tr(42347);
    class sr {
      constructor(rr, Lr) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, rr._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = rr, rr._setMonotonicity(Lr), rr._writerAcquired = !0
      }
      start() {
        (0, pr.P)(!this.started), this.target._start(), this.started = !0
      }
      write(rr) {
        (0, pr.P)(this.started && !this.finalized), this.maybeTrackWrites(rr), this.target._write(rr, this.pos), this.pos += rr.byteLength
      }
      seek(rr) {
        this.pos = rr
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, pr.P)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, pr.P)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(rr) {
        if (!this.trackedWrites) return;
        let Lr = this.getPos();
        if (Lr < this.trackedStart) {
          if (Lr + rr.byteLength <= this.trackedStart) return;
          rr = rr.subarray(this.trackedStart - Lr), Lr = 0
        }
        const tr = Lr + rr.byteLength - this.trackedStart;
        let pr = this.trackedWrites.byteLength;
        for (; pr < tr;) pr *= 2;
        if (pr !== this.trackedWrites.byteLength) {
          const rr = new Uint8Array(pr);
          rr.set(this.trackedWrites, 0), this.trackedWrites = rr
        }
        this.trackedWrites.set(rr, Lr - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Lr + rr.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const rr = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, rr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);