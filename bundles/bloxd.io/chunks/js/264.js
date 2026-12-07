/*! For license information please see 0b7cto.264.2ee246d4.chunk.js.LICENSE.txt */
export const id = 264;
export const ids = [264];
export const modules = {
  43596: (xx, px, gx) => {
    function Zx() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Px(xx) {
      return xx instanceof Uint8Array && (!Zx() || !Buffer.isBuffer(xx))
    }

    function Ux(xx) {
      return xx instanceof ArrayBuffer
    }

    function bx(xx) {
      return !!Zx() && Buffer.isBuffer(xx)
    }
    var Fx = gx(43598).e,
      fx = gx(43603).c,
      zx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    px.d = function(xx) {
      if (!Px(xx) && !Ux(xx) && !bx(xx)) throw new TypeError(zx);
      var px = !1,
        gx = !1;
      Px(xx) ? px = !0 : Ux(xx) && (gx = !0, xx = new Uint8Array(xx));
      var Zx, Fx, kx, sx = new fx(xx),
        ax = sx.maxCompressedLength();
      if (px ? (Zx = new Uint8Array(ax), kx = sx.compressToBuffer(Zx)) : gx ? (Zx = new ArrayBuffer(ax), Fx = new Uint8Array(Zx), kx = sx.compressToBuffer(Fx)) : (Zx = Buffer.alloc(ax), kx = sx.compressToBuffer(Zx)), !Zx.slice) {
        var wx = new Uint8Array(Array.prototype.slice.call(Zx, 0, kx));
        if (px) return wx;
        if (gx) return wx.buffer;
        throw new Error("Not implemented")
      }
      return Zx.slice(0, kx)
    }
  },
  43603: (xx, px) => {
    var gx = new Array(15);

    function Zx(xx, px) {
      return 506832829 * xx >>> px
    }

    function Px(xx, px) {
      return xx[px] + (xx[px + 1] << 8) + (xx[px + 2] << 16) + (xx[px + 3] << 24)
    }

    function Ux(xx, px, gx) {
      return xx[px] === xx[gx] && xx[px + 1] === xx[gx + 1] && xx[px + 2] === xx[gx + 2] && xx[px + 3] === xx[gx + 3]
    }

    function bx(xx, px, gx, Zx, Px) {
      return gx <= 60 ? (Zx[Px] = gx - 1 << 2, Px += 1) : gx < 256 ? (Zx[Px] = 240, Zx[Px + 1] = gx - 1, Px += 2) : (Zx[Px] = 244, Zx[Px + 1] = gx - 1 & 255, Zx[Px + 2] = gx - 1 >>> 8, Px += 3),
        function(xx, px, gx, Zx, Px) {
          var Ux;
          for (Ux = 0; Ux < Px; Ux++) gx[Zx + Ux] = xx[px + Ux]
        }(xx, px, Zx, Px, gx), Px + gx
    }

    function Fx(xx, px, gx, Zx) {
      return Zx < 12 && gx < 2048 ? (xx[px] = 1 + (Zx - 4 << 2) + (gx >>> 8 << 5), xx[px + 1] = 255 & gx, px + 2) : (xx[px] = 2 + (Zx - 1 << 2), xx[px + 1] = 255 & gx, xx[px + 2] = gx >>> 8, px + 3)
    }

    function fx(xx, px, gx, Zx) {
      for (; Zx >= 68;) px = Fx(xx, px, gx, 64), Zx -= 64;
      return Zx > 64 && (px = Fx(xx, px, gx, 60), Zx -= 60), Fx(xx, px, gx, Zx)
    }

    function zx(xx, px, Fx, zx, kx) {
      for (var sx = 1; 1 << sx <= Fx && sx <= 14;) sx += 1;
      var ax = 32 - (sx -= 1);
      "undefined" === typeof gx[sx] && (gx[sx] = new Uint16Array(1 << sx));
      var wx, Nx = gx[sx];
      for (wx = 0; wx < Nx.length; wx++) Nx[wx] = 0;
      var lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx = px + Fx,
        Tx = px,
        Cx = px,
        Hx = !0;
      if (Fx >= 15)
        for (lx = Lx - 15, cx = Zx(Px(xx, px += 1), ax); Hx;) {
          Yx = 32, vx = px;
          do {
            if (Ix = cx, qx = Yx >>> 5, Yx += 1, vx = (px = vx) + qx, px > lx) {
              Hx = !1;
              break
            }
            cx = Zx(Px(xx, vx), ax), dx = Tx + Nx[Ix], Nx[Ix] = px - Tx
          } while (!Ux(xx, px, dx));
          if (!Hx) break;
          kx = bx(xx, Cx, px - Cx, zx, kx);
          do {
            for (hx = px, nx = 4; px + nx < Lx && xx[px + nx] === xx[dx + nx];) nx += 1;
            if (px += nx, kx = fx(zx, kx, hx - dx, nx), Cx = px, px >= lx) {
              Hx = !1;
              break
            }
            Nx[Zx(Px(xx, px - 1), ax)] = px - 1 - Tx, dx = Tx + Nx[ox = Zx(Px(xx, px), ax)], Nx[ox] = px - Tx
          } while (Ux(xx, px, dx));
          if (!Hx) break;
          cx = Zx(Px(xx, px += 1), ax)
        }
      return Cx < Lx && (kx = bx(xx, Cx, Lx - Cx, zx, kx)), kx
    }

    function kx(xx) {
      this.array = xx
    }
    kx.prototype.maxCompressedLength = function() {
      var xx = this.array.length;
      return 32 + xx + Math.floor(xx / 6)
    }, kx.prototype.compressToBuffer = function(xx) {
      var px, gx = this.array,
        Zx = gx.length,
        Px = 0,
        Ux = 0;
      for (Ux = function(xx, px, gx) {
          do {
            px[gx] = 127 & xx, (xx >>>= 7) > 0 && (px[gx] += 128), gx += 1
          } while (xx > 0);
          return gx
        }(Zx, xx, Ux); Px < Zx;) Ux = zx(gx, Px, px = Math.min(Zx - Px, 65536), xx, Ux), Px += px;
      return Ux
    }, px.c = kx
  },
  43598: (xx, px) => {
    var gx = [0, 255, 65535, 16777215, 4294967295];

    function Zx(xx, px, gx, Zx, Px) {
      var Ux;
      for (Ux = 0; Ux < Px; Ux++) gx[Zx + Ux] = xx[px + Ux]
    }

    function Px(xx, px, gx, Zx) {
      var Px;
      for (Px = 0; Px < Zx; Px++) xx[px + Px] = xx[px - gx + Px]
    }

    function Ux(xx) {
      this.array = xx, this.pos = 0
    }
    Ux.prototype.readUncompressedLength = function() {
      for (var xx, px, gx = 0, Zx = 0; Zx < 32 && this.pos < this.array.length;) {
        if (xx = this.array[this.pos], this.pos += 1, (px = 127 & xx) << Zx >>> Zx !== px) return -1;
        if (gx |= px << Zx, xx < 128) return gx;
        Zx += 7
      }
      return -1
    }, Ux.prototype.uncompressToBuffer = function(xx) {
      for (var px, Ux, bx, Fx, fx = this.array, zx = fx.length, kx = this.pos, sx = 0; kx < fx.length;)
        if (px = fx[kx], kx += 1, 0 === (3 & px)) {
          if ((Ux = 1 + (px >>> 2)) > 60) {
            if (kx + 3 >= zx) return !1;
            bx = Ux - 60, Ux = 1 + ((Ux = fx[kx] + (fx[kx + 1] << 8) + (fx[kx + 2] << 16) + (fx[kx + 3] << 24)) & gx[bx]), kx += bx
          }
          if (kx + Ux > zx) return !1;
          Zx(fx, kx, xx, sx, Ux), kx += Ux, sx += Ux
        } else {
          switch (3 & px) {
            case 1:
              Ux = 4 + (px >>> 2 & 7), Fx = fx[kx] + (px >>> 5 << 8), kx += 1;
              break;
            case 2:
              if (kx + 1 >= zx) return !1;
              Ux = 1 + (px >>> 2), Fx = fx[kx] + (fx[kx + 1] << 8), kx += 2;
              break;
            case 3:
              if (kx + 3 >= zx) return !1;
              Ux = 1 + (px >>> 2), Fx = fx[kx] + (fx[kx + 1] << 8) + (fx[kx + 2] << 16) + (fx[kx + 3] << 24), kx += 4
          }
          if (0 === Fx || Fx > sx) return !1;
          Px(xx, sx, Fx, Ux), sx += Ux
        } return !0
    }, px.e = Ux
  },
  39163: xx => {
    xx.exports = function(xx, px, gx, Zx) {
      var Px = self || window;
      try {
        try {
          var Ux;
          try {
            Ux = new Px.Blob([xx])
          } catch (zx) {
            (Ux = new(Px.BlobBuilder || Px.WebKitBlobBuilder || Px.MozBlobBuilder || Px.MSBlobBuilder)).append(xx), Ux = Ux.getBlob()
          }
          var bx = Px.URL || Px.webkitURL,
            Fx = bx.createObjectURL(Ux),
            fx = new Px[px](Fx, gx);
          return bx.revokeObjectURL(Fx), fx
        } catch (zx) {
          return new Px[px]("data:application/javascript,".concat(encodeURIComponent(xx)), gx)
        }
      } catch (zx) {
        if (!Zx) throw Error("Inline worker is not supported");
        return new Px[px](Zx, gx)
      }
    }
  },
  43727: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      e: () => Px,
      i: () => zx,
      k: () => wx,
      n: () => bx,
      p: () => Nx
    });
    var Zx = gx(43729);
    const Px = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Ux = [-1, 1, 2, 3, 4, 5, 6, 8],
      bx = xx => {
        if (!xx || xx.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const px = new Zx.d(xx),
          gx = Fx(px),
          {
            frequencyIndex: Px,
            sampleRate: bx
          } = fx(px),
          zx = px.readBits(4);
        let kx = null;
        zx >= 1 && zx <= 7 && (kx = Ux[zx]);
        let sx = gx,
          ax = !1,
          wx = bx;
        if (5 === gx || 29 === gx) ax = 29 === gx, wx = fx(px).sampleRate, sx = Fx(px), 22 === sx && px.skipBits(4);
        else
          for (; px.getBitsLeft() > 15;) {
            const xx = px.pos;
            if (695 === px.readBits(11)) {
              5 === Fx(px) && px.readBits(1) && (wx = fx(px).sampleRate, px.getBitsLeft() > 11 && 1352 === px.readBits(11) && (ax = !!px.readBits(1)));
              break
            }
            px.pos = xx + 1
          }
        return null !== kx && kx > 1 && (ax = !1), {
          objectType: gx,
          coreObjectType: sx,
          frequencyIndex: Px,
          channelConfiguration: zx,
          outputSampleRate: wx,
          outputNumberOfChannels: ax && 1 === kx ? 2 : kx
        }
      },
      Fx = xx => {
        const px = xx.readBits(5);
        return 31 === px ? 32 + xx.readBits(6) : px
      },
      fx = xx => {
        const px = xx.readBits(4);
        return 15 === px ? {
          frequencyIndex: px,
          sampleRate: xx.readBits(24)
        } : {
          frequencyIndex: px,
          sampleRate: px < Px.length ? Px[px] : null
        }
      },
      zx = xx => {
        const px = 5 === xx.objectType || 29 === xx.objectType,
          gx = 29 === xx.objectType,
          Px = px ? xx.outputSampleRate / 2 : xx.outputSampleRate,
          bx = gx ? 1 : xx.outputNumberOfChannels,
          Fx = Ux.indexOf(bx);
        if (-1 === Fx) throw new TypeError(`Unsupported number of channels: ${xx.outputNumberOfChannels}`);
        let fx = 16;
        xx.objectType >= 32 && (fx += 6), 15 === ax(Px) && (fx += 24), px && (fx += 9, 15 === ax(xx.outputSampleRate) && (fx += 24));
        const zx = Math.ceil(fx / 8),
          wx = new Uint8Array(zx),
          Nx = new Zx.d(wx);
        return kx(Nx, xx.objectType), sx(Nx, Px), Nx.writeBits(4, Fx), px && (sx(Nx, xx.outputSampleRate), kx(Nx, 2)), Nx.writeBits(3, 0), wx
      },
      kx = (xx, px) => {
        px < 32 ? xx.writeBits(5, px) : (xx.writeBits(5, 31), xx.writeBits(6, px - 32))
      },
      sx = (xx, px) => {
        const gx = ax(px);
        xx.writeBits(4, gx), 15 === gx && xx.writeBits(24, px)
      },
      ax = xx => {
        const px = Px.indexOf(xx);
        return -1 === px ? 15 : px
      },
      wx = xx => {
        const px = new Uint8Array(7),
          gx = new Zx.d(px),
          {
            coreObjectType: Px,
            frequencyIndex: Ux,
            channelConfiguration: bx
          } = xx,
          Fx = Px - 1;
        return gx.writeBits(12, 4095), gx.writeBits(1, 0), gx.writeBits(2, 0), gx.writeBits(1, 1), gx.writeBits(2, Fx), gx.writeBits(4, Ux), gx.writeBits(1, 0), gx.writeBits(3, bx), gx.writeBits(1, 0), gx.writeBits(1, 0), gx.writeBits(1, 0), gx.writeBits(1, 0), gx.skipBits(13), gx.writeBits(11, 2047), gx.writeBits(2, 0), {
          header: px,
          bitstream: gx
        }
      },
      Nx = (xx, px) => {
        xx.pos = 30, xx.writeBits(13, px)
      }
  },
  43729: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx) {
        this.bytes = xx, this.pos = 0
      }
      seekToByte(xx) {
        this.pos = 8 * xx
      }
      readBit() {
        const xx = Math.floor(this.pos / 8),
          px = this.bytes[xx] ?? 0,
          gx = 7 - (7 & this.pos),
          Zx = (px & 1 << gx) >> gx;
        return this.pos++, Zx
      }
      readBits(xx) {
        if (1 === xx) return this.readBit();
        let px = 0;
        for (let gx = 0; gx < xx; gx++) px <<= 1, px |= this.readBit();
        return px
      }
      writeBits(xx, px) {
        const gx = this.pos + xx;
        for (let Zx = this.pos; Zx < gx; Zx++) {
          const xx = Math.floor(Zx / 8);
          let Px = this.bytes[xx];
          const Ux = 7 - (7 & Zx);
          Px &= ~(1 << Ux), Px |= (px & 1 << gx - Zx - 1) >> gx - Zx - 1 << Ux, this.bytes[xx] = Px
        }
        this.pos = gx
      }
      copyBits(xx, px) {
        let gx = 0;
        for (; gx < xx - 7; gx += 8) this.writeBits(8, px.readBits(8));
        const Zx = xx - gx;
        Zx > 0 && this.writeBits(Zx, px.readBits(Zx))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const xx = this.pos / 8,
          px = this.bytes[xx] ?? 0;
        return this.pos += 8, px
      }
      skipBits(xx) {
        this.pos += xx
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const xx = new Zx(this.bytes);
        return xx.pos = this.pos, xx
      }
    }
  },
  43736: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ax,
      g: () => fx,
      j: () => xp,
      k: () => Ex,
      n: () => zx,
      r: () => Gx,
      u: () => Np,
      w: () => cx,
      y: () => vx,
      B: () => jx,
      C: () => qx,
      D: () => Kx,
      G: () => mx,
      L: () => Mx,
      J: () => dx,
      P: () => Cx,
      R: () => Nx,
      U: () => Tx,
      Y: () => Ox,
      $: () => ax,
      bb: () => wx,
      eb: () => Rx,
      gb: () => sp,
      hb: () => gp,
      jb: () => rx,
      mb: () => Sx,
      qb: () => ix,
      rb: () => Yx,
      vb: () => Qx
    });
    var Zx = gx(43734),
      Px = gx(43713),
      Ux = gx(43744);
    const bx = [48e3, 44100, 32e3],
      Fx = [24e3, 22050, 16e3];
    var fx, zx, kx = gx(43729),
      sx = gx(43750);
    ! function(xx) {
      xx[xx.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", xx[xx.SLICE_DPA = 2] = "SLICE_DPA", xx[xx.SLICE_DPB = 3] = "SLICE_DPB", xx[xx.SLICE_DPC = 4] = "SLICE_DPC", xx[xx.IDR = 5] = "IDR", xx[xx.SEI = 6] = "SEI", xx[xx.SPS = 7] = "SPS", xx[xx.PPS = 8] = "PPS", xx[xx.AUD = 9] = "AUD", xx[xx.SPS_EXT = 13] = "SPS_EXT"
    }(fx || (fx = {})),
    function(xx) {
      xx[xx.RASL_N = 8] = "RASL_N", xx[xx.RASL_R = 9] = "RASL_R", xx[xx.BLA_W_LP = 16] = "BLA_W_LP", xx[xx.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", xx[xx.VPS_NUT = 32] = "VPS_NUT", xx[xx.SPS_NUT = 33] = "SPS_NUT", xx[xx.PPS_NUT = 34] = "PPS_NUT", xx[xx.AUD_NUT = 35] = "AUD_NUT", xx[xx.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", xx[xx.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(zx || (zx = {}));
    const ax = function*(xx) {
        let px = 0,
          gx = -1;
        for (; px < xx.length - 2;) {
          const Zx = xx.indexOf(0, px);
          if (-1 === Zx || Zx >= xx.length - 2) break;
          px = Zx;
          let Px = 0;
          px + 3 < xx.length && 0 === xx[px + 1] && 0 === xx[px + 2] && 1 === xx[px + 3] ? Px = 4 : 0 === xx[px + 1] && 1 === xx[px + 2] && (Px = 3), 0 !== Px ? (-1 !== gx && px > gx && (yield {
            offset: gx,
            length: px - gx
          }), gx = px + Px, px = gx) : px++
        } - 1 !== gx && gx < xx.length && (yield {
          offset: gx,
          length: xx.length - gx
        })
      },
      wx = function*(xx, px) {
        let gx = 0;
        const Zx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
        for (; gx + px <= xx.length;) {
          let xx;
          1 === px ? xx = Zx.getUint8(gx) : 2 === px ? xx = Zx.getUint16(gx, !1) : 3 === px ? xx = (0, Px.qb)(Zx, gx, !1) : ((0, Px.F)(4 === px), xx = Zx.getUint32(gx, !1)), gx += px, yield {
            offset: gx,
            length: xx
          }, gx += xx
        }
      },
      Nx = xx => 31 & xx,
      lx = xx => {
        const px = [],
          gx = xx.length;
        for (let Zx = 0; Zx < gx; Zx++) Zx + 2 < gx && 0 === xx[Zx] && 0 === xx[Zx + 1] && 3 === xx[Zx + 2] ? (px.push(0, 0), Zx += 2) : px.push(xx[Zx]);
        return new Uint8Array(px)
      },
      Ix = new Uint8Array([0, 0, 0, 1]),
      cx = xx => {
        const px = xx.reduce(((xx, px) => xx + Ix.byteLength + px.byteLength), 0),
          gx = new Uint8Array(px);
        let Zx = 0;
        for (const Px of xx) gx.set(Ix, Zx), Zx += Ix.byteLength, gx.set(Px, Zx), Zx += Px.byteLength;
        return gx
      },
      vx = (xx, px) => {
        const gx = xx.reduce(((xx, gx) => xx + px + gx.byteLength), 0),
          Zx = new Uint8Array(gx);
        let Ux = 0;
        for (const bx of xx) {
          const xx = new DataView(Zx.buffer, Zx.byteOffset, Zx.byteLength);
          switch (px) {
            case 1:
              xx.setUint8(Ux, bx.byteLength);
              break;
            case 2:
              xx.setUint16(Ux, bx.byteLength, !1);
              break;
            case 3:
              (0, Px.ed)(xx, Ux, bx.byteLength, !1);
              break;
            case 4:
              xx.setUint32(Ux, bx.byteLength, !1)
          }
          Ux += px, Zx.set(bx, Ux), Ux += bx.byteLength
        }
        return Zx
      },
      dx = xx => {
        try {
          const px = [],
            gx = [],
            Zx = [];
          for (const Px of ax(xx)) {
            const Ux = xx.subarray(Px.offset, Px.offset + Px.length),
              bx = Nx(Ux[0]);
            bx === fx.SPS ? px.push(Ux) : bx === fx.PPS ? gx.push(Ux) : bx === fx.SPS_EXT && Zx.push(Ux)
          }
          if (0 === px.length) return null;
          if (0 === gx.length) return null;
          const Ux = px[0],
            bx = nx(Ux);
          (0, Px.F)(null !== bx);
          const Fx = 100 === bx.profileIdc || 110 === bx.profileIdc || 122 === bx.profileIdc || 144 === bx.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: bx.profileIdc,
            profileCompatibility: bx.constraintFlags,
            avcLevelIndication: bx.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: px,
            pictureParameterSets: gx,
            chromaFormat: Fx ? bx.chromaFormatIdc : null,
            bitDepthLumaMinus8: Fx ? bx.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Fx ? bx.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Fx ? Zx : null
          }
        } catch (px) {
          return Ux.e._error("Error building AVC Decoder Configuration Record:", px), null
        }
      },
      Yx = xx => {
        const px = [];
        px.push(xx.configurationVersion), px.push(xx.avcProfileIndication), px.push(xx.profileCompatibility), px.push(xx.avcLevelIndication), px.push(252 | 3 & xx.lengthSizeMinusOne), px.push(224 | 31 & xx.sequenceParameterSets.length);
        for (const gx of xx.sequenceParameterSets) {
          const xx = gx.byteLength;
          px.push(xx >> 8), px.push(255 & xx);
          for (let Zx = 0; Zx < xx; Zx++) px.push(gx[Zx])
        }
        px.push(xx.pictureParameterSets.length);
        for (const gx of xx.pictureParameterSets) {
          const xx = gx.byteLength;
          px.push(xx >> 8), px.push(255 & xx);
          for (let Zx = 0; Zx < xx; Zx++) px.push(gx[Zx])
        }
        if ((100 === xx.avcProfileIndication || 110 === xx.avcProfileIndication || 122 === xx.avcProfileIndication || 144 === xx.avcProfileIndication) && null !== xx.chromaFormat) {
          (0, Px.F)(null !== xx.bitDepthLumaMinus8), (0, Px.F)(null !== xx.bitDepthChromaMinus8), (0, Px.F)(null !== xx.sequenceParameterSetExt), px.push(252 | 3 & xx.chromaFormat), px.push(248 | 7 & xx.bitDepthLumaMinus8), px.push(248 | 7 & xx.bitDepthChromaMinus8), px.push(xx.sequenceParameterSetExt.length);
          for (const gx of xx.sequenceParameterSetExt) {
            const xx = gx.byteLength;
            px.push(xx >> 8), px.push(255 & xx);
            for (let Zx = 0; Zx < xx; Zx++) px.push(gx[Zx])
          }
        }
        return new Uint8Array(px)
      },
      qx = xx => {
        try {
          const px = (0, Px.sd)(xx);
          let gx = 0;
          const Zx = px.getUint8(gx++),
            Ux = px.getUint8(gx++),
            bx = px.getUint8(gx++),
            Fx = px.getUint8(gx++),
            fx = 3 & px.getUint8(gx++),
            zx = 31 & px.getUint8(gx++),
            kx = [];
          for (let Px = 0; Px < zx; Px++) {
            const Zx = px.getUint16(gx, !1);
            gx += 2, kx.push(xx.subarray(gx, gx + Zx)), gx += Zx
          }
          const sx = px.getUint8(gx++),
            ax = [];
          for (let Px = 0; Px < sx; Px++) {
            const Zx = px.getUint16(gx, !1);
            gx += 2, ax.push(xx.subarray(gx, gx + Zx)), gx += Zx
          }
          const wx = {
            configurationVersion: Zx,
            avcProfileIndication: Ux,
            profileCompatibility: bx,
            avcLevelIndication: Fx,
            lengthSizeMinusOne: fx,
            sequenceParameterSets: kx,
            pictureParameterSets: ax,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Ux || 110 === Ux || 122 === Ux || 144 === Ux) && gx + 4 <= xx.length) {
            const Zx = 3 & px.getUint8(gx++),
              Px = 7 & px.getUint8(gx++),
              Ux = 7 & px.getUint8(gx++),
              bx = px.getUint8(gx++);
            wx.chromaFormat = Zx, wx.bitDepthLumaMinus8 = Px, wx.bitDepthChromaMinus8 = Ux;
            const Fx = [];
            for (let fx = 0; fx < bx; fx++) {
              const Zx = px.getUint16(gx, !1);
              gx += 2, Fx.push(xx.subarray(gx, gx + Zx)), gx += Zx
            }
            wx.sequenceParameterSetExt = Fx
          }
          return wx
        } catch (px) {
          return Ux.e._error("Error deserializing AVC Decoder Configuration Record:", px), null
        }
      },
      hx = {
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
      nx = xx => {
        try {
          const px = lx(xx),
            gx = new kx.d(px);
          gx.skipBits(1), gx.skipBits(2);
          if (7 !== gx.readBits(5)) return null;
          const Ux = gx.readAlignedByte(),
            bx = gx.readAlignedByte(),
            Fx = gx.readAlignedByte();
          (0, Px.Ic)(gx);
          let fx = 1,
            zx = 0,
            sx = 0,
            ax = 0;
          if (100 === Ux || 110 === Ux || 122 === Ux || 244 === Ux || 44 === Ux || 83 === Ux || 86 === Ux || 118 === Ux || 128 === Ux) {
            fx = (0, Px.Ic)(gx), 3 === fx && (ax = gx.readBits(1)), zx = (0, Px.Ic)(gx), sx = (0, Px.Ic)(gx), gx.skipBits(1);
            if (gx.readBits(1))
              for (let xx = 0; xx < (3 !== fx ? 8 : 12); xx++) {
                if (gx.readBits(1)) {
                  const px = xx < 6 ? 16 : 64;
                  let Zx = 8,
                    Ux = 8;
                  for (let xx = 0; xx < px; xx++) {
                    if (0 !== Ux) {
                      Ux = (Zx + (0, Px.Mc)(gx) + 256) % 256
                    }
                    Zx = 0 === Ux ? Zx : Ux
                  }
                }
              }
          }(0, Px.Ic)(gx);
          const wx = (0, Px.Ic)(gx);
          if (0 === wx)(0, Px.Ic)(gx);
          else if (1 === wx) {
            gx.skipBits(1), (0, Px.Mc)(gx), (0, Px.Mc)(gx);
            const xx = (0, Px.Ic)(gx);
            for (let px = 0; px < xx; px++)(0, Px.Mc)(gx)
          }(0, Px.Ic)(gx), gx.skipBits(1);
          const Nx = (0, Px.Ic)(gx),
            Ix = (0, Px.Ic)(gx),
            cx = 16 * (Nx + 1),
            vx = 16 * (Ix + 1);
          let dx = cx,
            Yx = vx;
          const qx = gx.readBits(1);
          qx || gx.skipBits(1), gx.skipBits(1);
          if (gx.readBits(1)) {
            const xx = (0, Px.Ic)(gx),
              px = (0, Px.Ic)(gx),
              Zx = (0, Px.Ic)(gx),
              Ux = (0, Px.Ic)(gx);
            let bx, Fx;
            if (0 === (0 === ax ? fx : 0)) bx = 1, Fx = 2 - qx;
            else {
              bx = 3 === fx ? 1 : 2, Fx = (1 === fx ? 2 : 1) * (2 - qx)
            }
            dx -= bx * (xx + px), Yx -= Fx * (Zx + Ux)
          }
          let nx = 2,
            Lx = 2,
            Tx = 2,
            Cx = 0,
            Hx = {
              num: 1,
              den: 1
            },
            Bx = null,
            ex = null,
            Xx = null,
            yx = null;
          const Dx = gx.pos;
          if (gx.readBits(1)) {
            if (gx.readBits(1)) {
              const xx = gx.readBits(8);
              if (255 === xx) Hx = {
                num: gx.readBits(16),
                den: gx.readBits(16)
              };
              else {
                const px = hx[xx];
                px && (Hx = px)
              }
            }
            gx.readBits(1) && gx.skipBits(1);
            if (gx.readBits(1)) {
              gx.skipBits(3), Cx = gx.readBits(1);
              gx.readBits(1) && (nx = gx.readBits(8), Lx = gx.readBits(8), Tx = gx.readBits(8))
            }
            gx.readBits(1) && ((0, Px.Ic)(gx), (0, Px.Ic)(gx));
            gx.readBits(1) && (gx.skipBits(32), gx.skipBits(32), gx.skipBits(1));
            const xx = gx.readBits(1);
            xx && ox(gx);
            const px = gx.readBits(1);
            px && ox(gx), (xx || px) && gx.skipBits(1), gx.skipBits(1), Xx = gx.pos, yx = gx.readBits(1), yx && (gx.skipBits(1), (0, Px.Ic)(gx), (0, Px.Ic)(gx), (0, Px.Ic)(gx), (0, Px.Ic)(gx), Bx = (0, Px.Ic)(gx), ex = (0, Px.Ic)(gx))
          }
          if (null === Bx) {
            (0, Px.F)(null === ex);
            if (44 !== Ux && 86 !== Ux && 100 !== Ux && 110 !== Ux && 122 !== Ux && 244 !== Ux || !(16 & bx)) {
              const xx = Nx + 1,
                px = (2 - qx) * (Ix + 1),
                gx = Zx.f.find((xx => xx.level >= Fx)) ?? (0, Px.mc)(Zx.f),
                Ux = Math.min(Math.floor(gx.maxDpbMbs / (xx * px)), 16);
              Bx = Ux, ex = Ux
            } else Bx = 0, ex = 0
          }
          return (0, Px.F)(null !== ex), {
            emulationUnpreventedBytes: px,
            profileIdc: Ux,
            constraintFlags: bx,
            levelIdc: Fx,
            frameMbsOnlyFlag: qx,
            chromaFormatIdc: fx,
            bitDepthLumaMinus8: zx,
            bitDepthChromaMinus8: sx,
            codedWidth: cx,
            codedHeight: vx,
            displayWidth: dx,
            displayHeight: Yx,
            pixelAspectRatio: Hx,
            colourPrimaries: nx,
            matrixCoefficients: Tx,
            transferCharacteristics: Lx,
            fullRangeFlag: Cx,
            numReorderFrames: Bx,
            maxDecFrameBuffering: ex,
            vuiParametersFlagBitOffset: Dx,
            bitstreamRestrictionFlagBitOffset: Xx,
            bitstreamRestrictionFlag: yx
          }
        } catch (px) {
          return Ux.e._error("Error parsing AVC SPS:", px), null
        }
      },
      ox = xx => {
        const px = (0, Px.Ic)(xx);
        xx.skipBits(4), xx.skipBits(4);
        for (let gx = 0; gx <= px; gx++)(0, Px.Ic)(xx), (0, Px.Ic)(xx), xx.skipBits(1);
        xx.skipBits(5), xx.skipBits(5), xx.skipBits(5), xx.skipBits(5)
      },
      Lx = (xx, px) => {
        if (px.description) {
          const gx = 3 & (0, Px.td)(px.description)[21];
          return wx(xx, gx + 1)
        }
        return ax(xx)
      },
      Tx = xx => xx >> 1 & 63,
      Cx = xx => {
        try {
          const px = [],
            gx = [],
            Zx = [],
            bx = [];
          for (const Px of ax(xx)) {
            const Ux = xx.subarray(Px.offset, Px.offset + Px.length),
              Fx = Tx(Ux[0]);
            Fx === zx.VPS_NUT ? px.push(Ux) : Fx === zx.SPS_NUT ? gx.push(Ux) : Fx === zx.PPS_NUT ? Zx.push(Ux) : Fx !== zx.PREFIX_SEI_NUT && Fx !== zx.SUFFIX_SEI_NUT || bx.push(Ux)
          }
          if (0 === gx.length || 0 === Zx.length) return null;
          const Fx = (xx => {
            try {
              const px = new kx.d(lx(xx));
              px.skipBits(16), px.readBits(4);
              const gx = px.readBits(3),
                Zx = px.readBits(1),
                {
                  general_profile_space: Ux,
                  general_tier_flag: bx,
                  general_profile_idc: Fx,
                  general_profile_compatibility_flags: fx,
                  general_constraint_indicator_flags: zx,
                  general_level_idc: sx
                } = Hx(px, gx);
              (0, Px.Ic)(px);
              const ax = (0, Px.Ic)(px);
              let wx = 0;
              3 === ax && (wx = px.readBits(1));
              const Nx = (0, Px.Ic)(px),
                Ix = (0, Px.Ic)(px);
              let cx = Nx,
                vx = Ix;
              if (px.readBits(1)) {
                const xx = (0, Px.Ic)(px),
                  gx = (0, Px.Ic)(px),
                  Zx = (0, Px.Ic)(px),
                  Ux = (0, Px.Ic)(px);
                let bx = 1,
                  Fx = 1;
                const fx = 0 === wx ? ax : 0;
                1 === fx ? (bx = 2, Fx = 2) : 2 === fx && (bx = 2, Fx = 1), cx -= (xx + gx) * bx, vx -= (Zx + Ux) * Fx
              }
              const dx = (0, Px.Ic)(px),
                Yx = (0, Px.Ic)(px);
              (0, Px.Ic)(px);
              const qx = px.readBits(1);
              let hx = 0;
              for (let xx = qx ? 0 : gx; xx <= gx; xx++)(0, Px.Ic)(px), hx = (0, Px.Ic)(px), (0, Px.Ic)(px);
              (0, Px.Ic)(px), (0, Px.Ic)(px), (0, Px.Ic)(px), (0, Px.Ic)(px), (0, Px.Ic)(px), (0, Px.Ic)(px), px.readBits(1) && px.readBits(1) && Bx(px), px.skipBits(1), px.skipBits(1), px.readBits(1) && (px.skipBits(4), px.skipBits(4), (0, Px.Ic)(px), (0, Px.Ic)(px), px.skipBits(1));
              const nx = (0, Px.Ic)(px);
              if (ex(px, nx), px.readBits(1)) {
                const xx = (0, Px.Ic)(px);
                for (let gx = 0; gx < xx; gx++)(0, Px.Ic)(px), px.skipBits(1)
              }
              px.skipBits(1), px.skipBits(1);
              let ox = 2,
                Lx = 2,
                Tx = 2,
                Cx = 0,
                Xx = 0,
                Dx = {
                  num: 1,
                  den: 1
                };
              if (px.readBits(1)) {
                const xx = yx(px, gx);
                Dx = xx.pixelAspectRatio, ox = xx.colourPrimaries, Lx = xx.transferCharacteristics, Tx = xx.matrixCoefficients, Cx = xx.fullRangeFlag, Xx = xx.minSpatialSegmentationIdc
              }
              return {
                displayWidth: cx,
                displayHeight: vx,
                pixelAspectRatio: Dx,
                colourPrimaries: ox,
                transferCharacteristics: Lx,
                matrixCoefficients: Tx,
                fullRangeFlag: Cx,
                maxDecFrameBuffering: hx + 1,
                spsMaxSubLayersMinus1: gx,
                spsTemporalIdNestingFlag: Zx,
                generalProfileSpace: Ux,
                generalTierFlag: bx,
                generalProfileIdc: Fx,
                generalProfileCompatibilityFlags: fx,
                generalConstraintIndicatorFlags: zx,
                generalLevelIdc: sx,
                chromaFormatIdc: ax,
                bitDepthLumaMinus8: dx,
                bitDepthChromaMinus8: Yx,
                minSpatialSegmentationIdc: Xx
              }
            } catch (px) {
              return Ux.e._error("Error parsing HEVC SPS:", px), null
            }
          })(gx[0]);
          if (!Fx) return null;
          let fx = 0;
          if (Zx.length > 0) {
            const xx = Zx[0],
              px = new kx.d(lx(xx));
            px.skipBits(16), (0, Px.Ic)(px), (0, Px.Ic)(px), px.skipBits(1), px.skipBits(1), px.skipBits(3), px.skipBits(1), px.skipBits(1), (0, Px.Ic)(px), (0, Px.Ic)(px), (0, Px.Mc)(px), px.skipBits(1), px.skipBits(1), px.readBits(1) && (0, Px.Ic)(px), (0, Px.Mc)(px), (0, Px.Mc)(px), px.skipBits(1), px.skipBits(1), px.skipBits(1), px.skipBits(1);
            const gx = px.readBits(1),
              Ux = px.readBits(1);
            fx = gx || Ux ? gx && !Ux ? 2 : !gx && Ux ? 3 : 0 : 0
          }
          const sx = [...px.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zx.VPS_NUT,
            nalUnits: px
          }] : [], ...gx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zx.SPS_NUT,
            nalUnits: gx
          }] : [], ...Zx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zx.PPS_NUT,
            nalUnits: Zx
          }] : [], ...bx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Tx(bx[0][0]),
            nalUnits: bx
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Fx.generalProfileSpace,
            generalTierFlag: Fx.generalTierFlag,
            generalProfileIdc: Fx.generalProfileIdc,
            generalProfileCompatibilityFlags: Fx.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Fx.generalConstraintIndicatorFlags,
            generalLevelIdc: Fx.generalLevelIdc,
            minSpatialSegmentationIdc: Fx.minSpatialSegmentationIdc,
            parallelismType: fx,
            chromaFormatIdc: Fx.chromaFormatIdc,
            bitDepthLumaMinus8: Fx.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Fx.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Fx.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Fx.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: sx
          }
        } catch (px) {
          return Ux.e._error("Error building HEVC Decoder Configuration Record:", px), null
        }
      },
      Hx = (xx, px) => {
        const gx = xx.readBits(2),
          Zx = xx.readBits(1),
          Px = xx.readBits(5);
        let Ux = 0;
        for (let kx = 0; kx < 32; kx++) Ux = Ux << 1 | xx.readBits(1);
        const bx = new Uint8Array(6);
        for (let kx = 0; kx < 6; kx++) bx[kx] = xx.readBits(8);
        const Fx = xx.readBits(8),
          fx = [],
          zx = [];
        for (let kx = 0; kx < px; kx++) fx.push(xx.readBits(1)), zx.push(xx.readBits(1));
        if (px > 0)
          for (let kx = px; kx < 8; kx++) xx.skipBits(2);
        for (let kx = 0; kx < px; kx++) fx[kx] && xx.skipBits(88), zx[kx] && xx.skipBits(8);
        return {
          general_profile_space: gx,
          general_tier_flag: Zx,
          general_profile_idc: Px,
          general_profile_compatibility_flags: Ux,
          general_constraint_indicator_flags: bx,
          general_level_idc: Fx
        }
      },
      Bx = xx => {
        for (let px = 0; px < 4; px++)
          for (let gx = 0; gx < (3 === px ? 2 : 6); gx++) {
            if (xx.readBits(1)) {
              const gx = Math.min(64, 1 << 4 + (px << 1));
              px > 1 && (0, Px.Mc)(xx);
              for (let px = 0; px < gx; px++)(0, Px.Mc)(xx)
            } else(0, Px.Ic)(xx)
          }
      },
      ex = (xx, px) => {
        const gx = [];
        for (let Zx = 0; Zx < px; Zx++) gx[Zx] = Xx(xx, Zx, px, gx)
      },
      Xx = (xx, px, gx, Zx) => {
        let Ux = 0,
          bx = 0,
          Fx = 0;
        if (0 !== px && (bx = xx.readBits(1)), bx) {
          if (px === gx) {
            Fx = px - ((0, Px.Ic)(xx) + 1)
          } else Fx = px - 1;
          xx.readBits(1), (0, Px.Ic)(xx);
          const bx = Zx[Fx] ?? 0;
          for (let px = 0; px <= bx; px++) {
            xx.readBits(1) || xx.readBits(1)
          }
          Ux = Zx[Fx]
        } else {
          const px = (0, Px.Ic)(xx),
            gx = (0, Px.Ic)(xx);
          for (let Zx = 0; Zx < px; Zx++)(0, Px.Ic)(xx), xx.readBits(1);
          for (let Zx = 0; Zx < gx; Zx++)(0, Px.Ic)(xx), xx.readBits(1);
          Ux = px + gx
        }
        return Ux
      },
      yx = (xx, px) => {
        let gx = 2,
          Zx = 2,
          Ux = 2,
          bx = 0,
          Fx = 0,
          fx = {
            num: 1,
            den: 1
          };
        if (xx.readBits(1)) {
          const px = xx.readBits(8);
          if (255 === px) fx = {
            num: xx.readBits(16),
            den: xx.readBits(16)
          };
          else {
            const xx = hx[px];
            xx && (fx = xx)
          }
        }
        return xx.readBits(1) && xx.readBits(1), xx.readBits(1) && (xx.readBits(3), bx = xx.readBits(1), xx.readBits(1) && (gx = xx.readBits(8), Zx = xx.readBits(8), Ux = xx.readBits(8))), xx.readBits(1) && ((0, Px.Ic)(xx), (0, Px.Ic)(xx)), xx.readBits(1), xx.readBits(1), xx.readBits(1), xx.readBits(1) && ((0, Px.Ic)(xx), (0, Px.Ic)(xx), (0, Px.Ic)(xx), (0, Px.Ic)(xx)), xx.readBits(1) && (xx.readBits(32), xx.readBits(32), xx.readBits(1) && (0, Px.Ic)(xx), xx.readBits(1) && Dx(xx, !0, px)), xx.readBits(1) && (xx.readBits(1), xx.readBits(1), xx.readBits(1), Fx = (0, Px.Ic)(xx), (0, Px.Ic)(xx), (0, Px.Ic)(xx), (0, Px.Ic)(xx), (0, Px.Ic)(xx)), {
          pixelAspectRatio: fx,
          colourPrimaries: gx,
          transferCharacteristics: Zx,
          matrixCoefficients: Ux,
          fullRangeFlag: bx,
          minSpatialSegmentationIdc: Fx
        }
      },
      Dx = (xx, px, gx) => {
        let Zx = !1,
          Ux = !1,
          bx = !1;
        px && (Zx = 1 === xx.readBits(1), Ux = 1 === xx.readBits(1), (Zx || Ux) && (bx = 1 === xx.readBits(1), bx && (xx.readBits(8), xx.readBits(5), xx.readBits(1), xx.readBits(5)), xx.readBits(4), xx.readBits(4), bx && xx.readBits(4), xx.readBits(5), xx.readBits(5), xx.readBits(5)));
        for (let Fx = 0; Fx <= gx; Fx++) {
          let px = !0;
          1 === xx.readBits(1) || (px = 1 === xx.readBits(1));
          let gx = !1;
          px ? (0, Px.Ic)(xx) : gx = 1 === xx.readBits(1);
          let Fx = 1;
          if (!gx) {
            Fx = (0, Px.Ic)(xx) + 1
          }
          Zx && Jx(xx, Fx, bx), Ux && Jx(xx, Fx, bx)
        }
      },
      Jx = (xx, px, gx) => {
        for (let Zx = 0; Zx < px; Zx++)(0, Px.Ic)(xx), (0, Px.Ic)(xx), gx && ((0, Px.Ic)(xx), (0, Px.Ic)(xx)), xx.readBits(1)
      },
      Qx = xx => {
        const px = [];
        px.push(xx.configurationVersion), px.push((3 & xx.generalProfileSpace) << 6 | (1 & xx.generalTierFlag) << 5 | 31 & xx.generalProfileIdc), px.push(xx.generalProfileCompatibilityFlags >>> 24 & 255), px.push(xx.generalProfileCompatibilityFlags >>> 16 & 255), px.push(xx.generalProfileCompatibilityFlags >>> 8 & 255), px.push(255 & xx.generalProfileCompatibilityFlags), px.push(...xx.generalConstraintIndicatorFlags), px.push(255 & xx.generalLevelIdc), px.push(240 | xx.minSpatialSegmentationIdc >> 8 & 15), px.push(255 & xx.minSpatialSegmentationIdc), px.push(252 | 3 & xx.parallelismType), px.push(252 | 3 & xx.chromaFormatIdc), px.push(248 | 7 & xx.bitDepthLumaMinus8), px.push(248 | 7 & xx.bitDepthChromaMinus8), px.push(xx.avgFrameRate >> 8 & 255), px.push(255 & xx.avgFrameRate), px.push((3 & xx.constantFrameRate) << 6 | (7 & xx.numTemporalLayers) << 3 | (1 & xx.temporalIdNested) << 2 | 3 & xx.lengthSizeMinusOne), px.push(255 & xx.arrays.length);
        for (const gx of xx.arrays) {
          px.push((1 & gx.arrayCompleteness) << 7 | 63 & gx.nalUnitType), px.push(gx.nalUnits.length >> 8 & 255), px.push(255 & gx.nalUnits.length);
          for (const xx of gx.nalUnits) {
            px.push(xx.length >> 8 & 255), px.push(255 & xx.length);
            for (let gx = 0; gx < xx.length; gx++) px.push(xx[gx])
          }
        }
        return new Uint8Array(px)
      },
      Kx = xx => {
        try {
          const px = (0, Px.sd)(xx);
          let gx = 0;
          const Zx = px.getUint8(gx++),
            Ux = px.getUint8(gx++),
            bx = Ux >> 6 & 3,
            Fx = Ux >> 5 & 1,
            fx = 31 & Ux,
            zx = px.getUint32(gx, !1);
          gx += 4;
          const kx = xx.subarray(gx, gx + 6);
          gx += 6;
          const sx = px.getUint8(gx++),
            ax = (15 & px.getUint8(gx++)) << 8 | px.getUint8(gx++),
            wx = 3 & px.getUint8(gx++),
            Nx = 3 & px.getUint8(gx++),
            lx = 7 & px.getUint8(gx++),
            Ix = 7 & px.getUint8(gx++),
            cx = px.getUint16(gx, !1);
          gx += 2;
          const vx = px.getUint8(gx++),
            dx = vx >> 6 & 3,
            Yx = vx >> 3 & 7,
            qx = vx >> 2 & 1,
            hx = 3 & vx,
            nx = px.getUint8(gx++),
            ox = [];
          for (let Px = 0; Px < nx; Px++) {
            const Zx = px.getUint8(gx++),
              Px = Zx >> 7 & 1,
              Ux = 63 & Zx,
              bx = px.getUint16(gx, !1);
            gx += 2;
            const Fx = [];
            for (let fx = 0; fx < bx; fx++) {
              const Zx = px.getUint16(gx, !1);
              gx += 2, Fx.push(xx.subarray(gx, gx + Zx)), gx += Zx
            }
            ox.push({
              arrayCompleteness: Px,
              nalUnitType: Ux,
              nalUnits: Fx
            })
          }
          return {
            configurationVersion: Zx,
            generalProfileSpace: bx,
            generalTierFlag: Fx,
            generalProfileIdc: fx,
            generalProfileCompatibilityFlags: zx,
            generalConstraintIndicatorFlags: kx,
            generalLevelIdc: sx,
            minSpatialSegmentationIdc: ax,
            parallelismType: wx,
            chromaFormatIdc: Nx,
            bitDepthLumaMinus8: lx,
            bitDepthChromaMinus8: Ix,
            avgFrameRate: cx,
            constantFrameRate: dx,
            numTemporalLayers: Yx,
            temporalIdNested: qx,
            lengthSizeMinusOne: hx,
            arrays: ox
          }
        } catch (px) {
          return Ux.e._error("Error deserializing HEVC Decoder Configuration Record:", px), null
        }
      };
    var Wx;
    ! function(xx) {
      xx[xx.audAllowed = 0] = "audAllowed", xx[xx.beforeFirstVcl = 1] = "beforeFirstVcl", xx[xx.afterFirstVcl = 2] = "afterFirstVcl", xx[xx.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", xx[xx.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Wx || (Wx = {}));
    const tx = {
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
      Ox = xx => {
        const px = new kx.d(xx);
        if (2 !== px.readBits(2)) return null;
        const gx = px.readBits(1),
          Ux = (px.readBits(1) << 1) + gx;
        3 === Ux && px.skipBits(1);
        if (1 === px.readBits(1)) return null;
        if (0 !== px.readBits(1)) return null;
        px.skipBits(2);
        if (4817730 !== px.readBits(24)) return null;
        let bx = 8;
        if (Ux >= 2) {
          bx = px.readBits(1) ? 12 : 10
        }
        const Fx = px.readBits(3);
        let fx = 0,
          zx = 0;
        if (7 !== Fx) {
          if (zx = px.readBits(1), 1 === Ux || 3 === Ux) {
            const xx = px.readBits(1),
              gx = px.readBits(1);
            fx = xx || gx ? xx && !gx ? 2 : 1 : 3, px.skipBits(1)
          } else fx = 1
        } else fx = 3, zx = 1;
        const sx = (px.readBits(16) + 1) * (px.readBits(16) + 1);
        let ax = (0, Px.mc)(Zx.y).level;
        for (const Px of Zx.y)
          if (sx <= Px.maxPictureSize) {
            ax = Px.level;
            break
          } const wx = tx[Fx];
        return {
          profile: Ux,
          level: ax,
          bitDepth: bx,
          chromaSubsampling: fx,
          videoFullRangeFlag: zx,
          colourPrimaries: wx?.colourPrimaries ?? 2,
          transferCharacteristics: wx?.transferCharacteristics ?? 2,
          matrixCoefficients: wx?.matrixCoefficients ?? 2
        }
      },
      Vx = function*(xx) {
        const px = new kx.d(xx),
          gx = () => {
            let xx = 0;
            for (let gx = 0; gx < 8; gx++) {
              const Zx = px.readAlignedByte();
              if (xx += (127 & Zx) * 2 ** (7 * gx), !(128 & Zx)) break;
              if (7 === gx && 128 & Zx) return null
            }
            return xx > 2 ** 32 - 1 ? null : xx
          };
        for (; px.getBitsLeft() >= 8;) {
          px.skipBits(1);
          const Zx = px.readBits(4),
            Ux = px.readBits(1),
            bx = px.readBits(1);
          let Fx;
          if (px.skipBits(1), Ux && px.skipBits(8), bx) {
            const xx = gx();
            if (null === xx) return;
            Fx = xx
          } else Fx = Math.floor(px.getBitsLeft() / 8);
          (0, Px.F)(px.pos % 8 === 0), yield {
            type: Zx,
            data: xx.subarray(px.pos / 8, px.pos / 8 + Fx)
          }, px.skipBits(8 * Fx)
        }
      },
      Mx = xx => {
        for (const {
            type: px,
            data: gx
          }
          of Vx(xx)) {
          if (1 !== px) continue;
          const xx = new kx.d(gx),
            Zx = xx.readBits(3),
            Px = (xx.readBits(1), xx.readBits(1));
          let Ux = 0,
            bx = 0,
            Fx = 0;
          if (Px) Ux = xx.readBits(5);
          else {
            let px = 0;
            if (xx.readBits(1)) {
              xx.skipBits(32), xx.skipBits(32);
              if (xx.readBits(1)) {
                let px = 0;
                for (; px < 32 && !xx.readBits(1);) px++;
                px < 32 && xx.skipBits(px)
              }
              px = xx.readBits(1), px && (Fx = xx.readBits(5), xx.skipBits(32), xx.skipBits(5), xx.skipBits(5))
            }
            const gx = xx.readBits(1),
              Zx = xx.readBits(5);
            for (let Px = 0; Px <= Zx; Px++) {
              xx.skipBits(12);
              const Zx = xx.readBits(5);
              if (0 === Px && (Ux = Zx), Zx > 7) {
                const px = xx.readBits(1);
                0 === Px && (bx = px)
              }
              if (px) {
                if (xx.readBits(1)) {
                  const px = Fx + 1;
                  xx.skipBits(px), xx.skipBits(px), xx.skipBits(1)
                }
              }
              if (gx) {
                xx.readBits(1) && xx.skipBits(4)
              }
            }
          }
          const fx = xx.readBits(4),
            zx = xx.readBits(4),
            sx = fx + 1;
          xx.skipBits(sx);
          const ax = zx + 1;
          xx.skipBits(ax);
          let wx = 0;
          if (wx = Px ? 0 : xx.readBits(1), wx && (xx.skipBits(4), xx.skipBits(3)), xx.skipBits(1), xx.skipBits(1), xx.skipBits(1), !Px) {
            xx.skipBits(1), xx.skipBits(1), xx.skipBits(1), xx.skipBits(1);
            const px = xx.readBits(1);
            px && (xx.skipBits(1), xx.skipBits(1));
            let gx = 0;
            if (gx = xx.readBits(1) ? 2 : xx.readBits(1), gx > 0) {
              xx.readBits(1) || xx.skipBits(1)
            }
            px && xx.skipBits(3)
          }
          xx.skipBits(1), xx.skipBits(1), xx.skipBits(1);
          const Nx = xx.readBits(1);
          let lx = 8;
          if (2 === Zx && Nx) {
            lx = xx.readBits(1) ? 12 : 10
          } else Zx <= 2 && (lx = Nx ? 10 : 8);
          let Ix = 0;
          1 !== Zx && (Ix = xx.readBits(1));
          let cx = 2,
            vx = 2,
            dx = 2;
          xx.readBits(1) && (cx = xx.readBits(8), vx = xx.readBits(8), dx = xx.readBits(8));
          let Yx = 0,
            qx = 1,
            hx = 1,
            nx = 0;
          return Ix ? Yx = xx.readBits(1) : 1 === cx && 13 === vx && 0 === dx ? (Yx = 1, qx = 0, hx = 0) : (Yx = xx.readBits(1), 0 === Zx ? (qx = 1, hx = 1) : 1 === Zx ? (qx = 0, hx = 0) : 12 === lx ? (qx = xx.readBits(1), hx = qx ? xx.readBits(1) : 0) : (qx = 1, hx = 0), qx && hx && (nx = xx.readBits(2))), {
            profile: Zx,
            level: Ux,
            tier: bx,
            bitDepth: lx,
            monochrome: Ix,
            chromaSubsamplingX: qx,
            chromaSubsamplingY: hx,
            chromaSamplePosition: nx,
            videoFullRangeFlag: Yx,
            colourPrimaries: cx,
            transferCharacteristics: vx,
            matrixCoefficients: dx
          }
        }
        return null
      },
      Gx = xx => 2 !== xx.colourPrimaries || 2 !== xx.transferCharacteristics || 2 !== xx.matrixCoefficients,
      Sx = xx => {
        const px = (0, Px.sd)(xx),
          gx = px.getUint8(9),
          Zx = px.getUint16(10, !0),
          Ux = px.getUint32(12, !0),
          bx = px.getInt16(16, !0),
          Fx = px.getUint8(18);
        let fx = null;
        return Fx && (fx = xx.subarray(19, 21 + gx)), {
          outputChannelCount: gx,
          preSkip: Zx,
          inputSampleRate: Ux,
          outputGain: bx,
          channelMappingFamily: Fx,
          channelMappingTable: fx
        }
      },
      ux = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      ix = xx => {
        const px = xx[0] >> 3,
          gx = 3 & xx[0];
        let Zx;
        return Zx = 0 === gx ? 1 : 1 === gx || 2 === gx ? 2 : 63 & xx[1], {
          durationInSamples: ux[px] * Zx
        }
      },
      rx = xx => {
        if (xx.length < 7) throw new Error("Setup header is too short.");
        if (5 !== xx[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...xx.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const px = xx.length,
          gx = new Uint8Array(px);
        for (let kx = 0; kx < px; kx++) gx[kx] = xx[px - 1 - kx];
        const Zx = new kx.d(gx);
        let Px = 0;
        for (; Zx.getBitsLeft() > 97;)
          if (1 === Zx.readBits(1)) {
            Px = Zx.pos;
            break
          } if (0 === Px) throw new Error("Invalid Setup header: framing bit not found.");
        let Ux = 0,
          bx = !1,
          Fx = 0;
        for (; Zx.getBitsLeft() >= 97;) {
          const xx = Zx.pos,
            px = Zx.readBits(8),
            gx = Zx.readBits(16),
            Px = Zx.readBits(16);
          if (px > 63 || 0 !== gx || 0 !== Px) {
            Zx.pos = xx;
            break
          }
          if (Zx.skipBits(1), Ux++, Ux > 64) break;
          Zx.clone().readBits(6) + 1 === Ux && (bx = !0, Fx = Ux)
        }
        if (!bx) throw new Error("Invalid Setup header: mode header not found.");
        if (Fx > 63) throw new Error(`Unsupported mode count: ${Fx}.`);
        const fx = Fx;
        Zx.pos = 0, Zx.skipBits(Px);
        const zx = Array(fx).fill(0);
        for (let kx = fx - 1; kx >= 0; kx--) Zx.skipBits(40), zx[kx] = Zx.readBits(1);
        return {
          modeBlockflags: zx
        }
      },
      mx = (xx, px, gx) => {
        switch (xx) {
          case "avc":
            for (const xx of ((xx, px) => {
                if (px.description) {
                  const gx = 3 & (0, Px.td)(px.description)[4];
                  return wx(xx, gx + 1)
                }
                return ax(xx)
              })(gx, px)) {
              const px = gx[xx.offset],
                Zx = Nx(px);
              if (Zx >= fx.NON_IDR_SLICE && Zx <= fx.SLICE_DPC) return "delta";
              if (Zx === fx.IDR) return "key";
              if (Zx === fx.SEI && !(0, Px.Bb)()) {
                const px = gx.subarray(xx.offset, xx.offset + xx.length),
                  Zx = lx(px);
                let Ux = 1;
                do {
                  let xx = 0;
                  for (;;) {
                    const px = Zx[Ux++];
                    if (void 0 === px) break;
                    if (xx += px, px < 255) break
                  }
                  let px = 0;
                  for (;;) {
                    const xx = Zx[Ux++];
                    if (void 0 === xx) break;
                    if (px += xx, xx < 255) break
                  }
                  if (xx === 6) {
                    const xx = new kx.d(Zx);
                    xx.pos = 8 * Ux;
                    const px = (0, Px.Ic)(xx),
                      gx = xx.readBits(1);
                    if (0 === px && 1 === gx) return "key"
                  }
                  Ux += px
                } while (Ux < Zx.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const xx of Lx(gx, px)) {
              const px = Tx(gx[xx.offset]);
              if (px < zx.BLA_W_LP) return "delta";
              if (px <= zx.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & gx[0]) ? "key" : "delta";
          case "vp9": {
            const xx = new kx.d(gx);
            if (2 !== xx.readBits(2)) return null;
            const px = xx.readBits(1);
            3 === (xx.readBits(1) << 1) + px && xx.skipBits(1);
            if (xx.readBits(1)) return null;
            return 0 === xx.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let xx = !1;
            for (const {
                type: px,
                data: Zx
              }
              of Vx(gx))
              if (1 === px) {
                const px = new kx.d(Zx);
                px.skipBits(4), xx = !!px.readBits(1)
              } else if (3 === px || 6 === px || 7 === px) {
              if (xx) return "key";
              const px = new kx.d(Zx);
              if (px.readBits(1)) return null;
              return 0 === px.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Px.B)(xx), (0, Px.F)(!1)
        }
      };
    var Ex;
    ! function(xx) {
      xx[xx.STREAMINFO = 0] = "STREAMINFO", xx[xx.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", xx[xx.PICTURE = 6] = "PICTURE"
    }(Ex || (Ex = {}));
    const jx = (xx, px, gx) => {
        const Zx = [xx],
          Ux = Px.md.encode(sx.d);
        let bx = new Uint8Array(4 + Ux.length),
          Fx = new DataView(bx.buffer);
        Fx.setUint32(0, Ux.length, !0), bx.set(Ux, 4), Zx.push(bx);
        const fx = [],
          zx = (xx, px) => {
            const gx = `${xx}=${px}`,
              Ux = Px.md.encode(gx);
            bx = new Uint8Array(4 + Ux.length), Fx = new DataView(bx.buffer), Fx.setUint32(0, Ux.length, !0), bx.set(Ux, 4), Zx.push(bx), fx.push(xx)
          };
        for (const {
            key: sx,
            value: lx
          }
          of(0, Px.lc)(px)) switch (sx) {
          case "title":
            zx("TITLE", lx);
            break;
          case "description":
            zx("DESCRIPTION", lx);
            break;
          case "artist":
            zx("ARTIST", lx);
            break;
          case "album":
            zx("ALBUM", lx);
            break;
          case "albumArtist":
            zx("ALBUMARTIST", lx);
            break;
          case "genre":
            zx("GENRE", lx);
            break;
          case "date":
            zx("DATE", lx.toISOString().slice(0, 10));
            break;
          case "comment":
            zx("COMMENT", lx);
            break;
          case "lyrics":
            zx("LYRICS", lx);
            break;
          case "trackNumber":
            zx("TRACKNUMBER", lx.toString());
            break;
          case "tracksTotal":
            zx("TRACKTOTAL", lx.toString());
            break;
          case "discNumber":
            zx("DISCNUMBER", lx.toString());
            break;
          case "discsTotal":
            zx("DISCTOTAL", lx.toString());
            break;
          case "beatsPerMinute":
            zx("BPM", lx.toString());
            break;
          case "images":
            if (!gx) break;
            for (const xx of lx) {
              const px = "coverFront" === xx.kind ? 3 : "coverBack" === xx.kind ? 4 : 0,
                gx = new Uint8Array(xx.mimeType.length);
              for (let Px = 0; Px < xx.mimeType.length; Px++) gx[Px] = xx.mimeType.charCodeAt(Px);
              const Zx = Px.md.encode(xx.description ?? ""),
                Ux = new Uint8Array(8 + gx.length + 4 + Zx.length + 16 + 4 + xx.data.length),
                bx = (0, Px.sd)(Ux);
              bx.setUint32(0, px, !1), bx.setUint32(4, gx.length, !1), Ux.set(gx, 8), bx.setUint32(8 + gx.length, Zx.length, !1), Ux.set(Zx, 12 + gx.length), bx.setUint32(28 + gx.length + Zx.length, xx.data.length, !1), Ux.set(xx.data, 32 + gx.length + Zx.length);
              zx("METADATA_BLOCK_PICTURE", (0, Px.L)(Ux))
            }
            break;
          case "raw":
            break;
          default:
            (0, Px.B)(sx)
        }
        if (px.raw)
          for (const Px in px.raw) {
            const xx = px.raw[Px] ?? px.raw[Px.toLowerCase()];
            if ("vendor" !== Px && null != xx && !fx.includes(Px))
              if ("string" === typeof xx) zx(Px, xx);
              else if (Array.isArray(xx)) {
              if (xx.every((xx => "string" === typeof xx)))
                for (const px of xx) zx(Px, px)
            }
          }
        const kx = new Uint8Array(4);
        (0, Px.sd)(kx).setUint32(0, fx.length, !0), Zx.splice(2, 0, kx);
        const ax = Zx.reduce(((xx, px) => xx + px.length), 0),
          wx = new Uint8Array(ax);
        let Nx = 0;
        for (const Px of Zx) wx.set(Px, Nx), Nx += Px.length;
        return wx
      },
      Rx = xx => {
        if (xx.length < 7) return null;
        if (11 !== xx[0] || 119 !== xx[1]) return null;
        const px = new kx.d(xx);
        px.skipBits(16), px.skipBits(16);
        const gx = px.readBits(2);
        if (3 === gx) return null;
        const Zx = px.readBits(6),
          Px = px.readBits(5);
        if (Px > 8) return null;
        const Ux = px.readBits(3),
          bx = px.readBits(3);
        0 !== (1 & bx) && 1 !== bx && px.skipBits(2), 0 !== (4 & bx) && px.skipBits(2), 2 === bx && px.skipBits(2);
        return {
          fscod: gx,
          bsid: Px,
          bsmod: Ux,
          acmod: bx,
          lfeon: px.readBits(1),
          bitRateCode: Math.floor(Zx / 2)
        }
      },
      Ax = new Uint8Array([5, 4, 65, 67, 45, 51]),
      xp = new Uint8Array([5, 4, 69, 65, 67, 51]),
      pp = [1, 2, 3, 6],
      gp = xx => {
        if (xx.length < 6) return null;
        if (11 !== xx[0] || 119 !== xx[1]) return null;
        const px = new kx.d(xx);
        px.skipBits(16);
        const gx = px.readBits(2);
        if (px.skipBits(3), 0 !== gx && 2 !== gx) return null;
        const Zx = px.readBits(11),
          Px = px.readBits(2);
        let Ux, fx = 0;
        3 === Px ? (fx = px.readBits(2), Ux = 3) : Ux = px.readBits(2);
        const zx = px.readBits(3),
          sx = px.readBits(1),
          ax = px.readBits(5);
        if (ax < 11 || ax > 16) return null;
        const wx = pp[Ux];
        let Nx;
        Nx = Px < 3 ? bx[Px] / 1e3 : Fx[fx] / 1e3;
        return {
          dataRate: Math.round((Zx + 1) * Nx / (16 * wx)),
          substreams: [{
            fscod: Px,
            fscod2: fx,
            bsid: ax,
            bsmod: 0,
            acmod: zx,
            lfeon: sx,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Zp = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Pp = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Up = [16, 16, 20, 20, 0, 24, 24, 0],
      bp = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Fp = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      fp = [32e3, 44100, 48e3, 0],
      zp = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      kp = [512, 1024, 2048, 4096],
      sp = xx => {
        const px = ap(xx),
          gx = (0, Px.sd)(xx);
        let Zx = px ? 4 * Math.ceil(px.frameSize / 4) : 0,
          Ux = null;
        for (; Zx + 4 <= xx.length && 1683496997 === gx.getUint32(Zx);) {
          const px = wp(xx.subarray(Zx));
          if (!px) break;
          Ux ??= px, Zx += px.frameSize
        }
        if (px) return {
          frameSize: Ux ? Zx : px.frameSize,
          sampleRate: px.sampleRate,
          numberOfChannels: px.numberOfChannels,
          sampleCount: px.sampleCount,
          channelLayout: px.channelLayout,
          pcmResolution: px.pcmResolution,
          bitRate: px.bitRate,
          core: px,
          hasExtensions: null !== Ux
        };
        if (!Ux?.asset) return null;
        const {
          asset: bx
        } = Ux;
        return {
          frameSize: Zx,
          sampleRate: bx.sampleRate,
          numberOfChannels: bx.numberOfChannels,
          sampleCount: bx.sampleCount,
          channelLayout: bx.channelLayout,
          pcmResolution: bx.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      ap = xx => {
        if (xx.length < 18) return null;
        if (127 !== xx[0] || 254 !== xx[1] || 128 !== xx[2] || 1 !== xx[3]) return null;
        const px = new kx.d(xx);
        if (px.skipBits(32), px.skipBits(1), 31 !== px.readBits(5)) return null;
        const gx = px.readBits(1),
          Zx = px.readBits(7) + 1;
        if (Zx % 8 !== 0) return null;
        const Px = px.readBits(14) + 1;
        if (Px < 96) return null;
        const Ux = px.readBits(6);
        if (Ux >= bp.length) return null;
        const bx = Zp[px.readBits(4)];
        if (0 === bx) return null;
        const Fx = Pp[px.readBits(5)];
        if (0 !== px.readBits(1)) return null;
        px.skipBits(4), px.skipBits(5);
        const fx = px.readBits(2);
        if (3 === fx) return null;
        px.skipBits(1), gx && px.skipBits(16), px.skipBits(7);
        const zx = Up[px.readBits(3)];
        if (0 === zx) return null;
        const sx = 0 !== fx;
        return {
          frameSize: Px,
          sampleRate: bx,
          numberOfChannels: bp[Ux] + (sx ? 1 : 0),
          sampleCount: 32 * Zx,
          channelLayout: Fp[Ux] | (sx ? 8 : 0),
          amode: Ux,
          lfePresent: sx,
          bitRate: Fx,
          pcmResolution: zx
        }
      },
      wp = xx => {
        if (xx.length < 10) return null;
        if (100 !== xx[0] || 88 !== xx[1] || 32 !== xx[2] || 37 !== xx[3]) return null;
        const px = new kx.d(xx);
        px.skipBits(32), px.skipBits(8);
        const gx = px.readBits(2),
          Zx = px.readBits(1),
          Ux = 8 + 4 * Zx,
          bx = 16 + 4 * Zx;
        px.skipBits(Ux);
        const Fx = px.readBits(bx) + 1,
          fx = {
            frameSize: Fx,
            asset: null
          };
        if (!px.readBits(1)) return fx;
        const zx = fp[px.readBits(2)],
          sx = 512 * (px.readBits(3) + 1);
        px.readBits(1) && px.skipBits(36);
        const ax = px.readBits(3) + 1,
          wx = px.readBits(3) + 1,
          Nx = [];
        for (let Px = 0; Px < ax; Px++) Nx.push(px.readBits(gx + 1));
        for (const kx of Nx) px.skipBits(8 * (0, Px.Dc)(kx));
        if (px.readBits(1)) {
          px.skipBits(2);
          const xx = px.readBits(2) + 1 << 2,
            gx = px.readBits(2) + 1;
          px.skipBits(gx * xx)
        }
        for (let Px = 0; Px < wx; Px++) px.skipBits(bx);
        px.skipBits(9), px.skipBits(3), px.readBits(1) && px.skipBits(4), px.readBits(1) && px.skipBits(24), px.readBits(1) && px.skipBits(8 * (px.readBits(10) + 1));
        const lx = px.readBits(5) + 1,
          Ix = zp[px.readBits(4)],
          cx = px.readBits(8) + 1;
        let vx = 0;
        if (px.readBits(1) && (cx > 2 && px.skipBits(1), cx > 6 && px.skipBits(1), px.readBits(1))) {
          const xx = px.readBits(2) + 1 << 2;
          vx = px.readBits(xx)
        }
        return 0 === zx || px.getBitsLeft() < 0 ? fx : {
          frameSize: Fx,
          asset: {
            sampleRate: Ix,
            numberOfChannels: cx,
            sampleCount: Math.round(sx * Ix / zx),
            channelLayout: vx,
            pcmResolution: lx
          }
        }
      },
      Np = xx => {
        const px = new Uint8Array(20),
          gx = (0, Px.sd)(px);
        gx.setUint32(0, xx.sampleRate), gx.setUint32(4, xx.bitRate), gx.setUint32(8, xx.bitRate), px[12] = xx.pcmResolution;
        const Zx = xx.core && !xx.hasExtensions ? 1 : 0,
          Ux = new kx.d(px);
        return Ux.seekToByte(13), Ux.writeBits(2, Math.max(kp.indexOf(xx.sampleCount), 0)), Ux.writeBits(5, Zx), Ux.writeBits(1, xx.core?.lfePresent ? 1 : 0), Ux.writeBits(6, xx.core?.amode ?? 0), Ux.writeBits(14, xx.core ? xx.core.frameSize - 1 : 0), Ux.writeBits(1, 0), Ux.writeBits(3, 0), Ux.writeBits(16, xx.channelLayout), Ux.writeBits(1, 0), Ux.writeBits(1, 0), Ux.writeBits(1, 0), Ux.writeBits(5, 0), px
      }
  },
  43734: (xx, px, gx) => {
    gx.d(px, {
      A: () => dx,
      E: () => hx,
      I: () => qx,
      M: () => Yx,
      O: () => Bx,
      P: () => Hx,
      S: () => Cx,
      T: () => Tx,
      U: () => Wx,
      V: () => tx,
      X: () => Qx,
      b: () => fx,
      f: () => kx,
      j: () => Fx,
      m: () => ox,
      q: () => bx,
      u: () => zx,
      w: () => Ux,
      y: () => ax,
      z: () => nx
    });
    var Zx = gx(43736),
      Px = gx(43713);
    const Ux = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      bx = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Fx = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      fx = [...Fx, ...bx],
      zx = ["webvtt"],
      kx = [{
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
      sx = [{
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
      ax = [{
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
      wx = [{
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
      Nx = ".01.01.01.01.00",
      lx = ".0.110.01.01.01.0",
      Ix = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      cx = ["dtsc", "dtsh", "dtsl", "dtse"],
      vx = [{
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
      dx = (xx, px, gx, Zx, Ux) => {
        if ("avc" === xx) {
          const xx = 100,
            Ux = Math.ceil(px / 16) * Math.ceil(gx / 16),
            bx = kx.find((xx => Ux <= xx.maxMacroblocks && Zx <= xx.maxBitrate)) ?? (0, Px.mc)(kx),
            Fx = bx ? bx.level : 0;
          return `avc1.${xx.toString(16).padStart(2,"0")}${"00"}${Fx.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === xx) {
          const xx = "",
            Ux = 1,
            bx = "6",
            Fx = px * gx,
            fx = sx.find((xx => Fx <= xx.maxPictureSize && Zx <= xx.maxBitrate)) ?? (0, Px.mc)(sx),
            zx = "B0";
          return `hev1.${xx}${Ux}.${bx}.${fx.tier}${fx.level}.${zx}`
        }
        if ("vp8" === xx) return "vp8";
        if ("vp9" === xx) {
          const xx = px * gx,
            Ux = "08";
          return `vp09.${"00"}.${(ax.find((px=>xx<=px.maxPictureSize&&Zx<=px.maxBitrate))??(0,Px.mc)(ax)).level.toString().padStart(2,"0")}.${Ux}`
        }
        if ("av1" === xx) {
          const xx = 0,
            Ux = px * gx,
            bx = wx.find((xx => Ux <= xx.maxPictureSize && Zx <= xx.maxBitrate)) ?? (0, Px.mc)(wx),
            Fx = "08";
          return `av01.${xx}.${bx.level.toString().padStart(2,"0")}${bx.tier}.${Fx}`
        }
        if ("prores" === xx) {
          const xx = 2073600,
            Px = Math.pow(px * gx / xx, .95),
            bx = vx.filter((xx => xx.alpha === Ux));
          let Fx = bx[0].fourCc,
            fx = 1 / 0;
          for (const {
              fourCc: px,
              bitrate: gx
            }
            of bx) {
            const xx = Math.abs(gx * Px - Zx);
            xx < fx && (fx = xx, Fx = px)
          }
          return Fx
        }
        throw (0, Px.B)(xx), new TypeError(`Unhandled codec '${String(xx)}'.`)
      },
      Yx = xx => {
        const px = xx.split(".");
        return [1, 1, Number(px[1]), 2, 1, Number(px[2]), 3, 1, Number(px[3]), 4, 1, px[4] ? Number(px[4]) : 1]
      },
      qx = xx => {
        const px = xx.split("."),
          gx = Number(px[1]),
          Zx = px[2],
          Px = (gx << 5) + Number(Zx.slice(0, -1)),
          Ux = "H" === Zx.slice(-1) ? 1 : 0,
          bx = Number(px[3]);
        return [129, Px, (Ux << 7) + ((8 === bx ? 0 : 1) << 6) + ((12 === bx ? 1 : 0) << 5) + ((px[4] ? Number(px[4]) : 0) << 4) + ((px[5] ? Number(px[5][0]) : 1) << 3) + ((px[5] ? Number(px[5][1]) : 1) << 2) + (px[5] ? Number(px[5][2]) : 0), 0]
      },
      hx = xx => {
        const {
          codec: px,
          codecDescription: gx,
          colorSpace: Ux,
          avcCodecInfo: bx,
          hevcCodecInfo: Fx,
          vp9CodecInfo: fx,
          av1CodecInfo: zx,
          proresFormat: kx
        } = xx;
        if ("avc" === px) {
          if ((0, Px.F)(null !== xx.avcType), bx) {
            const px = new Uint8Array([bx.avcProfileIndication, bx.profileCompatibility, bx.avcLevelIndication]);
            return `avc${xx.avcType}.${(0,Px.O)(px)}`
          }
          if (!gx || gx.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${xx.avcType}.${(0,Px.O)(gx.subarray(1,4))}`
        }
        if ("hevc" === px) {
          let xx, px, Zx, Ux, bx, fx;
          if (Fx) xx = Fx.generalProfileSpace, px = Fx.generalProfileIdc, Zx = (0, Px.Pc)(Fx.generalProfileCompatibilityFlags), Ux = Fx.generalTierFlag, bx = Fx.generalLevelIdc, fx = [...Fx.generalConstraintIndicatorFlags];
          else {
            if (!gx || gx.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Fx = (0, Px.sd)(gx),
              zx = Fx.getUint8(1);
            xx = zx >> 6 & 3, px = 31 & zx, Zx = (0, Px.Pc)(Fx.getUint32(2)), Ux = zx >> 5 & 1, bx = Fx.getUint8(12), fx = [];
            for (let xx = 0; xx < 6; xx++) fx.push(Fx.getUint8(6 + xx))
          }
          let zx = "hev1.";
          for (zx += ["", "A", "B", "C"][xx] + px, zx += ".", zx += Zx.toString(16).toUpperCase(), zx += ".", zx += 0 === Ux ? "L" : "H", zx += bx; fx.length > 0 && 0 === fx[fx.length - 1];) fx.pop();
          return fx.length > 0 && (zx += ".", zx += fx.map((xx => xx.toString(16).toUpperCase())).join(".")), zx
        }
        if ("vp8" === px) return "vp8";
        if ("vp9" === px) {
          if (!fx) {
            const px = xx.width * xx.height;
            let gx = (0, Px.mc)(ax).level;
            for (const xx of ax)
              if (px <= xx.maxPictureSize) {
                gx = xx.level;
                break
              } return `vp09.00.${gx.toString().padStart(2,"0")}.08`
          }
          let px = `vp09.${fx.profile.toString().padStart(2,"0")}.${fx.level.toString().padStart(2,"0")}.${fx.bitDepth.toString().padStart(2,"0")}.${fx.chromaSubsampling.toString().padStart(2,"0")}`;
          return px += `.${fx.colourPrimaries.toString().padStart(2,"0")}.${fx.transferCharacteristics.toString().padStart(2,"0")}.${fx.matrixCoefficients.toString().padStart(2,"0")}.${fx.videoFullRangeFlag.toString().padStart(2,"0")}`, px.endsWith(Nx) && (px = px.slice(0, -15)), px
        }
        if ("av1" === px) {
          if (!zx) {
            const px = xx.width * xx.height;
            let gx = (0, Px.mc)(ax).level;
            for (const xx of ax)
              if (px <= xx.maxPictureSize) {
                gx = xx.level;
                break
              } return `av01.0.${gx.toString().padStart(2,"0")}M.08`
          }
          const px = zx.profile,
            gx = zx.level.toString().padStart(2, "0"),
            bx = zx.tier ? "H" : "M",
            Fx = zx.bitDepth.toString().padStart(2, "0"),
            fx = zx.monochrome ? "1" : "0",
            kx = 100 * zx.chromaSubsamplingX + 10 * zx.chromaSubsamplingY + 1 * (zx.chromaSubsamplingX && zx.chromaSubsamplingY ? zx.chromaSamplePosition : 0);
          let sx, wx, Nx, Ix;
          (0, Zx.r)(zx) ? (sx = zx.colourPrimaries, wx = zx.transferCharacteristics, Nx = zx.matrixCoefficients, Ix = zx.videoFullRangeFlag) : (sx = Ux?.primaries ? Px.d[Ux.primaries] : 1, wx = Ux?.transfer ? Px.t[Ux.transfer] : 1, Nx = Ux?.matrix ? Px.k[Ux.matrix] : 1, Ix = Ux?.fullRange ? 1 : 0);
          let cx = `av01.${px}.${gx}${bx}.${Fx}`;
          return cx += `.${fx}.${kx.toString().padStart(3,"0")}`, cx += `.${sx.toString().padStart(2,"0")}`, cx += `.${wx.toString().padStart(2,"0")}`, cx += `.${Nx.toString().padStart(2,"0")}`, cx += `.${Ix}`, cx.endsWith(lx) && (cx = cx.slice(0, -17)), cx
        }
        if ("prores" === px) return kx ?? "apch";
        throw null !== px && (0, Px.B)(px), new TypeError(`Unhandled codec '${px}'.`)
      },
      nx = (xx, px, gx) => {
        if ("aac" === xx) return px >= 2 && gx <= 24e3 ? "mp4a.40.29" : gx <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === xx) return "mp3";
        if ("opus" === xx) return "opus";
        if ("vorbis" === xx) return "vorbis";
        if ("flac" === xx) return "flac";
        if ("ac3" === xx) return "ac-3";
        if ("eac3" === xx) return "ec-3";
        if ("dts" === xx) return "dtsc";
        if (bx.includes(xx)) return xx;
        throw new TypeError(`Unhandled codec '${xx}'.`)
      },
      ox = 48e3,
      Lx = /^pcm-([usf])(\d+)(be)?$/,
      Tx = xx => {
        if ((0, Px.F)(bx.includes(xx)), "ulaw" === xx) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === xx) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const px = Lx.exec(xx);
        let gx;
        (0, Px.F)(px), gx = "u" === px[1] ? "unsigned" : "s" === px[1] ? "signed" : "float";
        return {
          dataType: gx,
          sampleSize: Number(px[2]) / 8,
          littleEndian: "be" !== px[3],
          silentValue: "pcm-u8" === xx ? 128 : 0
        }
      },
      Cx = xx => xx.startsWith("avc1") || xx.startsWith("avc3") ? "avc" : xx.startsWith("hev1") || xx.startsWith("hvc1") ? "hevc" : "vp8" === xx ? "vp8" : xx.startsWith("vp09") ? "vp9" : xx.startsWith("av01") ? "av1" : Ix.includes(xx) ? "prores" : "mp3" === xx || "mp4a.69" === xx || "mp4a.6B" === xx || "mp4a.6b" === xx || "mp4a.40.34" === xx ? "mp3" : xx.startsWith("mp4a.40.") || "mp4a.67" === xx ? "aac" : "opus" === xx || "Opus" === xx ? "opus" : "vorbis" === xx ? "vorbis" : "flac" === xx ? "flac" : "ac-3" === xx || "ac3" === xx ? "ac3" : "ec-3" === xx || "eac3" === xx ? "eac3" : cx.includes(xx) ? "dts" : "ulaw" === xx ? "ulaw" : "alaw" === xx ? "alaw" : Lx.test(xx) ? xx : "webvtt" === xx ? "webvtt" : null,
      Hx = xx => "avc" === xx ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === xx ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Bx = xx => "aac" === xx ? {
        aac: {
          format: "aac"
        }
      } : "opus" === xx ? {
        opus: {
          format: "opus"
        }
      } : {},
      ex = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Ix],
      Xx = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      yx = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Dx = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Jx = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Qx = (xx, px) => {
        if (!xx) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Video chunk metadata must be an object.");
        if (!xx.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof xx.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof xx.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!ex.some((px => xx.decoderConfig.codec.startsWith(px)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(xx.decoderConfig.codedWidth) || xx.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(xx.decoderConfig.codedHeight) || xx.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== xx.decoderConfig.displayAspectWidth && (!Number.isInteger(xx.decoderConfig.displayAspectWidth) || xx.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== xx.decoderConfig.displayAspectHeight && (!Number.isInteger(xx.decoderConfig.displayAspectHeight) || xx.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== xx.decoderConfig.displayAspectWidth !== (void 0 !== xx.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== xx.decoderConfig.description && !(0, Px.yb)(xx.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== xx.decoderConfig.colorSpace) {
          const {
            colorSpace: px
          } = xx.decoderConfig;
          if ("object" !== typeof px) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const gx = Object.keys(Px.d);
          if (null != px.primaries && !gx.includes(px.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${gx.join(", ")}.`);
          const Zx = Object.keys(Px.t);
          if (null != px.transfer && !Zx.includes(px.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Zx.join(", ")}.`);
          const Ux = Object.keys(Px.k);
          if (null != px.matrix && !Ux.includes(px.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Ux.join(", ")}.`);
          if (null != px.fullRange && "boolean" !== typeof px.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (xx.decoderConfig.codec.startsWith("avc1") || xx.decoderConfig.codec.startsWith("avc3")) {
          if (!Xx.test(xx.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (xx.decoderConfig.codec.startsWith("hev1") || xx.decoderConfig.codec.startsWith("hvc1")) {
          if (!yx.test(xx.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (xx.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== xx.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (xx.decoderConfig.codec.startsWith("vp09")) {
          if (!Dx.test(xx.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (xx.decoderConfig.codec.startsWith("av01")) {
          if (!Jx.test(xx.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Ix.some((px => xx.decoderConfig.codec.startsWith(px))) && !Ix.some((px => xx.decoderConfig.codec === px))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ix.join(", ")}.`);
        if (null !== px && Cx(xx.decoderConfig.codec) !== px) throw new TypeError(`Video chunk metadata decoder configuration codec string '${xx.decoderConfig.codec}' does not fit to the track codec '${px}'.`)
      },
      Kx = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Wx = (xx, px) => {
        if (!xx) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Audio chunk metadata must be an object.");
        if (!xx.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof xx.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof xx.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Kx.some((px => xx.decoderConfig.codec.startsWith(px)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(xx.decoderConfig.sampleRate) || xx.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(xx.decoderConfig.numberOfChannels) || xx.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== xx.decoderConfig.description && !(0, Px.yb)(xx.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (xx.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== xx.decoderConfig.codec && "mp4a.6B" !== xx.decoderConfig.codec && "mp4a.6b" !== xx.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(xx.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (xx.decoderConfig.codec.startsWith("mp3") || xx.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== xx.decoderConfig.codec && "mp4a.69" !== xx.decoderConfig.codec && "mp4a.6B" !== xx.decoderConfig.codec && "mp4a.6b" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (xx.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (xx.decoderConfig.description && xx.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (xx.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!xx.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (xx.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const px = 42;
          if (!xx.decoderConfig.description || xx.decoderConfig.description.byteLength < px) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (xx.decoderConfig.codec.startsWith("ac-3") || xx.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (xx.decoderConfig.codec.startsWith("ec-3") || xx.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (xx.decoderConfig.codec.startsWith("dts")) {
          if (!cx.includes(xx.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${cx.join(", ")}.`)
        } else if ((xx.decoderConfig.codec.startsWith("pcm") || xx.decoderConfig.codec.startsWith("ulaw") || xx.decoderConfig.codec.startsWith("alaw")) && !bx.includes(xx.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${bx.join(", ")}).`);
        if (null !== px && Cx(xx.decoderConfig.codec) !== px) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${xx.decoderConfig.codec}' does not fit to the track codec '${px}'.`)
      },
      tx = xx => {
        if (!xx) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Subtitle metadata must be an object.");
        if (!xx.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof xx.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof xx.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43784: (xx, px, gx) => {
    gx.d(px, {
      b: () => ax,
      e: () => sx,
      f: () => cx,
      g: () => fx,
      j: () => vx,
      m: () => zx,
      o: () => bx
    });
    var Zx = gx(43734),
      Px = gx(43713),
      Ux = gx(43793);
    new Map, new Map;
    const bx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("Encoding config must be an object.");
        if (!Zx.w.includes(xx.codec)) throw new TypeError(`Invalid video codec '${xx.codec}'. Must be one of: ${Zx.w.join(", ")}.`);
        const px = xx.bitrate;
        if (void 0 === xx.quality && void 0 === px) throw new TypeError("config.quality must be provided.");
        if (void 0 !== xx.quality && void 0 !== px) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== xx.quality && !(xx.quality instanceof ax)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== px && !(px instanceof ax) && (!Number.isInteger(px) || px <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== xx.keyFrameInterval && (!Number.isFinite(xx.keyFrameInterval) || xx.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== xx.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(xx.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== xx.transform) {
          if ("object" !== typeof xx.transform || !xx.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== xx.transform.width && (!Number.isInteger(xx.transform.width) || xx.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.height && (!Number.isInteger(xx.transform.height) || xx.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.fit && !["fill", "contain", "cover"].includes(xx.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== xx.transform.width && void 0 !== xx.transform.height && void 0 === xx.transform.fit && !["fill", "contain", "cover"].includes(xx.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== xx.transform.fit && ["fill", "contain", "cover"].includes(xx.sizeChangeBehavior) && xx.transform.fit !== xx.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== xx.transform.rotate && ![0, 90, 180, 270].includes(xx.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== xx.transform.flip && "boolean" !== typeof xx.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== xx.transform.crop && (0, Ux.r)(xx.transform.crop, "config.transform."), void 0 !== xx.transform.process && "function" !== typeof xx.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== xx.transform.frameRate && (!Number.isFinite(xx.transform.frameRate) || xx.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== xx.transform.force && "boolean" !== typeof xx.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== xx.onEncodedPacket && "function" !== typeof xx.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== xx.onEncoderConfig && "function" !== typeof xx.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== xx.onEncodedSample && "function" !== typeof xx.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Fx(xx.codec, xx)
      },
      Fx = (xx, px) => {
        if (!px || "object" !== typeof px) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== px.alpha && !["discard", "keep"].includes(px.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const gx = px.bitrateMode;
        if (void 0 !== gx && !["constant", "variable"].includes(gx)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== px.latencyMode && !["quality", "realtime"].includes(px.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== px.fullCodecString && "string" !== typeof px.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== px.fullCodecString && (0, Zx.S)(px.fullCodecString) !== xx) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${xx}).`);
        if (void 0 !== px.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(px.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== px.scalabilityMode && "string" !== typeof px.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== px.contentHint && "string" !== typeof px.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      fx = xx => {
        const px = xx.bitrateMode,
          gx = xx.quality._toVideoRateControl(xx.codec, xx.width, xx.height, px),
          Ux = (px, gx, Px) => ({
            codec: xx.fullCodecString ?? (0, Zx.A)(xx.codec, xx.width, xx.height, Px, "keep" === xx.alpha),
            width: xx.width,
            height: xx.height,
            displayWidth: xx.squarePixelWidth,
            displayHeight: xx.squarePixelHeight,
            bitrate: px,
            bitrateMode: gx,
            alpha: xx.alpha ?? "discard",
            framerate: xx.framerate,
            latencyMode: xx.latencyMode,
            hardwareAcceleration: xx.hardwareAcceleration,
            scalabilityMode: xx.scalabilityMode,
            contentHint: xx.contentHint,
            ...(0, Zx.P)(xx.codec)
          }),
          bx = [];
        return null !== gx.quantizer && bx.push({
          config: Ux(void 0, "quantizer", gx.bitrate),
          quantizer: gx.quantizer
        }), "quantizer" !== gx.bitrateMode && bx.push({
          config: Ux(gx.bitrate, gx.bitrateMode, gx.bitrate),
          quantizer: null
        }), (0, Px.F)(bx.length > 0), bx
      },
      zx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("Encoding config must be an object.");
        if (!Zx.b.includes(xx.codec)) throw new TypeError(`Invalid audio codec '${xx.codec}'. Must be one of: ${Zx.b.join(", ")}.`);
        const px = xx.bitrate;
        if (void 0 === xx.quality && void 0 === px && !Zx.q.includes(xx.codec) && "flac" !== xx.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== xx.quality && void 0 !== px) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== xx.quality && !(xx.quality instanceof ax)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== px && !(px instanceof ax) && (!Number.isInteger(px) || px <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== xx.transform) {
          if ("object" !== typeof xx.transform || !xx.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== xx.transform.numberOfChannels && (!Number.isInteger(xx.transform.numberOfChannels) || xx.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.sampleRate && (!Number.isInteger(xx.transform.sampleRate) || xx.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(xx.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== xx.transform.process && "function" !== typeof xx.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== xx.onEncodedPacket && "function" !== typeof xx.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== xx.onEncoderConfig && "function" !== typeof xx.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== xx.onEncodedSample && "function" !== typeof xx.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        kx(xx.codec, xx)
      },
      kx = (xx, px) => {
        if (!px || "object" !== typeof px) throw new TypeError("Encoding options must be an object.");
        const gx = px.bitrateMode;
        if (void 0 !== gx && !["constant", "variable"].includes(gx)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== px.fullCodecString && "string" !== typeof px.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== px.fullCodecString && (0, Zx.S)(px.fullCodecString) !== xx) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${xx}).`)
      },
      sx = xx => {
        const px = xx.bitrateMode;
        return {
          codec: xx.fullCodecString ?? (0, Zx.z)(xx.codec, xx.numberOfChannels, xx.sampleRate),
          numberOfChannels: xx.numberOfChannels,
          sampleRate: xx.sampleRate,
          bitrate: xx.quality?._toAudioBitrate(xx.codec),
          bitrateMode: xx.quality?._bitrateMode ?? px,
          ...(0, Zx.O)(xx.codec)
        }
      };
    class ax {
      constructor(xx) {
        if ("number" !== typeof xx && "string" !== typeof xx || (xx = {
            quality: xx
          }), !xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.bitrateMode && !["constant", "variable"].includes(xx.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in xx) {
          if ("string" === typeof xx.quality ? !(xx.quality in wx) : "number" !== typeof xx.quality || Number.isNaN(xx.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== xx.preferBitrate && "boolean" !== typeof xx.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in xx || "quantizer" in xx) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof xx.quality ? wx[xx.quality] : xx.quality, this._preferBitrate = xx.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== xx.bitrate && (!Number.isInteger(xx.bitrate) || xx.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== xx.quantizer && (!Number.isInteger(xx.quantizer) || xx.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === xx.bitrate && void 0 === xx.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in xx) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = xx.bitrate, this._quantizer = xx.quantizer
        }
        this._bitrateMode = xx.bitrateMode
      }
      _toVideoRateControl(xx, px, gx, Zx) {
        const Ux = Nx[xx];
        let bx, Fx = null,
          fx = this._bitrateMode ?? Zx ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Ux)
            if (this._quantizer < Ux.min || this._quantizer > Ux.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${xx}'; must be between ${Ux.min} and ${Ux.max}.`)
            } else Fx = this._quantizer, void 0 === this._bitrate && (fx = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${xx}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Ux && !this._preferBitrate && ((0, Px.F)(void 0 !== this._quality), Fx = (0, Px.W)(Math.round((0, Px.qc)(Ux.worst, Ux.best, this._quality)), Ux.min, Ux.max));
        if (void 0 !== this._bitrate) bx = this._bitrate;
        else {
          let Zx = this._quality;
          void 0 === Zx && ((0, Px.F)(null !== Fx && Ux), Zx = (0, Px.W)((Fx - Ux.worst) / (Ux.best - Ux.worst), 0, 1)), bx = Ix(xx, px, gx, lx(Zx))
        }
        return {
          quantizer: Fx,
          bitrate: bx,
          bitrateMode: fx
        }
      }
      _toVideoBitrate(xx, px, gx) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Px.F)(void 0 !== this._quality), Ix(xx, px, gx, lx(this._quality)))
      }
      _toAudioBitrate(xx) {
        if (Zx.q.includes(xx) || "flac" === xx) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const px = lx(this._quality),
          gx = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [xx];
        if (!gx) throw new Error(`Unhandled codec: ${xx}`);
        let Px = gx * px;
        if ("aac" === xx) {
          Px = [96e3, 128e3, 16e4, 192e3].reduce(((xx, px) => Math.abs(px - Px) < Math.abs(xx - Px) ? px : xx))
        } else if ("opus" === xx || "vorbis" === xx) Px = Math.max(6e3, Px);
        else if ("mp3" === xx) {
          Px = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((xx, px) => Math.abs(px - Px) < Math.abs(xx - Px) ? px : xx))
        }
        return 1e3 * Math.round(Px / 1e3)
      }
    }
    const wx = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Nx = {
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
      lx = xx => .3 * Math.exp(2.5538 * xx),
      Ix = (xx, px, gx, Zx) => {
        const Px = px * gx,
          Ux = 3e6,
          bx = Ux * Math.pow(Px / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [xx] * Zx;
        return 1e3 * Math.ceil(bx / 1e3)
      },
      cx = (xx, px) => "avc" === xx ? {
        avc: {
          quantizer: px
        }
      } : "hevc" === xx ? {
        hevc: {
          quantizer: px
        }
      } : "vp9" === xx ? {
        vp9: {
          quantizer: px
        }
      } : "av1" === xx ? {
        av1: {
          quantizer: px
        }
      } : void(0, Px.F)(!1),
      vx = (xx, px) => void 0 !== xx ? xx : void 0 !== px ? px instanceof ax ? px : new ax({
        bitrate: px
      }) : void 0
  },
  43744: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux
    });
    var Zx, Px = gx(43713);
    ! function(xx) {
      xx[xx.Silent = 0] = "Silent", xx[xx.Errors = 1] = "Errors", xx[xx.Warnings = 2] = "Warnings", xx[xx.Info = 3] = "Info"
    }(Zx || (Zx = {}));
    class Ux {
      constructor() {}
      static get level() {
        return Ux._level
      }
      static set level(xx) {
        if (xx !== Zx.Silent && xx !== Zx.Errors && xx !== Zx.Warnings && xx !== Zx.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Ux._level = xx
      }
      static get _emitter() {
        return Ux._emitterInstance ??= new Px.f
      }
      static on(xx, px, gx) {
        return Ux._emitter.on(xx, px, gx)
      }
      static _error() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        Ux._emitter._emit("error", px), Ux._level >= Zx.Errors && console.error(...px)
      }
      static _warn() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        Ux._emitter._emit("warn", px), Ux._level >= Zx.Warnings && console.warn(...px)
      }
      static _info() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        Ux._emitter._emit("info", px), Ux._level >= Zx.Info && console.info(...px)
      }
    }
    Ux._level = Zx.Info, Ux._emitterInstance = null
  },
  43795: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      g: () => kx,
      i: () => fx,
      j: () => sx,
      n: () => bx
    });
    gx(43727);
    var Zx = gx(43734);
    gx(43713), gx(43752);
    var Px = gx(43778);
    gx(43793), gx(43784);
    gx(43736), gx(43744), "function" === typeof SuppressedError && SuppressedError;
    class Ux {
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
      async _flushAndClose(xx) {}
      close() {
        if (this._closingPromise) return;
        const xx = this._connectedTrack;
        if (!xx) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === xx.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== xx.output.state && "finalized" !== xx.output.state && xx.output._muxer.onTrackClose(xx)
        })()
      }
      async _flushOrWaitForOngoingClose(xx) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(xx), this._closed = !0
        })()
      }
    }
    class bx extends Ux {
      constructor(xx) {
        if (super(), !Zx.w.includes(xx)) throw new TypeError(`Invalid video codec '${xx}'. Must be one of: ${Zx.w.join(", ")}.`);
        this._codec = xx
      }
    }
    const Fx = (xx, px) => {
      if (xx.metadata.hasOnlyKeyPackets && "key" !== px.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class fx extends bx {
      constructor(xx) {
        super(xx)
      }
      add(xx, px) {
        if (!(xx instanceof Px.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (xx.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== px && (!px || "object" !== typeof px)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Fx(this._connectedTrack, xx), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, xx, px)
      }
    }
    class zx extends Ux {
      constructor(xx) {
        if (super(), !Zx.b.includes(xx)) throw new TypeError(`Invalid audio codec '${xx}'. Must be one of: ${Zx.b.join(", ")}.`);
        this._codec = xx
      }
    }
    class kx extends zx {
      constructor(xx) {
        super(xx)
      }
      add(xx, px) {
        if (!(xx instanceof Px.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (xx.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== px && (!px || "object" !== typeof px)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, xx, px)
      }
    }
    class sx extends Ux {
      constructor(xx) {
        if (super(), !Zx.u.includes(xx)) throw new TypeError(`Invalid subtitle codec '${xx}'. Must be one of: ${Zx.u.join(", ")}.`);
        this._codec = xx
      }
    }
  },
  43718: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      e: () => fx,
      f: () => Px,
      h: () => Fx,
      l: () => bx,
      m: () => zx
    });
    var Zx = gx(43713);
    class Px {
      constructor(xx, px) {
        if (this.data = xx, this.mimeType = px, !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof px) throw new TypeError("mimeType must be a string.")
      }
    }
    class Ux {
      constructor(xx, px, gx, Zx) {
        if (this.data = xx, this.mimeType = px, this.name = gx, this.description = Zx, !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== px && "string" !== typeof px) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== gx && "string" !== typeof gx) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Zx && "string" !== typeof Zx) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const bx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("tags must be an object.");
        if (void 0 !== xx.title && "string" !== typeof xx.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== xx.description && "string" !== typeof xx.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== xx.artist && "string" !== typeof xx.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== xx.album && "string" !== typeof xx.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== xx.albumArtist && "string" !== typeof xx.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== xx.trackNumber && (!Number.isInteger(xx.trackNumber) || xx.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== xx.tracksTotal && (!Number.isInteger(xx.tracksTotal) || xx.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== xx.discNumber && (!Number.isInteger(xx.discNumber) || xx.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== xx.discsTotal && (!Number.isInteger(xx.discsTotal) || xx.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== xx.genre && "string" !== typeof xx.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== xx.date && (!(xx.date instanceof Date) || Number.isNaN(xx.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== xx.beatsPerMinute && (!Number.isInteger(xx.beatsPerMinute) || xx.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== xx.lyrics && "string" !== typeof xx.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== xx.images) {
          if (!Array.isArray(xx.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const px of xx.images) {
            if (!px || "object" !== typeof px) throw new TypeError("Each image in tags.images must be an object.");
            if (!(px.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof px.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(px.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== xx.comment && "string" !== typeof xx.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== xx.raw) {
          if (!xx.raw || "object" !== typeof xx.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const px of Object.values(xx.raw))
            if (null !== px && "string" !== typeof px && (!Array.isArray(px) || !px.every((xx => "string" === typeof xx))) && !(px instanceof Uint8Array) && !(px instanceof Px) && !(px instanceof Ux) && !(0, Zx.Zb)(px)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Fx = xx => void 0 === xx.title && void 0 === xx.description && void 0 === xx.artist && void 0 === xx.album && void 0 === xx.albumArtist && void 0 === xx.trackNumber && void 0 === xx.tracksTotal && void 0 === xx.discNumber && void 0 === xx.discsTotal && void 0 === xx.genre && void 0 === xx.beatsPerMinute && void 0 === xx.date && void 0 === xx.lyrics && (!xx.images || 0 === xx.images.length) && void 0 === xx.comment && (void 0 === xx.raw || 0 === Object.keys(xx.raw).length),
      fx = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      zx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("disposition must be an object.");
        if (void 0 !== xx.default && "boolean" !== typeof xx.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== xx.primary && "boolean" !== typeof xx.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== xx.forced && "boolean" !== typeof xx.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== xx.original && "boolean" !== typeof xx.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== xx.commentary && "boolean" !== typeof xx.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== xx.hearingImpaired && "boolean" !== typeof xx.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== xx.visuallyImpaired && "boolean" !== typeof xx.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43713: (xx, px, gx) => {
    function Zx(xx) {
      if (!xx) throw new Error("Assertion failed.")
    }
    gx.d(px, {
      Ac: () => hp,
      B: () => Vx,
      Bb: () => ap,
      Bd: () => tp,
      Dc: () => pp,
      Eb: () => Np,
      F: () => Zx,
      Fd: () => qx,
      Gc: () => tx,
      Ib: () => kp,
      Ic: () => dx,
      J: () => Wx,
      L: () => Yp,
      Mb: () => Zp,
      Mc: () => Yx,
      O: () => Qx,
      Pc: () => Kx,
      Qb: () => Hx,
      S: () => fx,
      Sc: () => sx,
      Ub: () => vx,
      Vb: () => np,
      Vc: () => Rx,
      W: () => ix,
      Wc: () => jx,
      Yc: () => wx,
      Zb: () => Mp,
      _: () => Wp,
      ad: () => Kp,
      b: () => Jx,
      bc: () => Ip,
      bd: () => Sx,
      cb: () => cp,
      cd: () => ux,
      d: () => Bx,
      dc: () => cx,
      e: () => bp,
      eb: () => yx,
      ed: () => Gx,
      f: () => Vp,
      fb: () => lx,
      h: () => Fx,
      hc: () => fp,
      ib: () => Up,
      id: () => Cp,
      jd: () => Tx,
      k: () => Xx,
      kb: () => zx,
      kc: () => op,
      lc: () => vp,
      mb: () => Ox,
      mc: () => Ix,
      md: () => Cx,
      nb: () => Ax,
      o: () => Ux,
      p: () => Pp,
      qb: () => Mx,
      qc: () => rx,
      qd: () => Op,
      rc: () => wp,
      sd: () => nx,
      t: () => ex,
      tc: () => mx,
      td: () => hx,
      u: () => Lx,
      ub: () => xp,
      ud: () => qp,
      v: () => Ex,
      w: () => Tp,
      wc: () => Nx,
      xb: () => dp,
      xd: () => Hp,
      yb: () => Dx,
      yc: () => bx,
      z: () => Lp
    });
    const Px = Math.PI / 180,
      Ux = 180 / Math.PI,
      bx = xx => {
        const px = (xx % 360 + 360) % 360;
        if (0 === px || 90 === px || 180 === px || 270 === px) return px;
        throw new Error(`Invalid rotation ${xx}.`)
      },
      Fx = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      fx = (xx, px, gx) => {
        const [Zx, Px, , Ux, bx] = xx, Fx = Math.abs(Zx) * px + Math.abs(Ux) * gx, fx = Math.abs(Px) * px + Math.abs(bx) * gx;
        return Nx(Nx(ax(-px / 2, -gx / 2), xx), ax(Fx / 2, fx / 2))
      },
      zx = xx => {
        const [px, gx] = xx, Zx = Math.atan2(gx, kx(xx) ? -px : px);
        return bx(jx(Zx * Ux, 90))
      },
      kx = xx => {
        const [px, gx, , Zx, Px] = xx;
        return px * Px - gx * Zx < 0
      },
      sx = xx => {
        const px = xx * Px,
          gx = Math.round(Math.cos(px)),
          Zx = Math.round(Math.sin(px));
        return [gx, Zx, 0, -Zx, gx, 0, 0, 0, 1]
      },
      ax = (xx, px) => [1, 0, 0, 0, 1, 0, xx, px, 1],
      wx = (xx, px) => [xx, 0, 0, 0, px, 0, 0, 0, 1],
      Nx = (xx, px) => {
        const gx = new Array(9);
        for (let Zx = 0; Zx < 3; Zx++)
          for (let Px = 0; Px < 3; Px++) gx[3 * Zx + Px] = xx[3 * Zx] * px[Px] + xx[3 * Zx + 1] * px[3 + Px] + xx[3 * Zx + 2] * px[6 + Px];
        return gx
      },
      lx = (xx, px, gx, Zx) => ({
        rotation: bx(xx + (px ? -gx : gx)),
        flip: px !== Zx
      }),
      Ix = xx => xx && xx[xx.length - 1],
      cx = xx => xx >= 0 && xx < 2 ** 32,
      vx = xx => xx >= -(2 ** 31) && xx < 2 ** 31,
      dx = xx => {
        let px = 0;
        for (; 0 === xx.readBits(1) && px < 32;) px++;
        if (px >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << px) - 1 + xx.readBits(px)
      },
      Yx = xx => {
        const px = dx(xx);
        return 0 === (1 & px) ? -(px >> 1) : px + 1 >> 1
      },
      qx = (xx, px, gx, Zx) => {
        for (let Px = px; Px < gx; Px++) {
          const px = Math.floor(Px / 8);
          let Ux = xx[px];
          const bx = 7 - (7 & Px);
          Ux &= ~(1 << bx), Ux |= (Zx & 1 << gx - Px - 1) >> gx - Px - 1 << bx, xx[px] = Ux
        }
      },
      hx = xx => xx.constructor === Uint8Array ? xx : ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx),
      nx = xx => xx.constructor === DataView ? xx : ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
      ox = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const px = new Uint8Array(3 * xx.length);
          let gx = 0;
          for (let Zx = 0; Zx < xx.length; Zx++) {
            let Px = xx.charCodeAt(Zx);
            if (Px < 128) px[gx++] = Px;
            else if (Px < 2048) px[gx++] = 192 | Px >> 6, px[gx++] = 128 | 63 & Px;
            else if (Px < 55296 || Px > 57343) px[gx++] = 224 | Px >> 12, px[gx++] = 128 | Px >> 6 & 63, px[gx++] = 128 | 63 & Px;
            else {
              const Ux = Zx + 1 < xx.length ? xx.charCodeAt(Zx + 1) : 0;
              Px < 56320 && Ux >= 56320 && Ux <= 57343 ? (Px = 65536 + (Px - 55296 << 10) + (Ux - 56320), Zx++, px[gx++] = 240 | Px >> 18, px[gx++] = 128 | Px >> 12 & 63, px[gx++] = 128 | Px >> 6 & 63, px[gx++] = 128 | 63 & Px) : (px[gx++] = 239, px[gx++] = 191, px[gx++] = 189)
            }
          }
          return px.slice(0, gx)
        }
      },
      Lx = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const px = xx.trim().toLowerCase();
          if ("utf-8" === px || "utf8" === px || "unicode-1-1-utf-8" === px) this.encoding = "utf-8";
          else if ("utf-16le" === px || "utf-16" === px) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== px) throw new RangeError(`The encoding label provided ('${xx}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(xx) {
          const px = xx ? hx(xx) : new Uint8Array(0),
            gx = [];
          if ("utf-8" === this.encoding) {
            let xx = px.length >= 3 && 239 === px[0] && 187 === px[1] && 191 === px[2] ? 3 : 0;
            for (; xx < px.length;) {
              const Zx = px[xx];
              if (Zx < 128) {
                gx.push(Zx), xx++;
                continue
              }
              let Px, Ux;
              if (Zx >= 194 && Zx < 224) Px = 1, Ux = 31 & Zx;
              else if (Zx >= 224 && Zx < 240) Px = 2, Ux = 15 & Zx;
              else {
                if (!(Zx >= 240 && Zx < 245)) {
                  gx.push(65533), xx++;
                  continue
                }
                Px = 3, Ux = 7 & Zx
              }
              let bx = 224 === Zx ? 160 : 240 === Zx ? 144 : 128,
                Fx = 237 === Zx ? 159 : 244 === Zx ? 143 : 191,
                fx = 1;
              for (; fx <= Px; fx++) {
                const gx = xx + fx < px.length ? px[xx + fx] : 0;
                if (gx < bx || gx > Fx) break;
                Ux = Ux << 6 | 63 & gx, bx = 128, Fx = 191
              }
              xx += fx, fx <= Px ? gx.push(65533) : Ux >= 65536 ? (Ux -= 65536, gx.push(55296 | Ux >> 10, 56320 | 1023 & Ux)) : gx.push(Ux)
            }
          } else {
            const xx = "utf-16le" === this.encoding,
              Zx = xx ? 255 : 254,
              Px = xx ? 254 : 255;
            let Ux = px.length >= 2 && px[0] === Zx && px[1] === Px ? 2 : 0;
            for (; Ux + 1 < px.length;) {
              const Zx = xx ? px[Ux] | px[Ux + 1] << 8 : px[Ux] << 8 | px[Ux + 1];
              if (Ux += 2, Zx >= 55296 && Zx <= 56319) {
                const Px = Ux + 1 < px.length ? xx ? px[Ux] | px[Ux + 1] << 8 : px[Ux] << 8 | px[Ux + 1] : -1;
                Px >= 56320 && Px <= 57343 ? (gx.push(Zx, Px), Ux += 2) : gx.push(65533)
              } else Zx >= 56320 && Zx <= 57343 ? gx.push(65533) : gx.push(Zx)
            }
            Ux < px.length && gx.push(65533)
          }
          let Zx = "";
          for (let Px = 0; Px < gx.length; Px += 8192) Zx += String.fromCharCode(...gx.slice(Px, Px + 8192));
          return Zx
        }
      },
      Tx = new Lx,
      Cx = new ox,
      Hx = xx => {
        for (let px = 0; px < xx.length; px++) {
          if (xx.charCodeAt(px) > 255) return !1
        }
        return !0
      },
      Bx = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      ex = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Xx = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      yx = xx => !xx || null == xx.primaries && null == xx.transfer && null == xx.matrix && null == xx.fullRange,
      Dx = xx => xx instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && xx instanceof SharedArrayBuffer || ArrayBuffer.isView(xx);
    class Jx {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let xx;
        const px = new Promise((px => {
            let gx = !1;
            xx = () => {
              gx || (px(), this.pending--, gx = !0)
            }
          })),
          gx = this.currentPromise;
        return this.currentPromise = px, this.pending++, await gx, xx
      }
    }
    const Qx = xx => [...xx].map((xx => xx.toString(16).padStart(2, "0"))).join(""),
      Kx = xx => (xx = (xx = (xx = (xx = (xx = xx >> 1 & 1431655765 | (1431655765 & xx) << 1) >> 2 & 858993459 | (858993459 & xx) << 2) >> 4 & 252645135 | (252645135 & xx) << 4) >> 8 & 16711935 | (16711935 & xx) << 8) >> 16 & 65535 | (65535 & xx) << 16) >>> 0,
      Wx = (xx, px, gx) => {
        let Zx = 0,
          Px = xx.length - 1,
          Ux = -1;
        for (; Zx <= Px;) {
          const bx = Zx + (Px - Zx + 1) / 2 | 0;
          gx(xx[bx]) <= px ? (Ux = bx, Zx = bx + 1) : Px = bx - 1
        }
        return Ux
      },
      tx = () => {
        let xx, px;
        return {
          promise: new Promise(((gx, Zx) => {
            xx = gx, px = Zx
          })),
          resolve: xx,
          reject: px
        }
      },
      Ox = (xx, px) => {
        for (let gx = xx.length - 1; gx >= 0; gx--)
          if (px(xx[gx])) return gx;
        return -1
      },
      Vx = xx => {
        throw new Error(`Unexpected value: ${xx}`)
      },
      Mx = (xx, px, gx) => {
        const Zx = xx.getUint8(px),
          Px = xx.getUint8(px + 1),
          Ux = xx.getUint8(px + 2);
        return gx ? Zx | Px << 8 | Ux << 16 : Zx << 16 | Px << 8 | Ux
      },
      Gx = (xx, px, gx, Zx) => {
        gx >>>= 0, gx &= 16777215, Zx ? (xx.setUint8(px, 255 & gx), xx.setUint8(px + 1, gx >>> 8 & 255), xx.setUint8(px + 2, gx >>> 16 & 255)) : (xx.setUint8(px, gx >>> 16 & 255), xx.setUint8(px + 1, gx >>> 8 & 255), xx.setUint8(px + 2, 255 & gx))
      },
      Sx = (xx, px, gx, Zx) => {
        (gx = ix(gx, -8388608, 8388607)) < 0 && (gx = gx + 16777216 & 16777215), Gx(xx, px, gx, Zx)
      },
      ux = (xx, px, gx, Zx) => {
        Zx ? (xx.setUint32(px + 0, gx, !0), xx.setInt32(px + 4, Math.floor(gx / 2 ** 32), !0)) : (xx.setInt32(px + 0, Math.floor(gx / 2 ** 32), !0), xx.setUint32(px + 4, gx, !0))
      },
      ix = (xx, px, gx) => Math.max(px, Math.min(gx, xx)),
      rx = (xx, px, gx) => xx + (px - xx) * gx,
      mx = (xx, px) => xx - Math.floor(xx / px) * px,
      Ex = "und",
      jx = (xx, px) => Math.round(xx / px) * px,
      Rx = (xx, px) => Math.round(xx * px) / px,
      Ax = (xx, px) => Math.floor(xx * px) / px,
      xp = xx => {
        let px = 0;
        for (; xx;) px++, xx >>= 1;
        return px
      },
      pp = xx => {
        let px = 0;
        for (; 0 !== xx;) xx &= xx - 1, px++;
        return px
      },
      gp = /^[a-z]{3}$/,
      Zp = xx => gp.test(xx),
      Pp = 1e6 * (1 + Number.EPSILON),
      Up = (xx, px) => {
        const gx = xx < 0 ? -1 : 1;
        let Zx = 0,
          Px = 1,
          Ux = 1,
          bx = 0,
          Fx = xx = Math.abs(xx);
        for (;;) {
          const xx = Math.floor(Fx),
            fx = xx * Ux + Zx,
            zx = xx * bx + Px;
          if (zx > px) return {
            num: gx * Ux,
            den: bx
          };
          if (Zx = Ux, Px = bx, Ux = fx, bx = zx, Fx = 1 / (Fx - xx), !isFinite(Fx)) break
        }
        return {
          num: gx * Ux,
          den: bx
        }
      };
    class bp {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(xx) {
        return this.currentPromise = this.currentPromise.then(xx)
      }
    }
    let Fp = null;
    const fp = () => null !== Fp ? Fp : Fp = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let zp = null;
    const kp = () => null !== zp ? zp : zp = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let sp = null;
    const ap = () => null !== sp ? sp : sp = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const wp = xx => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${xx} is not available in this environment.` : `${xx} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Np = xx => xx instanceof DOMException && "QuotaExceededError" === xx.name && /reclaimed/i.test(xx.message),
      lp = (async () => {})().constructor,
      Ip = xx => xx instanceof lp || xx instanceof Promise || "function" === typeof xx?.then,
      cp = (xx, px) => -1 !== xx ? xx : px,
      vp = function*(xx) {
        for (const px in xx) {
          const gx = xx[px];
          void 0 !== gx && (yield {
            key: px,
            value: gx
          })
        }
      },
      dp = xx => {
        switch (xx.toLowerCase()) {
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
      Yp = xx => {
        let px = "";
        for (let gx = 0; gx < xx.length; gx++) px += String.fromCharCode(xx[gx]);
        return btoa(px)
      },
      qp = (xx, px) => {
        if (xx.length !== px.length) return !1;
        for (let gx = 0; gx < xx.length; gx++)
          if (xx[gx] !== px[gx]) return !1;
        return !0
      },
      hp = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      np = xx => "number" === typeof xx && !Number.isNaN(xx),
      op = (xx, px) => {
        if (px.includes("://")) return px;
        if (xx.includes("://")) {
          const px = xx.indexOf("?"); - 1 !== px && (xx = xx.slice(0, px))
        }
        let gx;
        if (px.startsWith("/")) {
          const Zx = xx.indexOf("://");
          if (-1 === Zx) gx = px;
          else {
            const Px = xx.indexOf("/", Zx + 3);
            gx = -1 === Px ? xx + px : xx.slice(0, Px) + px
          }
        } else {
          const Zx = xx.lastIndexOf("/");
          gx = -1 === Zx ? px : xx.slice(0, Zx + 1) + px
        }
        let Zx = "";
        const Px = gx.indexOf("://");
        if (-1 !== Px) {
          const xx = gx.indexOf("/", Px + 3); - 1 !== xx && (Zx = gx.slice(0, xx), gx = gx.slice(xx))
        }
        const Ux = gx.split("/"),
          bx = [];
        for (const Fx of Ux) ".." === Fx ? bx.pop() : "." !== Fx && bx.push(Fx);
        return Zx + bx.join("/")
      },
      Lp = (xx, px) => {
        let gx = -1,
          Zx = 1 / 0;
        for (let Px = 0; Px < xx.length; Px++) {
          const Ux = px(xx[Px]);
          Ux < Zx && (Zx = Ux, gx = Px)
        }
        return gx
      },
      Tp = (xx, px) => {
        let gx = -1,
          Zx = -1 / 0;
        for (let Px = 0; Px < xx.length; Px++) {
          const Ux = px(xx[Px]);
          Ux > Zx && (Zx = Ux, gx = Px)
        }
        return gx
      },
      Cp = xx => {
        Zx(Number.isInteger(xx.num)), Zx(Number.isInteger(xx.den)), Zx(0 !== xx.den);
        let px = Math.abs(xx.num),
          gx = Math.abs(xx.den);
        for (; 0 !== gx;) {
          const xx = px % gx;
          px = gx, gx = xx
        }
        const Px = px || 1;
        return {
          num: xx.num / Px,
          den: xx.den / Px
        }
      },
      Hp = (xx, px) => {
        if ("object" !== typeof xx || !xx) throw new TypeError(`${px} must be an object.`);
        if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(`${px}.left must be a non-negative integer.`);
        if (!Number.isInteger(xx.top) || xx.top < 0) throw new TypeError(`${px}.top must be a non-negative integer.`);
        if (!Number.isInteger(xx.width) || xx.width < 0) throw new TypeError(`${px}.width must be a non-negative integer.`);
        if (!Number.isInteger(xx.height) || xx.height < 0) throw new TypeError(`${px}.height must be a non-negative integer.`)
      };
    let Bp, ep = 1;
    const Xp = new Map,
      yp = new Map,
      Dp = () => "undefined" === typeof window,
      Jp = () => {
        const xx = new Map,
          px = new Map;
        self.onmessage = gx => {
          const Zx = gx.data;
          switch (Zx.type) {
            case "set-timeout": {
              const px = setTimeout((() => {
                xx.delete(Zx.timerId), self.postMessage({
                  type: "fire",
                  timerId: Zx.timerId
                })
              }), Zx.delay);
              xx.set(Zx.timerId, px)
            }
            break;
            case "set-interval": {
              const xx = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Zx.timerId
                })
              }), Zx.delay);
              px.set(Zx.timerId, xx)
            }
            break;
            case "clear-timeout": {
              const px = xx.get(Zx.timerId);
              void 0 !== px && (clearTimeout(px), xx.delete(Zx.timerId))
            }
            break;
            case "clear-interval": {
              const xx = px.get(Zx.timerId);
              void 0 !== xx && (clearInterval(xx), px.delete(Zx.timerId))
            }
          }
        }
      },
      Qp = () => {
        if (Bp) return Bp;
        const xx = `(${Jp.toString()})();`,
          px = URL.createObjectURL(new Blob([xx], {
            type: "text/javascript"
          }));
        return Bp = new Worker(px), URL.revokeObjectURL(px), Bp.onmessage = xx => {
          const px = xx.data,
            gx = Xp.get(px.timerId);
          if (gx) return Xp.delete(px.timerId), void gx();
          const Zx = yp.get(px.timerId);
          Zx && Zx()
        }, Bp
      },
      Kp = (xx, px) => {
        if (Dp()) return {
          id: setInterval(xx, px)
        };
        const gx = ep++;
        return yp.set(gx, (() => {
          xx()
        })), Qp().postMessage({
          type: "set-interval",
          timerId: gx,
          delay: px
        }), {
          id: gx
        }
      },
      Wp = xx => {
        Dp() ? clearInterval(xx.id) : (Zx("number" === typeof xx.id), yp.delete(xx.id), Qp().postMessage({
          type: "clear-interval",
          timerId: xx.id
        }))
      },
      tp = xx => new Promise((px => setTimeout(px, xx))),
      Op = xx => Array.isArray(xx) ? xx : [xx];
    class Vp {
      constructor() {
        this._listeners = new Map
      }
      on(xx, px, gx) {
        this._listeners.has(xx) || this._listeners.set(xx, new Set);
        const Zx = {
          bs: px,
          once: gx?.once ?? !1
        };
        return this._listeners.get(xx).add(Zx), () => {
          this._listeners.get(xx)?.delete(Zx)
        }
      }
      _emit() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        const [Zx, Px] = px, Ux = this._listeners.get(Zx);
        if (Ux)
          for (const Fx of Ux) {
            try {
              Fx.bs(Px)
            } catch (bx) {
              console.error(bx)
            }
            Fx.once && Ux.delete(Fx)
          }
      }
    }
    const Mp = xx => null !== xx && "object" === typeof xx && Object.getPrototypeOf(xx) === Object.prototype && Object.values(xx).every((xx => "string" === typeof xx))
  },
  43725: (xx, px, gx) => {
    gx.d(px, {
      c: () => Kg,
      f: () => Wg,
      g: () => Qg,
      h: () => Dg,
      j: () => Og
    });
    var Zx = gx(43727),
      Px = gx(43734);
    var Ux;
    ! function(xx) {
      xx[xx.FrameCount = 1] = "FrameCount", xx[xx.FileSize = 2] = "FileSize", xx[xx.Toc = 4] = "Toc"
    }(Ux || (Ux = {}));
    var bx = gx(43744),
      Fx = gx(43713);
    class fx {
      constructor(xx, px, gx, Zx, Px) {
        this.bytes = xx, this.view = px, this.offset = gx, this.start = Zx, this.end = Px, this.bufferPos = Zx - gx
      }
      static tempFromBytes(xx) {
        return new fx(xx, (0, Fx.sd)(xx), 0, 0, xx.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(xx) {
        this.bufferPos = xx - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(xx) {
        this.bufferPos += xx
      }
      slice(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - xx;
        if (xx < this.start || xx + px > this.end) throw new RangeError("Slicing outside of original slice.");
        return new fx(this.bytes, this.view, this.offset, xx, xx + px)
      }
    }
    const zx = (xx, px) => {
        if (xx.filePos < xx.start || xx.filePos + px > xx.end) throw new RangeError(`Tried reading [${xx.filePos}, ${xx.filePos+px}), but slice is [${xx.start}, ${xx.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      kx = (xx, px) => {
        zx(xx, px);
        const gx = xx.bytes.subarray(xx.bufferPos, xx.bufferPos + px);
        return xx.bufferPos += px, gx
      };
    var sx, ax;
    ! function(xx) {
      xx[xx.Unsynchronisation = 128] = "Unsynchronisation", xx[xx.ExtendedHeader = 64] = "ExtendedHeader", xx[xx.ExperimentalIndicator = 32] = "ExperimentalIndicator", xx[xx.Footer = 16] = "Footer"
    }(sx || (sx = {})),
    function(xx) {
      xx[xx.ISO_8859_1 = 0] = "ISO_8859_1", xx[xx.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", xx[xx.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", xx[xx.UTF_8 = 3] = "UTF_8"
    }(ax || (ax = {}));
    var wx = gx(43718);
    class Nx {
      constructor(xx) {
        this.mutex = new Fx.b, this.trackTimestampInfo = new WeakMap, this.output = xx
      }
      onTrackClose(xx) {}
      validateTimestamp(xx, px, gx) {
        let Zx = this.trackTimestampInfo.get(xx);
        if (Zx) {
          if (gx && (Zx.maxTimestampBeforeLastKeyPacket = Zx.maxTimestamp), null !== Zx.maxTimestampBeforeLastKeyPacket && px < Zx.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${px}s, but largest timestamp is ${Zx.maxTimestampBeforeLastKeyPacket}s.`);
          Zx.maxTimestamp = Math.max(Zx.maxTimestamp, px)
        } else {
          if (!gx) throw new Error("First packet must be a key packet.");
          Zx = {
            maxTimestamp: px,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(xx, Zx)
        }
      }
    }
    var lx = gx(43736),
      Ix = gx(43729);
    var cx = gx(43752),
      vx = gx(43750);
    class dx {
      constructor(xx) {
        this.writer = xx, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(xx) {
        this.helperView.setUint32(0, xx, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(xx) {
        this.helperView.setUint32(0, Math.floor(xx / 2 ** 32), !1), this.helperView.setUint32(4, xx, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(xx) {
        for (let px = 0; px < xx.length; px++) this.helperView.setUint8(px % 8, xx.charCodeAt(px)), px % 8 === 7 && this.writer.write(this.helper);
        xx.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, xx.length % 8))
      }
      writeBox(xx) {
        if (this.offsets.set(xx, this.writer.getPos()), xx.contents && !xx.children) this.writeBoxHeader(xx, xx.size ?? xx.contents.byteLength + 8), this.writer.write(xx.contents);
        else {
          const px = this.writer.getPos();
          if (this.writeBoxHeader(xx, 0), xx.contents && this.writer.write(xx.contents), xx.children)
            for (const Px of xx.children) Px && this.writeBox(Px);
          const gx = this.writer.getPos(),
            Zx = xx.size ?? gx - px;
          this.writer.seek(px), this.writeBoxHeader(xx, Zx), this.writer.seek(gx)
        }
      }
      writeBoxHeader(xx, px) {
        this.writeU32(xx.largeSize ? 1 : px), this.writeAscii(xx.type), xx.largeSize && this.writeU64(px)
      }
      measureBoxHeader(xx) {
        return 8 + (xx.largeSize ? 8 : 0)
      }
      patchBox(xx) {
        const px = this.offsets.get(xx);
        (0, Fx.F)(void 0 !== px);
        const gx = this.writer.getPos();
        this.writer.seek(px), this.writeBox(xx), this.writer.seek(gx)
      }
      measureBox(xx) {
        if (xx.contents && !xx.children) {
          return this.measureBoxHeader(xx) + xx.contents.byteLength
        } {
          let px = this.measureBoxHeader(xx);
          if (xx.contents && (px += xx.contents.byteLength), xx.children)
            for (const gx of xx.children) gx && (px += this.measureBox(gx));
          return px
        }
      }
    }
    const Yx = new Uint8Array(8),
      qx = new DataView(Yx.buffer),
      hx = xx => [(xx % 256 + 256) % 256],
      nx = xx => (qx.setUint16(0, xx, !1), [Yx[0], Yx[1]]),
      ox = xx => (qx.setInt16(0, xx, !1), [Yx[0], Yx[1]]),
      Lx = xx => (qx.setUint32(0, xx, !1), [Yx[1], Yx[2], Yx[3]]),
      Tx = xx => (qx.setUint32(0, xx, !1), [Yx[0], Yx[1], Yx[2], Yx[3]]),
      Cx = xx => (qx.setInt32(0, xx, !1), [Yx[0], Yx[1], Yx[2], Yx[3]]),
      Hx = xx => (qx.setUint32(0, Math.floor(xx / 2 ** 32), !1), qx.setUint32(4, xx, !1), [Yx[0], Yx[1], Yx[2], Yx[3], Yx[4], Yx[5], Yx[6], Yx[7]]),
      Bx = xx => (qx.setInt32(0, Math.floor(xx / 2 ** 32), !1), qx.setUint32(4, xx, !1), [Yx[0], Yx[1], Yx[2], Yx[3], Yx[4], Yx[5], Yx[6], Yx[7]]),
      ex = xx => (qx.setInt16(0, 256 * xx, !1), [Yx[0], Yx[1]]),
      Xx = xx => (qx.setInt32(0, 65536 * xx, !1), [Yx[0], Yx[1], Yx[2], Yx[3]]),
      yx = xx => (qx.setInt32(0, 2 ** 30 * xx, !1), [Yx[0], Yx[1], Yx[2], Yx[3]]),
      Dx = (xx, px) => {
        const gx = [];
        let Zx = xx;
        do {
          let xx = 127 & Zx;
          Zx >>= 7, gx.length > 0 && (xx |= 128), gx.push(xx), void 0 !== px && px--
        } while (Zx > 0 || px);
        return gx.reverse()
      },
      Jx = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = Array(xx.length).fill(null).map(((px, gx) => xx.charCodeAt(gx)));
        return px && gx.push(0), gx
      },
      Qx = xx => [Xx(xx[0]), Xx(xx[1]), yx(xx[2]), Xx(xx[3]), Xx(xx[4]), yx(xx[5]), Xx(xx[6]), Xx(xx[7]), yx(xx[8])],
      Kx = (xx, px, gx) => ({
        type: xx,
        contents: px && new Uint8Array(px.flat(10)),
        children: gx
      }),
      Wx = (xx, px, gx, Zx, Px) => Kx(xx, [hx(px), Lx(gx), Zx ?? []], Px),
      tx = () => Kx("styp", [Jx("iso5"), Tx(0), Jx("iso5"), Jx("iso6"), Jx("mp41"), Jx("cmfc"), Jx("dash")]),
      Ox = (xx, px) => {
        const gx = Math.max(0, xx.minWrittenTimestamp);
        let Zx = Math.max(0, xx.maxWrittenEndTimestamp - gx);
        return Number.isFinite(Zx) || (Zx = 0), Wx("sidx", 1, 0, [Tx(1), Tx(sg), Hx(wg(gx, sg)), Hx(0), nx(0), nx(1), Tx(2147483647 & px), Tx(wg(Zx, sg)), Tx(0)])
      },
      Vx = xx => ({
        type: "mdat",
        largeSize: xx
      }),
      Mx = xx => Kx("moov", void 0, [Gx(xx.creationTime, xx.trackDatas), ...xx.trackDatas.map((px => Sx(px, xx.creationTime))), xx.isFragmented ? ep(xx.trackDatas) : null, ip(xx)]),
      Gx = (xx, px) => {
        const gx = Math.max(0, ...px.map((xx => Math.max(0, wg(Ng(xx), sg) + wg(xx.startTimestampOffset ?? 0, sg))))),
          Zx = Math.max(0, ...px.map((xx => xx.track.id))) + 1,
          Px = !(0, Fx.dc)(xx) || !(0, Fx.dc)(gx),
          Ux = Px ? Hx : Tx;
        return Wx("mvhd", +Px, 0, [Ux(xx), Ux(xx), Tx(sg), Ux(gx), Xx(1), ex(1), Array(10).fill(0), Qx(Fx.h), Array(24).fill(0), Tx(Zx)])
      },
      Sx = (xx, px) => {
        const gx = ag(xx),
          Zx = null !== xx.startTimestampOffset && 0 !== xx.startTimestampOffset;
        return Kx("trak", void 0, [ux(xx, px), Zx ? ix(xx) : null, rx(xx, px), void 0 !== gx.name ? Kx("udta", void 0, [Kx("name", [...Fx.md.encode(gx.name)])]) : null])
      },
      ux = (xx, px) => {
        const gx = Math.max(0, wg(Ng(xx), sg) + wg(xx.startTimestampOffset ?? 0, sg)),
          Zx = !(0, Fx.dc)(px) || !(0, Fx.dc)(gx),
          Px = Zx ? Hx : Tx;
        let Ux;
        if ("video" === xx.type && xx.track.metadata.transformationMatrix) Ux = xx.track.metadata.transformationMatrix;
        else if ("video" === xx.type) {
          const {
            rotation: px,
            flip: gx
          } = xx.track.metadata, Zx = (0, Fx.wc)((0, Fx.Sc)(px ?? 0), (0, Fx.Yc)(gx ? -1 : 1, 1));
          Ux = (0, Fx.S)(Zx, xx.info.width, xx.info.height)
        } else Ux = Fx.h;
        let bx = 2;
        !1 !== xx.track.metadata.disposition?.default && (bx |= 1);
        const fx = "video" === xx.type ? 0 : "audio" === xx.type ? 1 : "subtitle" === xx.type ? 2 : (0, Fx.B)(xx);
        return Wx("tkhd", +Zx, bx, [Px(px), Px(px), Tx(xx.track.id), Tx(0), Px(gx), Array(8).fill(0), nx(0), nx(fx), ex("audio" === xx.type ? 1 : 0), nx(0), Qx(Ux), Xx("video" === xx.type ? xx.info.width : 0), Xx("video" === xx.type ? xx.info.height : 0)])
      },
      ix = xx => {
        const px = xx.startTimestampOffset;
        if ((0, Fx.F)(null !== px), px > 0) {
          const gx = wg(px, sg),
            Zx = wg(Ng(xx), sg),
            Px = !(0, Fx.dc)(gx) || !(0, Fx.dc)(Zx),
            Ux = Px ? Hx : Tx,
            bx = Px ? Bx : Cx;
          return Kx("edts", void 0, [Wx("elst", Px ? 1 : 0, 0, [Tx(2), Ux(gx), bx(-1), Xx(1), Ux(Zx), bx(0), Xx(1)])])
        } {
          const gx = wg(-px, xx.timescale),
            Zx = Math.max(0, wg(Ng(xx), sg) + wg(px, sg)),
            Px = !(0, Fx.Ub)(gx) || !(0, Fx.dc)(Zx),
            Ux = Px ? Hx : Tx,
            bx = Px ? Bx : Cx;
          return Kx("edts", void 0, [Wx("elst", Px ? 1 : 0, 0, [Tx(1), Ux(Zx), bx(gx), Xx(1)])])
        }
      },
      rx = (xx, px) => Kx("mdia", void 0, [mx(xx, px), Rx(!0, Ex[xx.type], jx[xx.type]), Ax(xx)]),
      mx = (xx, px) => {
        const gx = wg(Ng(xx), xx.timescale),
          Zx = !(0, Fx.dc)(px) || !(0, Fx.dc)(gx),
          Px = Zx ? Hx : Tx;
        return Wx("mdhd", +Zx, 0, [Px(px), Px(px), Tx(xx.timescale), Px(gx), nx(Fg(xx.track.metadata.languageCode ?? Fx.v)), nx(0)])
      },
      Ex = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      jx = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Rx = function(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Wx("hdlr", 0, 0, [xx ? Jx("mhlr") : Tx(0), Jx(px), Jx(Zx), Tx(0), Tx(0), Jx(gx, !0)])
      },
      Ax = xx => Kx("minf", void 0, [xp[xx.type](), pp(), Pp(xx)]),
      xp = {
        video: () => Wx("vmhd", 0, 1, [nx(0), nx(0), nx(0), nx(0)]),
        audio: () => Wx("smhd", 0, 0, [nx(0), nx(0)]),
        subtitle: () => Wx("nmhd", 0, 0)
      },
      pp = () => Kx("dinf", void 0, [gp()]),
      gp = () => Wx("dref", 0, 0, [Tx(1)], [Zp()]),
      Zp = () => Wx("url ", 0, 1),
      Pp = xx => {
        const px = xx.compositionTimeOffsetTable.length > 1 || xx.compositionTimeOffsetTable.some((xx => 0 !== xx.sampleCompositionTimeOffset));
        return Kx("stbl", void 0, [Up(xx), np(xx), px ? Hp(xx) : null, px ? Bp(xx) : null, Lp(xx), Tp(xx), Cp(xx), op(xx)])
      },
      Up = xx => {
        let px;
        if ("video" === xx.type) px = bp(pg(xx.track.source._codec, xx.info.decoderConfig.codec), xx);
        else if ("audio" === xx.type) {
          const gx = Zg(xx.track.source._codec, xx.info.decoderConfig.codec, xx.muxer.isQuickTime);
          (0, Fx.F)(gx), px = sp(gx, xx)
        } else "subtitle" === xx.type && (px = hp(Ug[xx.track.source._codec], xx));
        return (0, Fx.F)(px), Wx("stsd", 0, 0, [Tx(1)], [px])
      },
      bp = (xx, px) => Kx(xx, [Array(6).fill(0), nx(1), nx(0), nx(0), Array(12).fill(0), nx(px.info.width), nx(px.info.height), Tx(4718592), Tx(4718592), Tx(0), nx(1), hx(vx.d.length), Jx(vx.d), Array(31 - vx.d.length).fill(0), nx(px.info.hasAlphaChannel ? 32 : 24), ox(65535)], [gg[px.track.source._codec]?.(px) ?? null, fp(px), (0, Fx.eb)(px.info.decoderConfig.colorSpace) ? null : zp(px), Fp(px)]),
      Fp = xx => 0 === xx.avgBitrate && 0 === xx.maxBitrate ? null : Kx("btrt", [Tx(0), Tx(xx.maxBitrate), Tx(xx.avgBitrate)]),
      fp = xx => xx.info.pixelAspectRatio.num === xx.info.pixelAspectRatio.den ? null : Kx("pasp", [Tx(xx.info.pixelAspectRatio.num), Tx(xx.info.pixelAspectRatio.den)]),
      zp = xx => {
        const px = xx.info.decoderConfig.colorSpace;
        return Kx("colr", [Jx(xx.muxer.isQuickTime ? "nclc" : "nclx"), nx(null != px?.primaries ? Fx.d[px.primaries] : 2), nx(null != px?.transfer ? Fx.t[px.transfer] : 2), nx(null != px?.matrix ? Fx.k[px.matrix] : 2), xx.muxer.isQuickTime ? [] : hx((px?.fullRange ? 1 : 0) << 7)])
      },
      kp = xx => {
        if (!xx.info.decoderConfig) return null;
        const px = xx.info.decoderConfig,
          gx = px.codec.split("."),
          Zx = Number(gx[1]),
          Px = Number(gx[2]),
          Ux = (Number(gx[3]) << 4) + ((gx[4] ? Number(gx[4]) : 1) << 1) + (gx[8] ? Number(gx[8]) : Number(px.colorSpace?.fullRange ?? 0)),
          bx = gx[5] ? Number(gx[5]) : px.colorSpace?.primaries ? Fx.d[px.colorSpace.primaries] : 1,
          fx = gx[6] ? Number(gx[6]) : px.colorSpace?.transfer ? Fx.t[px.colorSpace.transfer] : 1,
          zx = gx[7] ? Number(gx[7]) : px.colorSpace?.matrix ? Fx.k[px.colorSpace.matrix] : 1;
        return Wx("vpcC", 1, 0, [hx(Zx), hx(Px), hx(Ux), hx(bx), hx(fx), hx(zx), nx(0)])
      },
      sp = (xx, px) => {
        let gx, Zx = 0,
          Ux = 16;
        const bx = Px.q.includes(px.track.source._codec);
        if (bx) {
          const xx = px.track.source._codec,
            {
              sampleSize: gx
            } = (0, Px.T)(xx);
          Ux = 8 * gx, Ux > 16 && (Zx = 1)
        }
        if (px.muxer.isQuickTime && (Zx = 1), 0 === Zx) gx = [Array(6).fill(0), nx(1), nx(Zx), nx(0), Tx(0), nx(px.info.numberOfChannels), nx(Ux), nx(0), nx(0), nx(px.info.sampleRate < 65536 ? px.info.sampleRate : 0), nx(0)];
        else {
          const xx = bx ? 0 : -2;
          gx = [Array(6).fill(0), nx(1), nx(Zx), nx(0), Tx(0), nx(px.info.numberOfChannels), nx(Math.min(Ux, 16)), ox(xx), nx(0), nx(px.info.sampleRate < 65536 ? px.info.sampleRate : 0), nx(0), bx ? [Tx(1), Tx(Ux / 8), Tx(px.info.numberOfChannels * Ux / 8)] : [Tx(0), Tx(0), Tx(0)], Tx(2)]
        }
        return Kx(xx, gx, [Pg(px.track.source._codec, px.muxer.isQuickTime)?.(px) ?? null, Fp(px)])
      },
      ap = xx => {
        let px;
        switch (xx.track.source._codec) {
          case "aac":
            px = 64;
            break;
          case "mp3":
            px = 107;
            break;
          case "vorbis":
            px = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${xx.track.source._codec}`)
        }
        let gx = [...hx(px), ...hx(21), ...Lx(0), ...Tx(xx.maxBitrate), ...Tx(xx.avgBitrate)];
        if (xx.info.decoderConfig.description) {
          const px = (0, Fx.td)(xx.info.decoderConfig.description);
          gx = [...gx, ...hx(5), ...Dx(px.byteLength), ...px]
        }
        return gx = [...nx(1), ...hx(0), ...hx(4), ...Dx(gx.length), ...gx, ...hx(6), ...hx(1), ...hx(2)], gx = [...hx(3), ...Dx(gx.length), ...gx], Wx("esds", 0, 0, gx)
      },
      wp = xx => Kx("wave", void 0, [Np(xx), lp(xx), Kx("\0\0\0\0")]),
      Np = xx => Kx("frma", [Jx(Zg(xx.track.source._codec, xx.info.decoderConfig.codec, xx.muxer.isQuickTime))]),
      lp = xx => {
        const {
          littleEndian: px
        } = (0, Px.T)(xx.track.source._codec);
        return Kx("enda", [nx(+px)])
      },
      Ip = xx => {
        let px = xx.info.numberOfChannels,
          gx = 3840,
          Zx = xx.info.sampleRate,
          Px = 0,
          Ux = 0,
          bx = new Uint8Array(0);
        const fx = xx.info.decoderConfig?.description;
        if (fx) {
          (0, Fx.F)(fx.byteLength >= 18);
          const xx = (0, Fx.td)(fx),
            zx = (0, lx.mb)(xx);
          px = zx.outputChannelCount, gx = zx.preSkip, Zx = zx.inputSampleRate, Px = zx.outputGain, Ux = zx.channelMappingFamily, zx.channelMappingTable && (bx = zx.channelMappingTable)
        }
        return Kx("dOps", [hx(0), hx(px), nx(gx), Tx(Zx), ox(Px), hx(Ux), ...bx])
      },
      cp = xx => {
        const px = xx.info.decoderConfig?.description;
        (0, Fx.F)(px);
        const gx = (0, Fx.td)(px);
        return Wx("dfLa", 0, 0, [...gx.subarray(4)])
      },
      vp = xx => {
        const {
          littleEndian: px,
          sampleSize: gx
        } = (0, Px.T)(xx.track.source._codec);
        return Wx("pcmC", 0, 0, [hx(+px), hx(8 * gx)])
      },
      dp = xx => {
        (0, Fx.F)(xx.info.primingPacket);
        const px = (0, lx.eb)(xx.info.primingPacket.data);
        if (!px) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const gx = new Uint8Array(3),
          Zx = new Ix.d(gx);
        return Zx.writeBits(2, px.fscod), Zx.writeBits(5, px.bsid), Zx.writeBits(3, px.bsmod), Zx.writeBits(3, px.acmod), Zx.writeBits(1, px.lfeon), Zx.writeBits(5, px.bitRateCode), Zx.writeBits(5, 0), Kx("dac3", [...gx])
      },
      Yp = xx => {
        (0, Fx.F)(xx.info.primingPacket);
        const px = (0, lx.hb)(xx.info.primingPacket.data);
        if (!px) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let gx = 16;
        for (const bx of px.substreams) gx += 23, bx.numDepSub > 0 ? gx += 9 : gx += 1;
        const Zx = Math.ceil(gx / 8),
          Px = new Uint8Array(Zx),
          Ux = new Ix.d(Px);
        Ux.writeBits(13, px.dataRate), Ux.writeBits(3, px.substreams.length - 1);
        for (const bx of px.substreams) Ux.writeBits(2, bx.fscod), Ux.writeBits(5, bx.bsid), Ux.writeBits(1, 0), Ux.writeBits(1, 0), Ux.writeBits(3, bx.bsmod), Ux.writeBits(3, bx.acmod), Ux.writeBits(1, bx.lfeon), Ux.writeBits(3, 0), Ux.writeBits(4, bx.numDepSub), bx.numDepSub > 0 ? Ux.writeBits(9, bx.chanLoc) : Ux.writeBits(1, 0);
        return Kx("dec3", [...Px])
      },
      qp = xx => {
        (0, Fx.F)(xx.info.primingPacket);
        const px = (0, lx.gb)(xx.info.primingPacket.data);
        if (!px) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Kx("ddts", [...(0, lx.u)(px)])
      },
      hp = (xx, px) => Kx(xx, [Array(6).fill(0), nx(1)], [bg[px.track.source._codec](px), Fp(px)]),
      np = xx => Wx("stts", 0, 0, [Tx(xx.timeToSampleTable.length), xx.timeToSampleTable.map((xx => [Tx(xx.sampleCount), Tx(xx.sampleDelta)]))]),
      op = xx => {
        if (xx.samples.every((xx => "key" === xx.type))) return null;
        const px = [...xx.samples.entries()].filter((xx => {
          let [, px] = xx;
          return "key" === px.type
        }));
        return Wx("stss", 0, 0, [Tx(px.length), px.map((xx => {
          let [px] = xx;
          return Tx(px + 1)
        }))])
      },
      Lp = xx => Wx("stsc", 0, 0, [Tx(xx.compactlyCodedChunkTable.length), xx.compactlyCodedChunkTable.map((xx => [Tx(xx.firstChunk), Tx(xx.samplesPerChunk), Tx(1)]))]),
      Tp = xx => {
        if ("audio" === xx.type && xx.info.requiresPcmTransformation) {
          const {
            sampleSize: px
          } = (0, Px.T)(xx.track.source._codec);
          return Wx("stsz", 0, 0, [Tx(px * xx.info.numberOfChannels), Tx(xx.samples.reduce(((px, gx) => px + wg(gx.duration, xx.timescale)), 0))])
        }
        return Wx("stsz", 0, 0, [Tx(0), Tx(xx.samples.length), xx.samples.map((xx => Tx(xx.size)))])
      },
      Cp = xx => xx.finalizedChunks.length > 0 && (0, Fx.mc)(xx.finalizedChunks).offset >= 2 ** 32 ? Wx("co64", 0, 0, [Tx(xx.finalizedChunks.length), xx.finalizedChunks.map((xx => Hx(xx.offset)))]) : Wx("stco", 0, 0, [Tx(xx.finalizedChunks.length), xx.finalizedChunks.map((xx => Tx(xx.offset)))]),
      Hp = xx => Wx("ctts", 1, 0, [Tx(xx.compositionTimeOffsetTable.length), xx.compositionTimeOffsetTable.map((xx => [Tx(xx.sampleCount), Cx(xx.sampleCompositionTimeOffset)]))]),
      Bp = xx => {
        let px = 1 / 0,
          gx = -1 / 0,
          Zx = 1 / 0,
          Px = -1 / 0;
        (0, Fx.F)(xx.compositionTimeOffsetTable.length > 0), (0, Fx.F)(xx.samples.length > 0);
        for (let bx = 0; bx < xx.compositionTimeOffsetTable.length; bx++) {
          const Zx = xx.compositionTimeOffsetTable[bx];
          px = Math.min(px, Zx.sampleCompositionTimeOffset), gx = Math.max(gx, Zx.sampleCompositionTimeOffset)
        }
        for (let bx = 0; bx < xx.samples.length; bx++) {
          const px = xx.samples[bx];
          Zx = Math.min(Zx, wg(px.timestamp, xx.timescale)), Px = Math.max(Px, wg(px.timestamp + px.duration, xx.timescale))
        }
        const Ux = Math.max(-px, 0);
        return Px >= 2 ** 31 ? null : Wx("cslg", 0, 0, [Cx(Ux), Cx(px), Cx(gx), Cx(Zx), Cx(Px)])
      },
      ep = xx => Kx("mvex", void 0, xx.map(Xp)),
      Xp = xx => Wx("trex", 0, 0, [Tx(xx.track.id), Tx(1), Tx(0), Tx(0), Tx(0)]),
      yp = (xx, px) => Kx("moof", void 0, [Dp(xx), ...px.map(Qp)]),
      Dp = xx => Wx("mfhd", 0, 0, [Tx(xx)]),
      Jp = xx => {
        let px = 0,
          gx = 0;
        const Zx = "delta" === xx.type;
        return gx |= +Zx, px |= Zx ? 1 : 2, px << 24 | gx << 16
      },
      Qp = xx => Kx("traf", void 0, [Kp(xx), Wp(xx), tp(xx)]),
      Kp = xx => {
        (0, Fx.F)(xx.currentChunk);
        let px = 0;
        px |= 8, px |= 16, px |= 32, px |= 131072;
        const gx = xx.currentChunk.samples[1] ?? xx.currentChunk.samples[0],
          Zx = {
            duration: gx.timescaleUnitsToNextSample,
            size: gx.size,
            flags: Jp(gx)
          };
        return Wx("tfhd", 0, 131128, [Tx(xx.track.id), Tx(Zx.duration), Tx(Zx.size), Tx(Zx.flags)])
      },
      Wp = xx => ((0, Fx.F)(xx.currentChunk), Wx("tfdt", 1, 0, [Hx(wg(xx.currentChunk.startTimestamp, xx.timescale))])),
      tp = xx => {
        (0, Fx.F)(xx.currentChunk);
        const px = xx.currentChunk.samples.map((xx => xx.timescaleUnitsToNextSample)),
          gx = xx.currentChunk.samples.map((xx => xx.size)),
          Zx = xx.currentChunk.samples.map(Jp),
          Px = xx.currentChunk.samples.map((px => wg(px.timestamp - px.decodeTimestamp, xx.timescale))),
          Ux = new Set(px),
          bx = new Set(gx),
          fx = new Set(Zx),
          zx = new Set(Px),
          kx = 2 === fx.size && Zx[0] !== Zx[1],
          sx = Ux.size > 1,
          ax = bx.size > 1,
          wx = !kx && fx.size > 1,
          Nx = zx.size > 1 || [...zx].some((xx => 0 !== xx));
        let lx = 0;
        return lx |= 1, lx |= 4 * +kx, lx |= 256 * +sx, lx |= 512 * +ax, lx |= 1024 * +wx, lx |= 2048 * +Nx, Wx("trun", 1, lx, [Tx(xx.currentChunk.samples.length), Tx(xx.currentChunk.offset - xx.currentChunk.moofOffset || 0), kx ? Tx(Zx[0]) : [], xx.currentChunk.samples.map(((xx, Ux) => [sx ? Tx(px[Ux]) : [], ax ? Tx(gx[Ux]) : [], wx ? Tx(Zx[Ux]) : [], Nx ? Cx(Px[Ux]) : []]))])
      },
      Op = xx => Wx("tfra", 1, 0, [Tx(xx.track.id), Tx(63), Tx(xx.finalizedChunks.length), xx.finalizedChunks.map((px => [Hx(wg(px.samples[0].timestamp, xx.timescale)), Hx(px.moofOffset), Tx(px.trafIndex + 1), Tx(1), Tx(1)]))]),
      Vp = () => Wx("mfro", 0, 0, [Tx(0)]),
      Mp = () => Kx("vtte"),
      Gp = (xx, px, gx, Zx, Px) => Kx("vttc", void 0, [null !== Px ? Kx("vsid", [Cx(Px)]) : null, null !== gx ? Kx("iden", [...Fx.md.encode(gx)]) : null, null !== px ? Kx("ctim", [...Fx.md.encode((0, cx.e)(px))]) : null, null !== Zx ? Kx("sttg", [...Fx.md.encode(Zx)]) : null, Kx("payl", [...Fx.md.encode(xx)])]),
      Sp = xx => Kx("vtta", [...Fx.md.encode(xx)]),
      ip = xx => {
        const px = [],
          gx = xx.format._options.metadataFormat ?? "auto",
          Zx = xx.output._metadataTags;
        if ("mdir" === gx || "auto" === gx && !xx.isQuickTime) {
          const xx = Rp(Zx);
          xx && px.push(xx)
        } else if ("mdta" === gx) {
          const xx = Ap(Zx);
          xx && px.push(xx)
        } else("udta" === gx || "auto" === gx && xx.isQuickTime) && rp(px, xx.output._metadataTags);
        return 0 === px.length ? null : Kx("udta", void 0, px)
      },
      rp = (xx, px) => {
        for (const {
            key: gx,
            value: Zx
          }
          of(0, Fx.lc)(px)) switch (gx) {
          case "title":
            xx.push(mp("\xa9nam", Zx));
            break;
          case "description":
            xx.push(mp("\xa9des", Zx));
            break;
          case "artist":
            xx.push(mp("\xa9ART", Zx));
            break;
          case "album":
            xx.push(mp("\xa9alb", Zx));
            break;
          case "albumArtist":
            xx.push(mp("albr", Zx));
            break;
          case "genre":
            xx.push(mp("\xa9gen", Zx));
            break;
          case "date":
            xx.push(mp("\xa9day", Zx.toISOString().slice(0, 10)));
            break;
          case "comment":
            xx.push(mp("\xa9cmt", Zx));
            break;
          case "lyrics":
            xx.push(mp("\xa9lyr", Zx));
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
            (0, Fx.B)(gx)
        }
        if (px.raw)
          for (const gx in px.raw) {
            const Zx = px.raw[gx];
            null == Zx || 4 !== gx.length || xx.some((xx => xx.type === gx)) || ("string" === typeof Zx ? xx.push(mp(gx, Zx)) : Zx instanceof Uint8Array && xx.push(Kx(gx, Array.from(Zx))))
          }
      },
      mp = (xx, px) => {
        const gx = Fx.md.encode(px);
        return Kx(xx, [nx(gx.length), nx(Fg("und")), Array.from(gx)])
      },
      Ep = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      jp = (xx, px) => {
        const gx = [];
        for (const {
            key: Zx,
            value: Px
          }
          of(0, Fx.lc)(xx)) switch (Zx) {
          case "title":
            gx.push({
              key: px ? "title" : "\xa9nam",
              value: xg(Px)
            });
            break;
          case "description":
            gx.push({
              key: px ? "description" : "\xa9des",
              value: xg(Px)
            });
            break;
          case "artist":
            gx.push({
              key: px ? "artist" : "\xa9ART",
              value: xg(Px)
            });
            break;
          case "album":
            gx.push({
              key: px ? "album" : "\xa9alb",
              value: xg(Px)
            });
            break;
          case "albumArtist":
            gx.push({
              key: px ? "album_artist" : "aART",
              value: xg(Px)
            });
            break;
          case "comment":
            gx.push({
              key: px ? "comment" : "\xa9cmt",
              value: xg(Px)
            });
            break;
          case "genre":
            gx.push({
              key: px ? "genre" : "\xa9gen",
              value: xg(Px)
            });
            break;
          case "beatsPerMinute":
            px || gx.push({
              key: "tmpo",
              value: Kx("data", [Tx(21), Tx(0), nx(Px)])
            });
            break;
          case "lyrics":
            gx.push({
              key: px ? "lyrics" : "\xa9lyr",
              value: xg(Px)
            });
            break;
          case "date":
            gx.push({
              key: px ? "date" : "\xa9day",
              value: xg(Px.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const xx of Px) "coverFront" === xx.kind && gx.push({
              key: "covr",
              value: Kx("data", [Tx(Ep[xx.mimeType] ?? 0), Tx(0), Array.from(xx.data)])
            });
            break;
          case "trackNumber":
            if (px) {
              const px = void 0 !== xx.tracksTotal ? `${Px}/${xx.tracksTotal}` : Px.toString();
              gx.push({
                key: "track",
                value: xg(px)
              })
            } else gx.push({
              key: "trkn",
              value: Kx("data", [Tx(0), Tx(0), nx(0), nx(Px), nx(xx.tracksTotal ?? 0), nx(0)])
            });
            break;
          case "discNumber":
            px || gx.push({
              key: "disc",
              value: Kx("data", [Tx(0), Tx(0), nx(0), nx(Px), nx(xx.discsTotal ?? 0), nx(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Fx.B)(Zx)
        }
        if (xx.raw)
          for (const Zx in xx.raw) {
            const Px = xx.raw[Zx];
            null == Px || !px && 4 !== Zx.length || gx.some((xx => xx.key === Zx)) || ("string" === typeof Px ? gx.push({
              key: Zx,
              value: xg(Px)
            }) : Px instanceof Uint8Array ? gx.push({
              key: Zx,
              value: Kx("data", [Tx(0), Tx(0), Array.from(Px)])
            }) : Px instanceof wx.f && gx.push({
              key: Zx,
              value: Kx("data", [Tx(Ep[Px.mimeType] ?? 0), Tx(0), Array.from(Px.data)])
            }))
          }
        return gx
      },
      Rp = xx => {
        const px = jp(xx, !1);
        return 0 === px.length ? null : Wx("meta", 0, 0, void 0, [Rx(!1, "mdir", "", "appl"), Kx("ilst", void 0, px.map((xx => Kx(xx.key, void 0, [xx.value]))))])
      },
      Ap = xx => {
        const px = jp(xx, !0);
        return 0 === px.length ? null : Kx("meta", void 0, [Rx(!1, "mdta", ""), Wx("keys", 0, 0, [Tx(px.length)], px.map((xx => Kx("mdta", [...Fx.md.encode(xx.key)])))), Kx("ilst", void 0, px.map(((xx, px) => {
          const gx = String.fromCharCode(...Tx(px + 1));
          return Kx(gx, void 0, [xx.value])
        })))])
      },
      xg = xx => Kx("data", [Tx(1), Tx(0), ...Fx.md.encode(xx)]),
      pg = (xx, px) => {
        switch (xx) {
          case "avc":
            return px.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return px
        }
      },
      gg = {
        avc: xx => xx.info.decoderConfig && Kx("avcC", [...(0, Fx.td)(xx.info.decoderConfig.description)]),
        hevc: xx => xx.info.decoderConfig && Kx("hvcC", [...(0, Fx.td)(xx.info.decoderConfig.description)]),
        vp8: kp,
        vp9: kp,
        av1: xx => Kx("av1C", (0, Px.I)(xx.info.decoderConfig.codec)),
        prores: null
      },
      Zg = (xx, px, gx) => {
        switch (xx) {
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
            return px
        }
        if (gx) switch (xx) {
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
        } else switch (xx) {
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
      Pg = (xx, px) => {
        switch (xx) {
          case "aac":
          case "mp3":
          case "vorbis":
            return ap;
          case "opus":
            return Ip;
          case "flac":
            return cp;
          case "ac3":
            return dp;
          case "eac3":
            return Yp;
          case "dts":
            return qp
        }
        if (px) switch (xx) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return wp
        } else switch (xx) {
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
            return vp
        }
        return null
      },
      Ug = {
        webvtt: "wvtt"
      },
      bg = {
        webvtt: xx => Kx("vttC", [...Fx.md.encode(xx.info.config.description)])
      },
      Fg = xx => {
        (0, Fx.F)(3 === xx.length);
        let px = 0;
        for (let gx = 0; gx < 3; gx++) px <<= 5, px += xx.charCodeAt(gx) - 96;
        return px
      };
    var fg = gx(43760),
      zg = gx(43762);
    const kg = xx => {
        const px = xx.filePos,
          gx = kx(xx, 9),
          Zx = new Ix.d(gx);
        if (4095 !== Zx.readBits(12)) return null;
        Zx.skipBits(1);
        if (0 !== Zx.readBits(2)) return null;
        const Px = Zx.readBits(1),
          Ux = Zx.readBits(2) + 1,
          bx = Zx.readBits(4);
        if (15 === bx) return null;
        Zx.skipBits(1);
        const Fx = Zx.readBits(3);
        if (0 === Fx) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Zx.skipBits(1), Zx.skipBits(1), Zx.skipBits(1), Zx.skipBits(1);
        const fx = Zx.readBits(13);
        Zx.skipBits(11);
        const zx = Zx.readBits(2) + 1;
        if (1 !== zx) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let sx = null;
        return 1 === Px ? xx.filePos -= 2 : sx = Zx.readBits(16), {
          objectType: Ux,
          samplingFrequencyIndex: bx,
          channelConfiguration: Fx,
          frameLength: fx,
          numberOfAacFrames: zx,
          crcCheck: sx,
          startPos: px
        }
      },
      sg = 57600,
      ag = xx => {
        const px = {},
          gx = xx.track;
        return void 0 !== gx.metadata.name && (px.name = gx.metadata.name), px
      },
      wg = function(xx, px) {
        const gx = xx * px;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(gx) : gx
      },
      Ng = xx => {
        if (0 === xx.samples.length) return 0;
        let px = 1 / 0,
          gx = -1 / 0;
        for (let Zx = 0; Zx < xx.samples.length; Zx++) {
          const Px = xx.samples[Zx];
          Px.timestamp < px && (px = Px.timestamp), Px.timestamp + Px.duration > gx && (gx = Px.timestamp + Px.duration)
        }
        return px === 1 / 0 ? 0 : gx - px
      };
    class lg extends Nx {
      constructor(xx, px) {
        super(xx), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new zg.b, this.auxWriter = new fg.d(this.auxTarget, !1), this.auxBoxWriter = new dx(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Fx.Gc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = px, this.formatOptions = {
          ...px._options
        }, this.isQuickTime = px instanceof Wg, this.isCmaf = px instanceof Kg, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (px instanceof Kg ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const xx = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((xx => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : xx instanceof zg.b)), this.boxWriter = new dx(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof zg.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const xx = await this.output._getInitTarget(),
            px = new fg.d(xx, !0);
          px.start(), this.initWriter = px, this.initBoxWriter = new dx(px)
        }
        const px = this.output.tracks.some((xx => xx.isVideoTrack() && "avc" === xx.source._codec));
        {
          const xx = this.initBoxWriter ?? this.boxWriter;
          if ((0, Fx.F)(xx), this.formatOptions.onFtyp && xx.writer.startTrackingWrites(), xx.writeBox((xx => {
              const px = 512;
              return xx.isQuickTime ? Kx("ftyp", [Jx("qt  "), Tx(px), Jx("qt  ")]) : xx.fragmented ? xx.cmaf ? Kx("ftyp", [Jx("iso5"), Tx(px), Jx("iso5"), Jx("iso6"), Jx("mp41"), Jx("cmfc"), Jx("dash")]) : Kx("ftyp", [Jx("iso5"), Tx(px), Jx("iso5"), Jx("iso6"), Jx("mp41")]) : Kx("ftyp", [Jx("isom"), Tx(px), Jx("isom"), xx.holdsAvc ? Jx("avc1") : [], Jx("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: px,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: px,
              start: gx
            } = xx.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(px, gx)
          }
          this.ftypSize = xx.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const gx of this.output.tracks)
            if (void 0 === gx.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Fx.F)(this.writer), (0, Fx.F)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Vx(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const gx of this.output.tracks) gx.isVideoTrack() && gx.metadata.decoderConfig ? this.getVideoTrackData(gx, gx.metadata.primingPacket ?? null, {
          decoderConfig: gx.metadata.decoderConfig
        }) : gx.isAudioTrack() && gx.metadata.decoderConfig && this.getAudioTrackData(gx, gx.metadata.primingPacket ?? null, {
          decoderConfig: gx.metadata.decoderConfig
        });
        xx()
      }
      allTracksAreKnown() {
        for (const xx of this.output.tracks)
          if (!xx.source._closed && !this.trackDatas.some((px => px.track === xx))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const xx = this.trackDatas.map((xx => {
          if ("video" === xx.type) return xx.info.decoderConfig.codec;
          if ("audio" === xx.type) return xx.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [xx.track.source._codec]
        }));
        return (xx => {
          let px = (xx.hasVideo ? "video/" : xx.hasAudio ? "audio/" : "application/") + (xx.isQuickTime ? "quicktime" : "mp4");
          xx.codecStrings.length > 0 && (px += `; codecs="${[...new Set(xx.codecStrings)].join(", ")}"`);
          return px
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((xx => "video" === xx.type)),
          hasAudio: this.trackDatas.some((xx => "audio" === xx.type)),
          codecStrings: xx
        })
      }
      getVideoTrackData(xx, px, gx) {
        const Zx = this.trackDatas.find((px => px.track === xx));
        if (Zx) return Zx;
        (0, Px.X)(gx, xx.source._codec), (0, Fx.F)(gx), (0, Fx.F)(gx.decoderConfig);
        const Ux = {
          ...gx.decoderConfig
        };
        (0, Fx.F)(void 0 !== Ux.codedWidth), (0, Fx.F)(void 0 !== Ux.codedHeight);
        let bx = !1;
        if ("avc" !== xx.source._codec || Ux.description) {
          if ("hevc" === xx.source._codec && !Ux.description) {
            if (!px) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const xx = (0, lx.P)(px.data);
            if (!xx) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Ux.description = (0, lx.vb)(xx), bx = !0
          }
        } else {
          if (!px) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const xx = (0, lx.J)(px.data);
          if (!xx) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Ux.description = (0, lx.rb)(xx), bx = !0
        }
        const fx = (0, Fx.ib)(1 / (xx.metadata.frameRate ?? sg), 1e6).den,
          zx = Ux.displayAspectWidth,
          kx = Ux.displayAspectHeight,
          sx = void 0 === zx || void 0 === kx ? {
            num: 1,
            den: 1
          } : (0, Fx.id)({
            num: zx * Ux.codedHeight,
            den: kx * Ux.codedWidth
          }),
          ax = "ap4h" === Ux.codec || "ap4x" === Ux.codec,
          wx = {
            muxer: this,
            track: xx,
            type: "video",
            info: {
              width: Ux.codedWidth,
              height: Ux.codedHeight,
              pixelAspectRatio: sx,
              decoderConfig: Ux,
              requiresAnnexBTransformation: bx,
              hasAlphaChannel: ax
            },
            timescale: fx,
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
            avgBitrate: xx.source._nominalBitrate ?? xx.metadata.averageBitrate ?? 0,
            maxBitrate: xx.source._nominalBitrate ?? xx.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(wx), this.trackDatas.sort(((xx, px) => xx.track.id - px.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), wx
      }
      getAudioTrackData(xx, px, gx) {
        const Ux = this.trackDatas.find((px => px.track === xx));
        if (Ux) return Ux;
        (0, Px.U)(gx, xx.source._codec), (0, Fx.F)(gx), (0, Fx.F)(gx.decoderConfig);
        const bx = {
          ...gx.decoderConfig
        };
        let zx = !1;
        if ("aac" === xx.source._codec && !bx.description) {
          if (!px) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const xx = kg(fx.tempFromBytes(px.data));
          if (!xx) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const gx = Zx.e[xx.samplingFrequencyIndex],
            Px = Zx.b[xx.channelConfiguration];
          if (void 0 === gx || void 0 === Px) throw new Error("Invalid ADTS frame header.");
          bx.description = (0, Zx.i)({
            objectType: xx.objectType,
            outputSampleRate: gx,
            outputNumberOfChannels: Px
          }), zx = !0
        }
        if (!px) {
          if ("ac3" === xx.source._codec || "eac3" === xx.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === xx.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const kx = {
          muxer: this,
          track: xx,
          type: "audio",
          info: {
            numberOfChannels: gx.decoderConfig.numberOfChannels,
            sampleRate: gx.decoderConfig.sampleRate,
            decoderConfig: bx,
            requiresPcmTransformation: !this.isFragmented && Px.q.includes(xx.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: zx,
            primingPacket: px
          },
          timescale: bx.sampleRate,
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
          avgBitrate: xx.source._nominalBitrate ?? xx.metadata.averageBitrate ?? 0,
          maxBitrate: xx.source._nominalBitrate ?? xx.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(kx), this.trackDatas.sort(((xx, px) => xx.track.id - px.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kx
      }
      getSubtitleTrackData(xx, px) {
        const gx = this.trackDatas.find((px => px.track === xx));
        if (gx) return gx;
        (0, Px.V)(px), (0, Fx.F)(px), (0, Fx.F)(px.config);
        const Zx = {
          muxer: this,
          track: xx,
          type: "subtitle",
          info: {
            config: px.config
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
          avgBitrate: xx.source._nominalBitrate ?? xx.metadata.averageBitrate ?? 0,
          maxBitrate: xx.source._nominalBitrate ?? xx.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Zx), this.trackDatas.sort(((xx, px) => xx.track.id - px.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zx
      }
      async addEncodedVideoPacket(xx, px, gx) {
        const Zx = await this.mutex.acquire();
        try {
          const Zx = this.getVideoTrackData(xx, px, gx);
          let Px = px.data;
          if (Zx.info.requiresAnnexBTransformation) {
            const xx = [...(0, lx.$)(Px)].map((xx => Px.subarray(xx.offset, xx.offset + xx.length)));
            if (0 === xx.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Px = (0, lx.y)(xx, 4)
          }
          this.validateTimestamp(Zx.track, px.timestamp, "key" === px.type);
          const Ux = this.createSampleForTrack(Zx, Px, px.timestamp, px.duration, px.type);
          await this.registerSample(Zx, Ux)
        } finally {
          Zx()
        }
      }
      async addEncodedAudioPacket(xx, px, gx) {
        const Zx = await this.mutex.acquire();
        try {
          const Zx = this.getAudioTrackData(xx, px, gx);
          let Ux = px.data;
          if (Zx.info.requiresAdtsStripping) {
            const xx = kg(fx.tempFromBytes(Ux));
            if (!xx) throw new Error("Expected ADTS frame, didn't get one.");
            const px = null === xx.crcCheck ? 7 : 9;
            Ux = Ux.subarray(px)
          }
          this.validateTimestamp(Zx.track, px.timestamp, "key" === px.type);
          let bx = px.timestamp,
            Fx = px.duration;
          if (Zx.info.requiresPcmTransformation) {
            const xx = (0, Px.T)(Zx.info.decoderConfig.codec).sampleSize * Zx.info.numberOfChannels;
            if (Fx = Ux.byteLength / xx / Zx.info.sampleRate, null !== Zx.info.expectedNextPcmPacketTimestamp) {
              const xx = bx - Zx.info.expectedNextPcmPacketTimestamp;
              if (xx < .01) bx = Zx.info.expectedNextPcmPacketTimestamp;
              else {
                const px = await this.padWithSilence(Zx, Zx.info.expectedNextPcmPacketTimestamp, xx);
                bx = Zx.info.expectedNextPcmPacketTimestamp + px
              }
            }
            Zx.info.expectedNextPcmPacketTimestamp = bx + Fx
          }
          const zx = this.createSampleForTrack(Zx, Ux, bx, Fx, px.type);
          await this.registerSample(Zx, zx)
        } finally {
          Zx()
        }
      }
      async padWithSilence(xx, px, gx) {
        const Zx = wg(gx, xx.timescale);
        if (gx = Zx / xx.timescale, Zx > 0) {
          const {
            sampleSize: Ux,
            silentValue: bx
          } = (0, Px.T)(xx.info.decoderConfig.codec), Fx = Zx * xx.info.numberOfChannels, fx = new Uint8Array(Ux * Fx).fill(bx), zx = this.createSampleForTrack(xx, new Uint8Array(fx.buffer), px, gx, "key");
          await this.registerSample(xx, zx)
        }
        return gx
      }
      async addSubtitleCue(xx, px, gx) {
        const Zx = await this.mutex.acquire();
        try {
          const Zx = this.getSubtitleTrackData(xx, gx);
          this.validateTimestamp(Zx.track, px.timestamp, !0), "webvtt" === xx.source._codec && (Zx.cueQueue.push(px), await this.processWebVTTCues(Zx, px.timestamp))
        } finally {
          Zx()
        }
      }
      async processWebVTTCues(xx, px) {
        for (; xx.cueQueue.length > 0;) {
          xx.lastCueEndTimestamp ??= Math.min(0, xx.cueQueue[0].timestamp);
          const gx = new Set([]);
          for (const zx of xx.cueQueue)(0, Fx.F)(zx.timestamp <= px), (0, Fx.F)(xx.lastCueEndTimestamp <= zx.timestamp + zx.duration), gx.add(Math.max(zx.timestamp, xx.lastCueEndTimestamp)), gx.add(zx.timestamp + zx.duration);
          const Zx = [...gx].sort(((xx, px) => xx - px)),
            Px = Zx[0],
            Ux = Zx[1] ?? Px;
          if (px < Ux) break;
          if (xx.lastCueEndTimestamp < Px) {
            this.auxWriter.seek(0);
            const px = Mp();
            this.auxBoxWriter.writeBox(px);
            const gx = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Zx = this.createSampleForTrack(xx, gx, xx.lastCueEndTimestamp, Px - xx.lastCueEndTimestamp, "key");
            await this.registerSample(xx, Zx), xx.lastCueEndTimestamp = Px
          }
          this.auxWriter.seek(0);
          for (let px = 0; px < xx.cueQueue.length; px++) {
            const gx = xx.cueQueue[px];
            if (gx.timestamp >= Ux) break;
            cx.i.lastIndex = 0;
            const Zx = cx.i.test(gx.text),
              bx = gx.timestamp + gx.duration;
            let Fx = xx.cueToSourceId.get(gx);
            if (void 0 === Fx && Ux < bx && (Fx = xx.nextSourceId++, xx.cueToSourceId.set(gx, Fx)), gx.notes) {
              const xx = Sp(gx.notes);
              this.auxBoxWriter.writeBox(xx)
            }
            const fx = Gp(gx.text, Zx ? Px : null, gx.identifier ?? null, gx.settings ?? null, Fx ?? null);
            this.auxBoxWriter.writeBox(fx), bx === Ux && xx.cueQueue.splice(px--, 1)
          }
          const bx = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            fx = this.createSampleForTrack(xx, bx, Px, Ux - Px, "key");
          await this.registerSample(xx, fx), xx.lastCueEndTimestamp = Ux
        }
      }
      createSampleForTrack(xx, px, gx, Zx, Px) {
        return {
          timestamp: gx,
          decodeTimestamp: gx,
          duration: Zx,
          data: px,
          size: px.byteLength,
          type: Px,
          timescaleUnitsToNextSample: wg(Zx, xx.timescale)
        }
      }
      processTimestamps(xx, px) {
        if (0 === xx.timestampProcessingQueue.length) return;
        if ("audio" === xx.type && xx.info.requiresPcmTransformation) {
          (0, Fx.F)(!this.isFragmented), xx.startTimestampOffset ??= xx.timestampProcessingQueue[0].timestamp;
          let px = 0;
          for (let gx = 0; gx < xx.timestampProcessingQueue.length; gx++) {
            const Zx = xx.timestampProcessingQueue[gx];
            px += wg(Zx.duration, xx.timescale)
          }
          if (0 === xx.timeToSampleTable.length) xx.timeToSampleTable.push({
            sampleCount: px,
            sampleDelta: 1
          });
          else {
            (0, Fx.mc)(xx.timeToSampleTable).sampleCount += px
          }
          return void(xx.timestampProcessingQueue.length = 0)
        }
        const gx = xx.timestampProcessingQueue.map((xx => xx.timestamp)).sort(((xx, px) => xx - px));
        this.isFragmented ? xx.startTimestampOffset ??= Math.min(gx[0], 0) : xx.startTimestampOffset ??= gx[0];
        for (let Zx = 0; Zx < xx.timestampProcessingQueue.length; Zx++) {
          const px = xx.timestampProcessingQueue[Zx];
          px.decodeTimestamp = gx[Zx];
          const Px = wg(px.timestamp - px.decodeTimestamp, xx.timescale),
            Ux = wg(px.duration, xx.timescale);
          if (null !== xx.lastTimescaleUnits) {
            (0, Fx.F)(xx.lastSample);
            const gx = wg(px.decodeTimestamp, xx.timescale, !1),
              Zx = Math.round(gx - xx.lastTimescaleUnits);
            if ((0, Fx.F)(Zx >= 0), xx.lastTimescaleUnits += Zx, xx.lastSample.timescaleUnitsToNextSample = Zx, !this.isFragmented) {
              let px = (0, Fx.mc)(xx.timeToSampleTable);
              if ((0, Fx.F)(px), 1 === px.sampleCount) {
                px.sampleDelta = Zx;
                const gx = xx.timeToSampleTable[xx.timeToSampleTable.length - 2];
                gx && gx.sampleDelta === Zx && (gx.sampleCount++, xx.timeToSampleTable.pop(), px = gx)
              } else px.sampleDelta !== Zx && (px.sampleCount--, xx.timeToSampleTable.push(px = {
                sampleCount: 1,
                sampleDelta: Zx
              }));
              px.sampleDelta === Ux ? px.sampleCount++ : xx.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Ux
              });
              const gx = (0, Fx.mc)(xx.compositionTimeOffsetTable);
              (0, Fx.F)(gx), gx.sampleCompositionTimeOffset === Px ? gx.sampleCount++ : xx.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Px
              })
            }
          } else xx.lastTimescaleUnits = wg(px.decodeTimestamp, xx.timescale, !1), this.isFragmented || (xx.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Ux
          }), xx.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Px
          }));
          xx.lastSample = px
        }
        if (xx.timestampProcessingQueue.length = 0, (0, Fx.F)(xx.lastSample), (0, Fx.F)(null !== xx.lastTimescaleUnits), void 0 !== px && 0 === xx.lastSample.timescaleUnitsToNextSample) {
          (0, Fx.F)("key" === px.type);
          const gx = wg(px.timestamp, xx.timescale, !1),
            Zx = Math.round(gx - xx.lastTimescaleUnits);
          xx.lastSample.timescaleUnitsToNextSample = Zx
        }
      }
      async registerSample(xx, px) {
        "key" === px.type && this.processTimestamps(xx, px), xx.timestampProcessingQueue.push(px), this.isFragmented ? (xx.sampleQueue.push(px), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(xx, px) : await this.addSampleToTrack(xx, px)
      }
      async addSampleToTrack(xx, px) {
        if (!this.isFragmented && (xx.samples.push(px), "reserve" === this.fastStart)) {
          const px = xx.track.metadata.maximumPacketCount;
          if ((0, Fx.F)(void 0 !== px), xx.samples.length > px) throw new Error(`Track #${xx.track.id} has already reached the maximum packet count (${px}). Either add less packets or increase the maximum packet count.`)
        }
        let gx = !1;
        if (xx.currentChunk) {
          xx.currentChunk.startTimestamp = Math.min(xx.currentChunk.startTimestamp, px.timestamp);
          const Zx = px.timestamp - xx.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Px = this.trackDatas.every((gx => {
              if (xx === gx) return "key" === px.type;
              const Zx = gx.sampleQueue[0];
              return Zx ? "key" === Zx.type : gx.closed
            }));
            Zx >= this.minimumFragmentDuration && Px && px.timestamp > this.maxWrittenTimestamp && (gx = !0, await this.finalizeFragment())
          } else gx = Zx >= .5
        } else gx = !0;
        gx && (xx.currentChunk && await this.finalizeCurrentChunk(xx), xx.currentChunk = {
          startTimestamp: px.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Fx.F)(xx.currentChunk), xx.currentChunk.samples.push(px), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, px.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, px.timestamp + px.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, px.timestamp))
      }
      async finalizeCurrentChunk(xx) {
        if ((0, Fx.F)(!this.isFragmented), (0, Fx.F)(this.writer), !xx.currentChunk) return;
        xx.finalizedChunks.push(xx.currentChunk), this.finalizedChunks.push(xx.currentChunk);
        let px = xx.currentChunk.samples.length;
        if ("audio" === xx.type && xx.info.requiresPcmTransformation && (px = xx.currentChunk.samples.reduce(((px, gx) => px + wg(gx.duration, xx.timescale)), 0)), 0 !== xx.compactlyCodedChunkTable.length && (0, Fx.mc)(xx.compactlyCodedChunkTable).samplesPerChunk === px || xx.compactlyCodedChunkTable.push({
            firstChunk: xx.finalizedChunks.length,
            samplesPerChunk: px
          }), "in-memory" !== this.fastStart) {
          xx.currentChunk.offset = this.writer.getPos();
          for (const px of xx.currentChunk.samples)(0, Fx.F)(px.data), this.writer.write(px.data), px.data = null;
          await this.writer.flush()
        } else xx.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Fx.F)(this.isFragmented), xx || this.allTracksAreKnown()) xx: for (;;) {
          let px = null,
            gx = 1 / 0;
          for (const Px of this.trackDatas) {
            if (!xx && 0 === Px.sampleQueue.length && !Px.closed) break xx;
            Px.sampleQueue.length > 0 && Px.sampleQueue[0].timestamp < gx && (px = Px, gx = Px.sampleQueue[0].timestamp)
          }
          if (!px) break;
          const Zx = px.sampleQueue.shift();
          await this.addSampleToTrack(px, Zx)
        }
      }
      async finalizeFragment() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Fx.F)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const xx = this.initBoxWriter ?? this.boxWriter;
          (0, Fx.F)(xx), this.formatOptions.onMoov && xx.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const px = Mx(this);
          if (xx.writeBox(px), this.formatOptions.onMoov) {
            const {
              data: px,
              start: gx
            } = xx.writer.stopTrackingWrites();
            this.formatOptions.onMoov(px, gx)
          }
          if (this.isCmaf) {
            (0, Fx.F)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new dx(this.writer);
            const xx = this.boxWriter.measureBox(tx()),
              px = this.boxWriter.measureBox(Ox(this, 0));
            this.segmentHeaderSize = xx + px, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Fx.F)(this.writer), (0, Fx.F)(this.boxWriter);
        const px = this.trackDatas.filter((xx => xx.currentChunk));
        if (0 === px.length) return void(xx && await this.writer.flush());
        const gx = this.nextFragmentNumber++,
          Zx = yp(gx, px),
          Px = this.writer.getPos(),
          Ux = Px + this.boxWriter.measureBox(Zx);
        let bx = Ux + 8,
          fx = 1 / 0;
        for (let wx = 0; wx < px.length; wx++) {
          const xx = px[wx];
          (0, Fx.F)(xx.currentChunk), (0, Fx.F)(null !== xx.startTimestampOffset), xx.currentChunk.offset = bx, xx.currentChunk.moofOffset = Px, xx.currentChunk.trafIndex = wx, xx.currentChunk.startTimestamp -= xx.startTimestampOffset;
          for (const px of xx.currentChunk.samples) bx += px.size, px.timestamp -= xx.startTimestampOffset, px.decodeTimestamp -= xx.startTimestampOffset;
          fx = Math.min(fx, xx.currentChunk.startTimestamp)
        }
        const zx = bx - Ux,
          kx = zx >= 2 ** 32;
        if (kx)
          for (const Fx of px) Fx.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const sx = yp(gx, px);
        if (this.boxWriter.writeBox(sx), this.formatOptions.onMoof) {
          const {
            data: xx,
            start: px
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(xx, px, fx)
        }(0, Fx.F)(this.writer.getPos() === Ux), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const ax = Vx(kx);
        ax.size = zx, this.boxWriter.writeBox(ax), this.writer.seek(Ux + (kx ? 16 : 8));
        for (const Fx of px)
          for (const xx of Fx.currentChunk.samples) this.writer.write(xx.data), xx.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: xx,
            start: px
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(xx, px)
        }
        for (const Fx of px) Fx.finalizedChunks.push(Fx.currentChunk), this.finalizedChunks.push(Fx.currentChunk), Fx.currentChunk = null;
        xx && await this.writer.flush()
      }
      async registerSampleFastStartReserve(xx, px) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(xx, px)) : xx.sampleQueue.push(px)
      }
      async createFastStartReserveMdat() {
        (0, Fx.F)(this.writer), (0, Fx.F)(this.boxWriter), this.ensureOneEnabledTrack();
        const xx = Mx(this),
          px = this.boxWriter.measureBox(xx) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Fx.F)(null !== this.ftypSize), this.writer.seek(this.ftypSize + px), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Vx(!0), this.boxWriter.writeBox(this.mdat);
        for (const gx of this.trackDatas) {
          for (const xx of gx.sampleQueue) await this.addSampleToTrack(gx, xx);
          gx.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Fx.F)("reserve" === this.fastStart);
        let xx = 0;
        for (const px of this.trackDatas) {
          const gx = px.track.metadata.maximumPacketCount;
          (0, Fx.F)(void 0 !== gx), xx += 8 * Math.ceil(2 / 3 * gx), xx += 4 * gx, xx += 8 * Math.ceil(2 / 3 * gx), xx += 12 * Math.ceil(2 / 3 * gx), xx += 4 * gx, xx += 8 * gx
        }
        return xx
      }
      async onTrackClose(xx) {
        const px = await this.mutex.acquire(),
          gx = this.trackDatas.find((px => px.track === xx));
        gx && (gx.closed = !0, "subtitle" === gx.type && "webvtt" === xx.source._codec && await this.processWebVTTCues(gx, 1 / 0), this.processTimestamps(gx)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), px()
      }
      ensureOneEnabledTrack() {
        for (const xx of ["video", "audio", "subtitle"]) {
          const px = this.trackDatas.filter((px => px.type === xx));
          if (0 === px.length) continue;
          if (!px.some((xx => !1 !== xx.track.metadata.disposition?.default))) {
            const xx = px[0];
            xx.track.metadata.disposition = {
              ...xx.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Fx.F)(this.isFragmented);
        const xx = await this.mutex.acquire();
        try {
          for (const xx of this.trackDatas) "subtitle" === xx.type && "webvtt" === xx.track.source._codec && await this.processWebVTTCues(xx, 1 / 0), this.processTimestamps(xx);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          xx()
        }
      }
      async finalize() {
        const xx = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const gx of this.trackDatas) gx.closed = !0, "subtitle" === gx.type && "webvtt" === gx.track.source._codec && await this.processWebVTTCues(gx, 1 / 0), this.processTimestamps(gx);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const gx of this.trackDatas) {
            await this.finalizeCurrentChunk(gx);
            const xx = Ng(gx);
            if (xx > 0) {
              let px = 0;
              for (const xx of gx.samples) px += xx.size;
              gx.avgBitrate = Math.round(8 * px / xx)
            } else gx.avgBitrate = 0;
            let px = 0,
              Zx = 0,
              Px = 0;
            for (let Ux = 0; Ux < gx.samples.length; Ux++) {
              const xx = gx.samples[Ux];
              for (Zx += xx.size; xx.decodeTimestamp - gx.samples[px].decodeTimestamp >= 1;) Zx -= gx.samples[px].size, px++;
              Px = Math.max(Px, Zx)
            }
            if (gx.maxBitrate = 8 * Px, null !== gx.startTimestampOffset)
              for (let Ux = 0; Ux < gx.samples.length; Ux++) {
                const xx = gx.samples[Ux];
                xx.timestamp -= gx.startTimestampOffset, xx.decodeTimestamp -= gx.startTimestampOffset
              }
          }
        if ((0, Fx.F)(this.writer), (0, Fx.F)(this.boxWriter), "in-memory" === this.fastStart) {
          let xx;
          this.mdat = Vx(!1);
          for (let gx = 0; gx < 2; gx++) {
            const px = Mx(this),
              gx = this.boxWriter.measureBox(px);
            xx = this.boxWriter.measureBox(this.mdat);
            let Zx = this.writer.getPos() + gx + xx;
            for (const Px of this.finalizedChunks) {
              Px.offset = Zx;
              for (const {
                  data: px
                }
                of Px.samples)(0, Fx.F)(px), Zx += px.byteLength, xx += px.byteLength
            }
            if (Zx < 2 ** 32) break;
            xx >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const px = Mx(this);
          if (this.boxWriter.writeBox(px), this.formatOptions.onMoov) {
            const {
              data: xx,
              start: px
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(xx, px)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = xx, this.boxWriter.writeBox(this.mdat);
          for (const gx of this.finalizedChunks)
            for (const xx of gx.samples)(0, Fx.F)(xx.data), this.writer.write(xx.data), xx.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: xx,
              start: px
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(xx, px)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const xx = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(tx()), this.boxWriter.writeBox(Ox(this, xx))
          } else {
            const xx = this.writer.getPos(),
              gx = (px = this.trackDatas, Kx("mfra", void 0, [...px.map(Op), Vp()]));
            this.boxWriter.writeBox(gx);
            const Zx = this.writer.getPos() - xx;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Zx)
          }
        else {
          (0, Fx.F)(this.mdat);
          const xx = this.boxWriter.offsets.get(this.mdat);
          (0, Fx.F)(void 0 !== xx);
          const px = this.writer.getPos() - xx;
          if (this.mdat.size = px, this.mdat.largeSize = px >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: xx,
              start: px
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(xx, px)
          }
          const gx = Mx(this);
          if ("reserve" === this.fastStart) {
            (0, Fx.F)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(gx);
            const xx = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: xx
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(gx);
          if (this.formatOptions.onMoov) {
            const {
              data: xx,
              start: px
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(xx, px)
          }
        }
        var px;
        xx()
      }
    }
    class Ig {
      constructor(xx) {
        this.value = xx
      }
    }
    class cg {
      constructor(xx) {
        this.value = xx
      }
    }
    class vg {
      constructor(xx) {
        this.value = xx
      }
    }
    class dg {
      constructor(xx) {
        this.value = xx
      }
    }
    var Yg;
    ! function(xx) {
      xx[xx.EBML = 440786851] = "EBML", xx[xx.EBMLVersion = 17030] = "EBMLVersion", xx[xx.EBMLReadVersion = 17143] = "EBMLReadVersion", xx[xx.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", xx[xx.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", xx[xx.DocType = 17026] = "DocType", xx[xx.DocTypeVersion = 17031] = "DocTypeVersion", xx[xx.DocTypeReadVersion = 17029] = "DocTypeReadVersion", xx[xx.Void = 236] = "Void", xx[xx.Segment = 408125543] = "Segment", xx[xx.SeekHead = 290298740] = "SeekHead", xx[xx.Seek = 19899] = "Seek", xx[xx.SeekID = 21419] = "SeekID", xx[xx.SeekPosition = 21420] = "SeekPosition", xx[xx.Duration = 17545] = "Duration", xx[xx.Info = 357149030] = "Info", xx[xx.TimestampScale = 2807729] = "TimestampScale", xx[xx.MuxingApp = 19840] = "MuxingApp", xx[xx.WritingApp = 22337] = "WritingApp", xx[xx.Tracks = 374648427] = "Tracks", xx[xx.TrackEntry = 174] = "TrackEntry", xx[xx.TrackNumber = 215] = "TrackNumber", xx[xx.TrackUID = 29637] = "TrackUID", xx[xx.TrackType = 131] = "TrackType", xx[xx.FlagEnabled = 185] = "FlagEnabled", xx[xx.FlagDefault = 136] = "FlagDefault", xx[xx.FlagForced = 21930] = "FlagForced", xx[xx.FlagOriginal = 21934] = "FlagOriginal", xx[xx.FlagHearingImpaired = 21931] = "FlagHearingImpaired", xx[xx.FlagVisualImpaired = 21932] = "FlagVisualImpaired", xx[xx.FlagCommentary = 21935] = "FlagCommentary", xx[xx.FlagLacing = 156] = "FlagLacing", xx[xx.Name = 21358] = "Name", xx[xx.Language = 2274716] = "Language", xx[xx.LanguageBCP47 = 2274717] = "LanguageBCP47", xx[xx.CodecID = 134] = "CodecID", xx[xx.CodecPrivate = 25506] = "CodecPrivate", xx[xx.CodecDelay = 22186] = "CodecDelay", xx[xx.SeekPreRoll = 22203] = "SeekPreRoll", xx[xx.DefaultDuration = 2352003] = "DefaultDuration", xx[xx.Video = 224] = "Video", xx[xx.PixelWidth = 176] = "PixelWidth", xx[xx.PixelHeight = 186] = "PixelHeight", xx[xx.DisplayWidth = 21680] = "DisplayWidth", xx[xx.DisplayHeight = 21690] = "DisplayHeight", xx[xx.DisplayUnit = 21682] = "DisplayUnit", xx[xx.AlphaMode = 21440] = "AlphaMode", xx[xx.Audio = 225] = "Audio", xx[xx.SamplingFrequency = 181] = "SamplingFrequency", xx[xx.Channels = 159] = "Channels", xx[xx.BitDepth = 25188] = "BitDepth", xx[xx.SimpleBlock = 163] = "SimpleBlock", xx[xx.BlockGroup = 160] = "BlockGroup", xx[xx.Block = 161] = "Block", xx[xx.BlockAdditions = 30113] = "BlockAdditions", xx[xx.BlockMore = 166] = "BlockMore", xx[xx.BlockAdditional = 165] = "BlockAdditional", xx[xx.BlockAddID = 238] = "BlockAddID", xx[xx.BlockDuration = 155] = "BlockDuration", xx[xx.ReferenceBlock = 251] = "ReferenceBlock", xx[xx.Cluster = 524531317] = "Cluster", xx[xx.Timestamp = 231] = "Timestamp", xx[xx.Cues = 475249515] = "Cues", xx[xx.CuePoint = 187] = "CuePoint", xx[xx.CueTime = 179] = "CueTime", xx[xx.CueTrackPositions = 183] = "CueTrackPositions", xx[xx.CueTrack = 247] = "CueTrack", xx[xx.CueClusterPosition = 241] = "CueClusterPosition", xx[xx.Colour = 21936] = "Colour", xx[xx.MatrixCoefficients = 21937] = "MatrixCoefficients", xx[xx.TransferCharacteristics = 21946] = "TransferCharacteristics", xx[xx.Primaries = 21947] = "Primaries", xx[xx.Range = 21945] = "Range", xx[xx.Projection = 30320] = "Projection", xx[xx.ProjectionType = 30321] = "ProjectionType", xx[xx.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", xx[xx.ProjectionPosePitch = 30324] = "ProjectionPosePitch", xx[xx.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", xx[xx.Attachments = 423732329] = "Attachments", xx[xx.AttachedFile = 24999] = "AttachedFile", xx[xx.FileDescription = 18046] = "FileDescription", xx[xx.FileName = 18030] = "FileName", xx[xx.FileMediaType = 18016] = "FileMediaType", xx[xx.FileData = 18012] = "FileData", xx[xx.FileUID = 18094] = "FileUID", xx[xx.Chapters = 272869232] = "Chapters", xx[xx.Tags = 307544935] = "Tags", xx[xx.Tag = 29555] = "Tag", xx[xx.Targets = 25536] = "Targets", xx[xx.TargetTypeValue = 26826] = "TargetTypeValue", xx[xx.TargetType = 25546] = "TargetType", xx[xx.TagTrackUID = 25541] = "TagTrackUID", xx[xx.TagEditionUID = 25545] = "TagEditionUID", xx[xx.TagChapterUID = 25540] = "TagChapterUID", xx[xx.TagAttachmentUID = 25542] = "TagAttachmentUID", xx[xx.SimpleTag = 26568] = "SimpleTag", xx[xx.TagName = 17827] = "TagName", xx[xx.TagLanguage = 17530] = "TagLanguage", xx[xx.TagString = 17543] = "TagString", xx[xx.TagBinary = 17541] = "TagBinary", xx[xx.ContentEncodings = 28032] = "ContentEncodings", xx[xx.ContentEncoding = 25152] = "ContentEncoding", xx[xx.ContentEncodingOrder = 20529] = "ContentEncodingOrder", xx[xx.ContentEncodingScope = 20530] = "ContentEncodingScope", xx[xx.ContentCompression = 20532] = "ContentCompression", xx[xx.ContentCompAlgo = 16980] = "ContentCompAlgo", xx[xx.ContentCompSettings = 16981] = "ContentCompSettings", xx[xx.ContentEncryption = 20533] = "ContentEncryption"
    }(Yg || (Yg = {}));
    Yg.EBML, Yg.Segment, Yg.SeekHead, Yg.Info, Yg.Cluster, Yg.Tracks, Yg.Cues, Yg.Attachments, Yg.Chapters, Yg.Tags;
    const qg = xx => xx < 256 ? 1 : xx < 65536 ? 2 : xx < 1 << 24 ? 3 : xx < 2 ** 32 ? 4 : xx < 2 ** 40 ? 5 : 6,
      hg = xx => xx < 256n ? 1 : xx < 65536n ? 2 : xx < 1n << 24n ? 3 : xx < 1n << 32n ? 4 : xx < 1n << 40n ? 5 : xx < 1n << 48n ? 6 : xx < 1n << 56n ? 7 : 8,
      ng = xx => xx >= -64 && xx < 64 ? 1 : xx >= -8192 && xx < 8192 ? 2 : xx >= -1048576 && xx < 1 << 20 ? 3 : xx >= -(1 << 27) && xx < 1 << 27 ? 4 : xx >= -(2 ** 34) && xx < 2 ** 34 ? 5 : 6;
    class og {
      constructor(xx) {
        this.writer = xx, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(xx) {
        this.helperView.setUint8(0, xx), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(xx) {
        this.helperView.setFloat32(0, xx, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(xx) {
        this.helperView.setFloat64(0, xx, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qg(xx),
          gx = 0;
        switch (px) {
          case 6:
            this.helperView.setUint8(gx++, xx / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(gx++, xx / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(gx++, xx >> 24);
          case 3:
            this.helperView.setUint8(gx++, xx >> 16);
          case 2:
            this.helperView.setUint8(gx++, xx >> 8);
          case 1:
            this.helperView.setUint8(gx++, xx);
            break;
          default:
            throw new Error("Bad unsigned int size " + px)
        }
        this.writer.write(this.helper.subarray(0, gx))
      }
      writeUnsignedBigInt(xx) {
        let px = 0;
        for (let gx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hg(xx)) - 1; gx >= 0; gx--) this.helperView.setUint8(px++, Number(xx >> BigInt(8 * gx) & 0xffn));
        this.writer.write(this.helper.subarray(0, px))
      }
      writeSignedInt(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ng(xx);
        xx < 0 && (xx += 2 ** (8 * px)), this.writeUnsignedInt(xx, px)
      }
      writeVarInt(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (xx => {
            if (xx < 127) return 1;
            if (xx < 16383) return 2;
            if (xx < 2097151) return 3;
            if (xx < 268435455) return 4;
            if (xx < 2 ** 35 - 1) return 5;
            if (xx < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + xx)
          })(xx),
          gx = 0;
        switch (px) {
          case 1:
            this.helperView.setUint8(gx++, 128 | xx);
            break;
          case 2:
            this.helperView.setUint8(gx++, 64 | xx >> 8), this.helperView.setUint8(gx++, xx);
            break;
          case 3:
            this.helperView.setUint8(gx++, 32 | xx >> 16), this.helperView.setUint8(gx++, xx >> 8), this.helperView.setUint8(gx++, xx);
            break;
          case 4:
            this.helperView.setUint8(gx++, 16 | xx >> 24), this.helperView.setUint8(gx++, xx >> 16), this.helperView.setUint8(gx++, xx >> 8), this.helperView.setUint8(gx++, xx);
            break;
          case 5:
            this.helperView.setUint8(gx++, 8 | xx / 2 ** 32 & 7), this.helperView.setUint8(gx++, xx >> 24), this.helperView.setUint8(gx++, xx >> 16), this.helperView.setUint8(gx++, xx >> 8), this.helperView.setUint8(gx++, xx);
            break;
          case 6:
            this.helperView.setUint8(gx++, 4 | xx / 2 ** 40 & 3), this.helperView.setUint8(gx++, xx / 2 ** 32 | 0), this.helperView.setUint8(gx++, xx >> 24), this.helperView.setUint8(gx++, xx >> 16), this.helperView.setUint8(gx++, xx >> 8), this.helperView.setUint8(gx++, xx);
            break;
          default:
            throw new Error("Bad EBML varint size " + px)
        }
        this.writer.write(this.helper.subarray(0, gx))
      }
      writeAsciiString(xx) {
        this.writer.write(new Uint8Array(xx.split("").map((xx => xx.charCodeAt(0)))))
      }
      writeEBML(xx) {
        if (null !== xx)
          if (xx instanceof Uint8Array) this.writer.write(xx);
          else if (Array.isArray(xx))
          for (const px of xx) this.writeEBML(px);
        else if (this.offsets.set(xx, this.writer.getPos()), this.writeUnsignedInt(xx.id), Array.isArray(xx.data)) {
          const px = this.writer.getPos(),
            gx = -1 === xx.size ? 1 : xx.size ?? 4; - 1 === xx.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + gx);
          const Zx = this.writer.getPos();
          if (this.dataOffsets.set(xx, Zx), this.writeEBML(xx.data), -1 !== xx.size) {
            const xx = this.writer.getPos() - Zx,
              Px = this.writer.getPos();
            this.writer.seek(px), this.writeVarInt(xx, gx), this.writer.seek(Px)
          }
        } else if ("number" === typeof xx.data) {
          const px = xx.size ?? qg(xx.data);
          this.writeVarInt(px), this.writeUnsignedInt(xx.data, px)
        } else if ("bigint" === typeof xx.data) {
          const px = xx.size ?? hg(xx.data);
          this.writeVarInt(px), this.writeUnsignedBigInt(xx.data, px)
        } else if ("string" === typeof xx.data) this.writeVarInt(xx.data.length), this.writeAsciiString(xx.data);
        else if (xx.data instanceof Uint8Array) this.writeVarInt(xx.data.byteLength, xx.size), this.writer.write(xx.data);
        else if (xx.data instanceof Ig) this.writeVarInt(4), this.writeFloat32(xx.data.value);
        else if (xx.data instanceof cg) this.writeVarInt(8), this.writeFloat64(xx.data.value);
        else if (xx.data instanceof vg) {
          const px = xx.size ?? ng(xx.data.value);
          this.writeVarInt(px), this.writeSignedInt(xx.data.value, px)
        } else if (xx.data instanceof dg) {
          const px = Fx.md.encode(xx.data.value);
          this.writeVarInt(px.length), this.writer.write(px)
        } else(0, Fx.B)(xx.data)
      }
    }
    const Lg = {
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
    const Tg = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Cg extends Nx {
      constructor(xx, px) {
        super(xx), this.trackDatas = [], this.allTracksKnown = (0, Fx.Gc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = px
      }
      async start() {
        const xx = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new og(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const px of this.output.tracks) px.isVideoTrack() && px.metadata.decoderConfig ? this.getVideoTrackData(px, px.metadata.primingPacket ?? null, {
          decoderConfig: px.metadata.decoderConfig
        }) : px.isAudioTrack() && px.metadata.decoderConfig && this.getAudioTrackData(px, px.metadata.primingPacket ?? null, {
          decoderConfig: px.metadata.decoderConfig
        });
        xx()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const xx = {
          id: Yg.EBML,
          data: [{
            id: Yg.EBMLVersion,
            data: 1
          }, {
            id: Yg.EBMLReadVersion,
            data: 1
          }, {
            id: Yg.EBMLMaxIDLength,
            data: 4
          }, {
            id: Yg.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Yg.DocType,
            data: this.format instanceof Og ? "webm" : "matroska"
          }, {
            id: Yg.DocTypeVersion,
            data: 4
          }, {
            id: Yg.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(xx), this.format._options.onEbmlHeader) {
          const {
            data: xx,
            start: px
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(xx, px)
        }
      }
      maybeCreateSeekHead(xx) {
        if (this.format._options.appendOnly) return;
        const px = new Uint8Array([28, 83, 187, 107]),
          gx = new Uint8Array([21, 73, 169, 102]),
          Zx = new Uint8Array([22, 84, 174, 107]),
          Px = new Uint8Array([25, 65, 164, 105]),
          Ux = new Uint8Array([18, 84, 195, 103]),
          bx = {
            id: Yg.SeekHead,
            data: [{
              id: Yg.Seek,
              data: [{
                id: Yg.SeekID,
                data: gx
              }, {
                id: Yg.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Yg.Seek,
              data: [{
                id: Yg.SeekID,
                data: Zx
              }, {
                id: Yg.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Yg.Seek,
              data: [{
                id: Yg.SeekID,
                data: Px
              }, {
                id: Yg.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Yg.Seek,
              data: [{
                id: Yg.SeekID,
                data: Ux
              }, {
                id: Yg.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Yg.Seek,
              data: [{
                id: Yg.SeekID,
                data: px
              }, {
                id: Yg.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = bx
      }
      createSegmentInfo() {
        const xx = {
          id: Yg.Duration,
          data: new cg(0)
        };
        this.segmentDuration = xx;
        const px = {
          id: Yg.Info,
          data: [{
            id: Yg.TimestampScale,
            data: 1e6
          }, {
            id: Yg.MuxingApp,
            data: vx.d
          }, {
            id: Yg.WritingApp,
            data: vx.d
          }, this.format._options.appendOnly ? null : xx]
        };
        this.segmentInfo = px
      }
      createTracks() {
        const xx = {
          id: Yg.Tracks,
          data: []
        };
        this.tracksElement = xx;
        for (const px of this.trackDatas) {
          let gx = Lg[px.track.source._codec];
          (0, Fx.F)(gx), "audio" === px.type && "dts" === px.track.source._codec && ("dtse" === px.info.decoderConfig.codec ? gx = "A_DTS/EXPRESS" : "dtsl" === px.info.decoderConfig.codec && (gx = "A_DTS/LOSSLESS"));
          let Zx = 0;
          if ("audio" === px.type && "opus" === px.track.source._codec) {
            Zx = 8e7;
            const xx = px.info.decoderConfig.description;
            if (xx) {
              const px = (0, Fx.td)(xx),
                gx = (0, lx.mb)(px);
              Zx = Math.round(gx.preSkip / Px.m * 1e9)
            }
          }
          xx.data.push({
            id: Yg.TrackEntry,
            data: [{
              id: Yg.TrackNumber,
              data: px.track.id
            }, {
              id: Yg.TrackUID,
              data: px.track.id
            }, {
              id: Yg.TrackType,
              data: Tg[px.type]
            }, !1 === px.track.metadata.disposition?.default ? {
              id: Yg.FlagDefault,
              data: 0
            } : null, px.track.metadata.disposition?.forced ? {
              id: Yg.FlagForced,
              data: 1
            } : null, px.track.metadata.disposition?.hearingImpaired ? {
              id: Yg.FlagHearingImpaired,
              data: 1
            } : null, px.track.metadata.disposition?.visuallyImpaired ? {
              id: Yg.FlagVisualImpaired,
              data: 1
            } : null, px.track.metadata.disposition?.original ? {
              id: Yg.FlagOriginal,
              data: 1
            } : null, px.track.metadata.disposition?.commentary ? {
              id: Yg.FlagCommentary,
              data: 1
            } : null, {
              id: Yg.FlagLacing,
              data: 0
            }, {
              id: Yg.Language,
              data: px.track.metadata.languageCode ?? Fx.v
            }, {
              id: Yg.CodecID,
              data: gx
            }, px.codecPrivate ? {
              id: Yg.CodecPrivate,
              data: (0, Fx.td)(px.codecPrivate)
            } : null, Zx > 0 ? {
              id: Yg.SeekPreRoll,
              data: Zx
            } : null, void 0 !== px.track.metadata.name ? {
              id: Yg.Name,
              data: new dg(px.track.metadata.name)
            } : null, "video" === px.type ? this.videoSpecificTrackInfo(px) : null, "audio" === px.type ? this.audioSpecificTrackInfo(px) : null, "subtitle" === px.type ? this.subtitleSpecificTrackInfo(px) : null]
          })
        }
      }
      videoSpecificTrackInfo(xx) {
        const {
          frameRate: px,
          transformationMatrix: gx
        } = xx.track.metadata, Zx = [px ? {
          id: Yg.DefaultDuration,
          data: 1e9 / px
        } : null];
        let Px, Ux, bx;
        if (gx) {
          Px = (0, Fx.kb)(gx);
          const xx = (0, Fx.wc)((0, Fx.Sc)(-Px), gx);
          Ux = Math.sign(xx[0]), bx = Math.sign(xx[4]), -1 === bx && (bx = 1, Ux = -Ux, Px = (0, Fx.yc)(Px + 180))
        } else Px = xx.track.metadata.rotation ?? 0, Ux = xx.track.metadata.flip ? -1 : 1, bx = 1;
        const fx = Px ? (0, Fx.yc)(-1 === Ux ? Px : -Px) : 0,
          zx = Math.round(Math.acos(Ux) * Fx.o),
          kx = Math.round(Math.acos(bx) * Fx.o),
          sx = !!xx.info.aspectRatio && xx.info.aspectRatio.num * xx.info.height !== xx.info.aspectRatio.den * xx.info.width,
          ax = xx.info.decoderConfig.colorSpace,
          wx = {
            id: Yg.Video,
            data: [{
              id: Yg.PixelWidth,
              data: xx.info.width
            }, {
              id: Yg.PixelHeight,
              data: xx.info.height
            }, sx ? {
              id: Yg.DisplayWidth,
              data: xx.info.aspectRatio.num
            } : null, sx ? {
              id: Yg.DisplayHeight,
              data: xx.info.aspectRatio.den
            } : null, sx ? {
              id: Yg.DisplayUnit,
              data: 3
            } : null, xx.info.alphaMode ? {
              id: Yg.AlphaMode,
              data: 1
            } : null, (0, Fx.eb)(ax) ? null : {
              id: Yg.Colour,
              data: [{
                id: Yg.MatrixCoefficients,
                data: null != ax?.matrix ? Fx.k[ax.matrix] : 2
              }, {
                id: Yg.TransferCharacteristics,
                data: null != ax?.transfer ? Fx.t[ax.transfer] : 2
              }, {
                id: Yg.Primaries,
                data: null != ax?.primaries ? Fx.d[ax.primaries] : 2
              }, {
                id: Yg.Range,
                data: null != ax?.fullRange ? ax.fullRange ? 2 : 1 : 0
              }]
            }, fx || zx || kx ? {
              id: Yg.Projection,
              data: [{
                id: Yg.ProjectionType,
                data: 0
              }, zx ? {
                id: Yg.ProjectionPoseYaw,
                data: new Ig(zx)
              } : null, kx ? {
                id: Yg.ProjectionPosePitch,
                data: new Ig(kx)
              } : null, fx ? {
                id: Yg.ProjectionPoseRoll,
                data: new Ig((fx + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Zx.push(wx), Zx
      }
      audioSpecificTrackInfo(xx) {
        const px = Px.q.includes(xx.track.source._codec) ? (0, Px.T)(xx.track.source._codec) : null;
        return [{
          id: Yg.Audio,
          data: [{
            id: Yg.SamplingFrequency,
            data: new Ig(xx.info.sampleRate)
          }, {
            id: Yg.Channels,
            data: xx.info.numberOfChannels
          }, px ? {
            id: Yg.BitDepth,
            data: 8 * px.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(xx) {
        return []
      }
      maybeCreateTags() {
        const xx = [],
          px = (px, gx) => {
            xx.push({
              id: Yg.SimpleTag,
              data: [{
                id: Yg.TagName,
                data: new dg(px)
              }, "string" === typeof gx ? {
                id: Yg.TagString,
                data: new dg(gx)
              } : {
                id: Yg.TagBinary,
                data: gx
              }]
            })
          },
          gx = this.output._metadataTags,
          Zx = new Set;
        for (const {
            key: Px,
            value: Ux
          }
          of(0, Fx.lc)(gx)) switch (Px) {
          case "title":
            px("TITLE", Ux), Zx.add("TITLE");
            break;
          case "description":
            px("DESCRIPTION", Ux), Zx.add("DESCRIPTION");
            break;
          case "artist":
            px("ARTIST", Ux), Zx.add("ARTIST");
            break;
          case "album":
            px("ALBUM", Ux), Zx.add("ALBUM");
            break;
          case "albumArtist":
            px("ALBUM_ARTIST", Ux), Zx.add("ALBUM_ARTIST");
            break;
          case "genre":
            px("GENRE", Ux), Zx.add("GENRE");
            break;
          case "beatsPerMinute":
            px("BPM", Ux.toString()), Zx.add("BPM");
            break;
          case "comment":
            px("COMMENT", Ux), Zx.add("COMMENT");
            break;
          case "lyrics":
            px("LYRICS", Ux), Zx.add("LYRICS");
            break;
          case "date":
            px("DATE", Ux.toISOString().slice(0, 10)), Zx.add("DATE");
            break;
          case "trackNumber":
            px("PART_NUMBER", void 0 !== gx.tracksTotal ? `${Ux}/${gx.tracksTotal}` : Ux.toString()), Zx.add("PART_NUMBER");
            break;
          case "discNumber":
            px("DISC", void 0 !== gx.discsTotal ? `${Ux}/${gx.discsTotal}` : Ux.toString()), Zx.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Fx.B)(Px)
        }
        if (gx.raw)
          for (const Px in gx.raw) {
            const xx = gx.raw[Px];
            null == xx || Zx.has(Px) || ("string" === typeof xx || xx instanceof Uint8Array) && px(Px, xx)
          }
        0 !== xx.length && (this.tagsElement = {
          id: Yg.Tags,
          data: [{
            id: Yg.Tag,
            data: [{
              id: Yg.Targets,
              data: [{
                id: Yg.TargetTypeValue,
                data: 50
              }, {
                id: Yg.TargetType,
                data: "MOVIE"
              }]
            }, ...xx]
          }]
        })
      }
      maybeCreateAttachments() {
        const xx = this.output._metadataTags,
          px = [],
          gx = new Set,
          Zx = xx.images ?? [];
        for (const Px of Zx) {
          let xx, Zx = Px.name;
          if (void 0 === Zx) {
            Zx = ("coverFront" === Px.kind ? "cover" : "coverBack" === Px.kind ? "back" : "image") + ((0, Fx.xb)(Px.mimeType) ?? "")
          }
          for (;;) {
            xx = 0n;
            for (let px = 0; px < 8; px++) xx <<= 8n, xx |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== xx && !gx.has(xx)) break
          }
          gx.add(xx), px.push({
            id: Yg.AttachedFile,
            data: [void 0 !== Px.description ? {
              id: Yg.FileDescription,
              data: new dg(Px.description)
            } : null, {
              id: Yg.FileName,
              data: new dg(Zx)
            }, {
              id: Yg.FileMediaType,
              data: Px.mimeType
            }, {
              id: Yg.FileData,
              data: Px.data
            }, {
              id: Yg.FileUID,
              data: xx
            }]
          })
        }
        for (const [Px, Ux] of Object.entries(xx.raw ?? {})) {
          if (!(Ux instanceof wx.d)) continue;
          /^\d+$/.test(Px) && (Zx.find((xx => xx.mimeType === Ux.mimeType && (0, Fx.ud)(xx.data, Ux.data))) || px.push({
            id: Yg.AttachedFile,
            data: [void 0 !== Ux.description ? {
              id: Yg.FileDescription,
              data: new dg(Ux.description)
            } : null, {
              id: Yg.FileName,
              data: new dg(Ux.name ?? "")
            }, {
              id: Yg.FileMediaType,
              data: Ux.mimeType ?? ""
            }, {
              id: Yg.FileData,
              data: Ux.data
            }, {
              id: Yg.FileUID,
              data: BigInt(Px)
            }]
          }))
        }
        0 !== px.length && (this.attachmentsElement = {
          id: Yg.Attachments,
          data: px
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const xx = {
          id: Yg.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = xx, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(xx), this.format._options.onSegmentHeader) {
          const {
            data: xx,
            start: px
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(xx, px)
        }
      }
      createCues() {
        this.cues = {
          id: Yg.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Fx.F)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const xx of this.output.tracks)
          if (!xx.source._closed && !this.trackDatas.some((px => px.track === xx))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const xx = this.trackDatas.map((xx => {
          if ("video" === xx.type) return xx.info.decoderConfig.codec;
          if ("audio" === xx.type) return xx.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [xx.track.source._codec]
        }));
        return (xx => {
          let px = (xx.hasVideo ? "video/" : xx.hasAudio ? "audio/" : "application/") + (xx.isWebM ? "webm" : "x-matroska");
          xx.codecStrings.length > 0 && (px += `; codecs="${[...new Set(xx.codecStrings.filter(Boolean))].join(", ")}"`);
          return px
        })({
          isWebM: this.format instanceof Og,
          hasVideo: this.trackDatas.some((xx => "video" === xx.type)),
          hasAudio: this.trackDatas.some((xx => "audio" === xx.type)),
          codecStrings: xx
        })
      }
      getVideoTrackData(xx, px, gx) {
        const Zx = this.trackDatas.find((px => px.track === xx));
        if (Zx) return Zx;
        (0, Px.X)(gx, xx.source._codec), (0, Fx.F)(gx), (0, Fx.F)(gx.decoderConfig), (0, Fx.F)(void 0 !== gx.decoderConfig.codedWidth), (0, Fx.F)(void 0 !== gx.decoderConfig.codedHeight);
        const Ux = gx.decoderConfig.displayAspectWidth,
          bx = gx.decoderConfig.displayAspectHeight,
          fx = void 0 === Ux || void 0 === bx ? null : (0, Fx.id)({
            num: Ux,
            den: bx
          }),
          zx = {
            track: xx,
            type: "video",
            info: {
              width: gx.decoderConfig.codedWidth,
              height: gx.decoderConfig.codedHeight,
              aspectRatio: fx,
              decoderConfig: gx.decoderConfig,
              alphaMode: xx.metadata.canBeTransparent || (px ? !!px.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: gx.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === xx.source._codec ? zx.codecPrivate = new Uint8Array((0, Px.M)(zx.info.decoderConfig.codec)) : "av1" === xx.source._codec ? zx.codecPrivate = new Uint8Array((0, Px.I)(zx.info.decoderConfig.codec)) : "prores" === xx.source._codec && (zx.codecPrivate = Fx.md.encode(gx.decoderConfig.codec)), this.trackDatas.push(zx), this.trackDatas.sort(((xx, px) => xx.track.id - px.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), zx
      }
      getAudioTrackData(xx, px, gx) {
        const Ux = this.trackDatas.find((px => px.track === xx));
        if (Ux) return Ux;
        (0, Px.U)(gx, xx.source._codec), (0, Fx.F)(gx), (0, Fx.F)(gx.decoderConfig);
        const bx = {
          ...gx.decoderConfig
        };
        let zx = !1;
        if ("aac" === xx.source._codec && !bx.description) {
          if (!px) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const xx = kg(fx.tempFromBytes(px.data));
          if (!xx) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const gx = Zx.e[xx.samplingFrequencyIndex],
            Px = Zx.b[xx.channelConfiguration];
          if (void 0 === gx || void 0 === Px) throw new Error("Invalid ADTS frame header.");
          bx.description = (0, Zx.i)({
            objectType: xx.objectType,
            outputSampleRate: gx,
            outputNumberOfChannels: Px
          }), zx = !0
        }
        const kx = {
          track: xx,
          type: "audio",
          info: {
            numberOfChannels: gx.decoderConfig.numberOfChannels,
            sampleRate: gx.decoderConfig.sampleRate,
            decoderConfig: bx,
            requiresAdtsStripping: zx
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: bx.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(kx), this.trackDatas.sort(((xx, px) => xx.track.id - px.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kx
      }
      getSubtitleTrackData(xx, px) {
        const gx = this.trackDatas.find((px => px.track === xx));
        if (gx) return gx;
        (0, Px.V)(px), (0, Fx.F)(px), (0, Fx.F)(px.config);
        const Zx = {
          track: xx,
          type: "subtitle",
          info: {
            config: px.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Fx.md.encode(px.config.description),
          closed: !1
        };
        return this.trackDatas.push(Zx), this.trackDatas.sort(((xx, px) => xx.track.id - px.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zx
      }
      async addEncodedVideoPacket(xx, px, gx) {
        const Zx = await this.mutex.acquire();
        try {
          const Zx = this.getVideoTrackData(xx, px, gx);
          Zx.info.alphaMode ??= !!px.sideData.alpha;
          let Px = px.data;
          if ("prores" === xx.source._codec) {
            if (Px.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Px = Px.subarray(8)
          }
          const Ux = "key" === px.type;
          this.validateTimestamp(Zx.track, px.timestamp, Ux);
          let bx = px.timestamp,
            fx = px.duration;
          void 0 !== xx.metadata.frameRate && (bx = (0, Fx.Vc)(bx, xx.metadata.frameRate), fx = (0, Fx.Vc)(fx, xx.metadata.frameRate));
          const zx = Zx.info.alphaMode ? px.sideData.alpha ?? null : null,
            kx = this.createInternalChunk(Px, bx, fx, px.type, zx);
          "vp9" === xx.source._codec && this.fixVP9ColorSpace(Zx, kx), Zx.chunkQueue.push(kx), await this.interleaveChunks()
        } finally {
          Zx()
        }
      }
      async addEncodedAudioPacket(xx, px, gx) {
        const Zx = await this.mutex.acquire();
        try {
          const Zx = this.getAudioTrackData(xx, px, gx);
          let Px = px.data;
          if (Zx.info.requiresAdtsStripping) {
            const xx = kg(fx.tempFromBytes(Px));
            if (!xx) throw new Error("Expected ADTS frame, didn't get one.");
            const px = null === xx.crcCheck ? 7 : 9;
            Px = Px.subarray(px)
          }
          const Ux = "key" === px.type;
          this.validateTimestamp(Zx.track, px.timestamp, Ux);
          const bx = this.createInternalChunk(Px, px.timestamp, px.duration, px.type);
          Zx.chunkQueue.push(bx), await this.interleaveChunks()
        } finally {
          Zx()
        }
      }
      async addSubtitleCue(xx, px, gx) {
        const Zx = await this.mutex.acquire();
        try {
          const Zx = this.getSubtitleTrackData(xx, gx);
          this.validateTimestamp(Zx.track, px.timestamp, !0);
          let Px = px.text;
          const Ux = Math.round(1e3 * px.timestamp);
          cx.i.lastIndex = 0, Px = Px.replace(cx.i, (xx => {
            const px = (0, cx.m)(xx.slice(1, -1)) - Ux;
            return `<${(0,cx.e)(px)}>`
          }));
          const bx = Fx.md.encode(Px),
            fx = `${px.settings??""}\n${px.identifier??""}\n${px.notes??""}`,
            zx = this.createInternalChunk(bx, px.timestamp, px.duration, "key", fx.trim() ? Fx.md.encode(fx) : null);
          Zx.chunkQueue.push(zx), await this.interleaveChunks()
        } finally {
          Zx()
        }
      }
      async interleaveChunks() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (xx || this.allTracksAreKnown()) {
          xx: for (;;) {
            let px = null,
              gx = 1 / 0;
            for (const Px of this.trackDatas) {
              if (!xx && 0 === Px.chunkQueue.length && !Px.closed) break xx;
              Px.chunkQueue.length > 0 && Px.chunkQueue[0].timestamp < gx && (px = Px, gx = Px.chunkQueue[0].timestamp)
            }
            if (!px) break;
            const Zx = px.chunkQueue.shift();
            this.writeBlock(px, Zx)
          }
          xx || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(xx, px) {
        if ("key" !== px.type) return;
        if (!xx.info.decoderConfig.colorSpace || !xx.info.decoderConfig.colorSpace.matrix) return;
        const gx = new Ix.d(px.data);
        gx.skipBits(2);
        const Zx = gx.readBits(1),
          Px = (gx.readBits(1) << 1) + Zx;
        3 === Px && gx.skipBits(1);
        if (gx.readBits(1)) return;
        if (0 !== gx.readBits(1)) return;
        gx.skipBits(2);
        if (4817730 !== gx.readBits(24)) return;
        Px >= 2 && gx.skipBits(1);
        const Ux = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [xx.info.decoderConfig.colorSpace.matrix];
        (0, Fx.Fd)(px.data, gx.pos, gx.pos + 3, Ux)
      }
      createInternalChunk(xx, px, gx, Zx) {
        return {
          data: xx,
          type: Zx,
          timestamp: px,
          duration: gx,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(xx, px) {
        this.segment || this.createSegment();
        const gx = Math.round(1e3 * px.timestamp),
          Zx = this.trackDatas.every((gx => {
            if (xx === gx) return "key" === px.type;
            const Zx = gx.chunkQueue[0];
            return Zx ? "key" === Zx.type : gx.closed
          }));
        let Px = !1;
        if (this.currentCluster) {
          (0, Fx.F)(null !== this.currentClusterStartMsTimestamp), (0, Fx.F)(null !== this.currentClusterMaxMsTimestamp);
          const xx = gx - this.currentClusterStartMsTimestamp;
          Px = Zx && gx > this.currentClusterMaxMsTimestamp && xx >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || xx > 32767
        } else Px = !0;
        Px && this.createNewCluster(gx);
        const Ux = gx - this.currentClusterStartMsTimestamp;
        if (Ux < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const xx = this.format instanceof Og ? "WebM" : "Matroska";
            bx.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${xx}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const fx = new Uint8Array(4),
          zx = new DataView(fx.buffer);
        zx.setUint8(0, 128 | xx.track.id), zx.setInt16(1, Ux, !1);
        const kx = Math.round(1e3 * px.duration);
        if (!!px.additions || "subtitle" === xx.type) {
          const Zx = {
            id: Yg.BlockGroup,
            data: [{
              id: Yg.Block,
              data: [fx, px.data]
            }, "delta" === px.type ? {
              id: Yg.ReferenceBlock,
              data: new vg(xx.lastWrittenMsTimestamp - gx)
            } : null, px.additions ? {
              id: Yg.BlockAdditions,
              data: [{
                id: Yg.BlockMore,
                data: [{
                  id: Yg.BlockAddID,
                  data: 1
                }, {
                  id: Yg.BlockAdditional,
                  data: px.additions
                }]
              }]
            } : null, kx > 0 ? {
              id: Yg.BlockDuration,
              data: kx
            } : null]
          };
          this.ebmlWriter.writeEBML(Zx)
        } else {
          zx.setUint8(3, Number("key" === px.type) << 7);
          const xx = {
            id: Yg.SimpleBlock,
            data: [fx, px.data]
          };
          this.ebmlWriter.writeEBML(xx)
        }
        this.startTimestamp = Math.min(this.startTimestamp, gx), this.endTimestamp = Math.max(this.endTimestamp, gx + kx), xx.lastWrittenMsTimestamp = gx, this.trackDatasInCurrentCluster.has(xx) || this.trackDatasInCurrentCluster.set(xx, {
          firstMsTimestamp: gx
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, gx)
      }
      createNewCluster(xx) {
        xx = Math.max(0, xx), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Yg.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Yg.Timestamp,
            data: xx
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = xx, this.currentClusterMaxMsTimestamp = xx, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Fx.F)(this.currentCluster), !this.format._options.appendOnly) {
          const xx = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            px = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(xx, 5), this.writer.seek(px)
        }
        if (this.format._options.onCluster) {
          (0, Fx.F)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: xx,
            start: px
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(xx, px, this.currentClusterStartMsTimestamp / 1e3)
        }
        const xx = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          px = new Map;
        for (const [Zx, {
            firstMsTimestamp: Px
          }] of this.trackDatasInCurrentCluster) px.has(Px) || px.set(Px, []), px.get(Px).push(Zx);
        const gx = [...px.entries()].sort(((xx, px) => xx[0] - px[0]));
        for (const [Zx, Px] of gx)(0, Fx.F)(this.cues), this.cues.data.push({
          id: Yg.CuePoint,
          data: [{
            id: Yg.CueTime,
            data: Math.max(0, Zx)
          }, ...Px.map((px => ({
            id: Yg.CueTrackPositions,
            data: [{
              id: Yg.CueTrack,
              data: px.track.id
            }, {
              id: Yg.CueClusterPosition,
              data: xx
            }]
          })))]
        })
      }
      async onTrackClose(xx) {
        const px = await this.mutex.acquire(),
          gx = this.trackDatas.find((px => px.track === xx));
        gx && (gx.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), px()
      }
      async finalize() {
        const xx = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const px of this.trackDatas) px.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Fx.F)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const xx = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(xx, 6);
          const px = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new cg(px), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Fx.F)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        xx()
      }
    }
    const Hg = new Uint32Array(256);
    for (let Vg = 0; Vg < 256; Vg++) {
      let xx = Vg << 24;
      for (let px = 0; px < 8; px++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
      Hg[Vg] = xx >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Bg = new Uint32Array(256);
    for (let Vg = 0; Vg < 256; Vg++) {
      let xx = Vg << 24;
      for (let px = 0; px < 8; px++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
      Bg[Vg] = xx >>> 0 & 4294967295
    }
    const eg = xx => {
        let px = 4294967295;
        for (let gx = 0; gx < xx.length; gx++) {
          const Zx = xx[gx];
          px = (px << 8 ^ Bg[px >>> 24 ^ Zx]) >>> 0
        }
        return px
      },
      Xg = new Uint8Array(16);
    {
      const xx = (0, Fx.sd)(Xg);
      Xg[0] = 0, xx.setUint16(1, 45069, !1), xx.setUint16(3, 1, !1), Xg[5] = 193, Xg[6] = 0, Xg[7] = 0, xx.setUint16(8, 1, !1), xx.setUint16(10, 61440, !1), xx.setUint32(12, eg(Xg.subarray(0, 12)), !1)
    }
    var yg;
    gx(43778);
    ! function(xx) {
      xx[xx.PCM = 1] = "PCM", xx[xx.IEEE_FLOAT = 3] = "IEEE_FLOAT", xx[xx.ALAW = 6] = "ALAW", xx[xx.MULAW = 7] = "MULAW", xx[xx.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(yg || (yg = {}));
    gx(43784), gx(43795), gx(43704);
    class Dg {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((xx => Px.w.includes(xx)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((xx => Px.b.includes(xx)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((xx => Px.u.includes(xx)))
      }
      _codecUnsupportedHint(xx) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Jg extends Dg {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(xx.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== xx.minimumFragmentDuration && (!(0, Fx.Vb)(xx.minimumFragmentDuration) || xx.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== xx.onFtyp && "function" !== typeof xx.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== xx.onMoov && "function" !== typeof xx.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== xx.onMdat && "function" !== typeof xx.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== xx.onMoof && "function" !== typeof xx.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== xx.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(xx.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = xx
      }
      getSupportedTrackCounts() {
        const xx = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: xx
          },
          audio: {
            min: 0,
            max: xx
          },
          subtitle: {
            min: 0,
            max: xx
          },
          total: {
            min: 0,
            max: xx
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
      _createMuxer(xx) {
        return new lg(xx, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Qg extends Jg {
      constructor(xx) {
        super(xx)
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
        return [...Px.w, ...Px.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Px.u]
      }
      _codecUnsupportedHint(xx) {
        return (new Wg).getSupportedCodecs().includes(xx) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Kg extends Jg {
      constructor(xx) {
        super(xx)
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
        return [...Px.w, ...Px.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Px.u]
      }
    }
    class Wg extends Jg {
      constructor(xx) {
        super(xx)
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
        return [...Px.w, ...Px.b]
      }
      _codecUnsupportedHint(xx) {
        return (new Qg).getSupportedCodecs().includes(xx) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class tg extends Dg {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.appendOnly && "boolean" !== typeof xx.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== xx.minimumClusterDuration && (!(0, Fx.Vb)(xx.minimumClusterDuration) || xx.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== xx.onEbmlHeader && "function" !== typeof xx.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== xx.onSegmentHeader && "function" !== typeof xx.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== xx.onCluster && "function" !== typeof xx.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = xx
      }
      _createMuxer(xx) {
        return new Cg(xx, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const xx = 127;
        return {
          video: {
            min: 0,
            max: xx
          },
          audio: {
            min: 0,
            max: xx
          },
          subtitle: {
            min: 0,
            max: xx
          },
          total: {
            min: 0,
            max: xx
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
        return [...Px.w, ...Px.j, ...Px.q.filter((xx => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(xx))), ...Px.u]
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
    class Og extends tg {
      constructor(xx) {
        super(xx)
      }
      getSupportedCodecs() {
        return [...Px.w.filter((xx => ["vp8", "vp9", "av1"].includes(xx))), ...Px.b.filter((xx => ["opus", "vorbis"].includes(xx))), ...Px.u]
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
      _codecUnsupportedHint(xx) {
        return (new tg).getSupportedCodecs().includes(xx) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43704: (xx, px, gx) => {
    gx.d(px, {
      c: () => dx
    });
    var Zx = gx(43713),
      Px = gx(43718),
      Ux = gx(43725),
      bx = gx(43795),
      Fx = gx(43762),
      fx = gx(43760),
      zx = gx(43744),
      kx = gx(43778),
      sx = gx(43734);
    const ax = ["video", "audio", "subtitle"];
    class wx {
      constructor(xx, px, gx, Zx, Px) {
        this.id = xx, this.output = px, this.type = gx, this.source = Zx, this.metadata = Px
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
      canBePairedWith(xx) {
        if (!(xx instanceof wx)) throw new TypeError("other must be an OutputTrack.");
        if (this === xx) return !1;
        const px = (0, Zx.qd)(this.metadata.group),
          gx = (0, Zx.qd)(xx.metadata.group);
        for (const Zx of px) {
          if (this.type !== xx.type && gx.some((xx => Zx === xx))) return !0;
          if (gx.some((xx => Zx._pairedGroups.has(xx)))) return !0
        }
        return !1
      }
    }
    class Nx extends wx {
      constructor(xx, px, gx, Zx) {
        super(xx, px, "video", gx, Zx)
      }
    }
    class lx extends wx {
      constructor(xx, px, gx, Zx) {
        super(xx, px, "audio", gx, Zx)
      }
    }
    class Ix extends wx {
      constructor(xx, px, gx, Zx) {
        super(xx, px, "subtitle", gx, Zx)
      }
    }
    class cx {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(xx) {
        if (!(xx instanceof cx)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === xx) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(xx), xx._pairedGroups.add(this)
      }
    }
    const vx = xx => {
      if (!xx || "object" !== typeof xx) throw new TypeError("metadata must be an object.");
      if (void 0 !== xx.languageCode && !(0, Zx.Mb)(xx.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== xx.name && "string" !== typeof xx.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== xx.disposition && (0, Px.m)(xx.disposition), void 0 !== xx.maximumPacketCount && (!Number.isInteger(xx.maximumPacketCount) || xx.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== xx.bitrate && (!Number.isFinite(xx.bitrate) || xx.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== xx.averageBitrate && (!Number.isFinite(xx.averageBitrate) || xx.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== xx.group && !(xx.group instanceof cx) && (!Array.isArray(xx.group) || xx.group.some((xx => !(xx instanceof cx))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class dx extends Zx.f {
      get target() {
        const xx = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(xx);
        const px = this._getRootTarget();
        if ((0, Zx.bc)(px)) throw new TypeError(xx);
        return px
      }
      constructor(xx) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new cx, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Zx.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (!(xx.format instanceof Ux.h)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(xx.target instanceof Fx.j || xx.target instanceof Fx.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (xx.target instanceof Fx.j && this._rememberTarget(xx.target), void 0 !== xx.initTarget && !(xx.initTarget instanceof Fx.j) && "function" !== typeof xx.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = xx.format, this.Bs = xx.target, this._onFinalize = xx.onFinalize ?? null, this._initTarget = xx.initTarget ?? null, this._initTarget instanceof Fx.j && this._rememberTarget(this._initTarget), this._muxer = xx.format._createMuxer(this)
      }
      _getTargetValidated(xx) {
        (0, Zx.F)(this.Bs instanceof Fx.g);
        const px = this.Bs.getTarget(xx),
          gx = xx => {
            if (!(xx instanceof Fx.j)) throw new TypeError("getTarget must return a Target.");
            return xx
          };
        return (0, Zx.bc)(px) ? px.then(gx) : gx(px)
      }
      async _getTarget(xx) {
        (0, Zx.F)(this.Bs instanceof Fx.g);
        const px = await this._getTargetValidated(xx);
        return this._emit("target", {
          target: px,
          request: xx,
          isRoot: xx.isRoot
        }), "canceled" === this.state ? await px._close() : this._rememberTarget(px), px
      }
      _rememberTarget(xx) {
        this._unfinalizedTargets.add(xx), xx.on("finalized", (() => this._unfinalizedTargets.delete(xx)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Zx.F)(null !== this._initTarget), this._initTarget instanceof Fx.j) return this._initTarget;
        const xx = await this._initTarget();
        return "canceled" === this.state ? await xx._close() : this._rememberTarget(xx), xx
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Bs instanceof Fx.j) return this._emit("target", {
          target: this.Bs,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Bs, this.Bs;
        const xx = {
            path: this.Bs.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          px = this._getTargetValidated(xx),
          gx = px => ("canceled" === this.state ? px._close() : this._rememberTarget(px), this._emit("target", {
            target: px,
            request: xx,
            isRoot: !0
          }), this._rootTarget = px, px);
        return (0, Zx.bc)(px) ? this._rootTargetPromise = px.then(gx) : gx(px)
      }
      _getRootWriter(xx) {
        return this._rootWriterPromise ??= (async () => {
          const px = await this._getRootTarget(),
            gx = new fx.d(px, "boolean" === typeof xx ? xx : xx(px));
          return gx.start(), gx
        })()
      }
      addVideoTrack(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof bx.n)) throw new TypeError("source must be a VideoSource.");
        if (vx(px), void 0 !== px.rotation && ![0, 90, 180, 270].includes(px.rotation)) throw new TypeError(`Invalid video rotation: ${px.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== px.flip && "boolean" !== typeof px.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== px.transformationMatrix && (!Array.isArray(px.transformationMatrix) || 9 !== px.transformationMatrix.length || !px.transformationMatrix.every((xx => Number.isFinite(xx))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== px.frameRate && (!Number.isFinite(px.frameRate) || px.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${px.frameRate}. Must be a positive number.`);
        if (void 0 !== px.hasOnlyKeyPackets && "boolean" !== typeof px.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== px.canBeTransparent && "boolean" !== typeof px.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== px.decoderConfig && (0, sx.X)({
            decoderConfig: px.decoderConfig
          }, xx._codec), void 0 !== px.primingPacket) {
          if (!(px.primingPacket instanceof kx.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === px.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const gx = {
          ...px
        };
        return gx.group ??= this.defaultTrackGroup, this._addTrack(new Nx(this.tracks.length + 1, this, xx, gx))
      }
      addAudioTrack(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof bx.c)) throw new TypeError("source must be an AudioSource.");
        if (vx(px), void 0 !== px.decoderConfig && (0, sx.U)({
            decoderConfig: px.decoderConfig
          }, xx._codec), void 0 !== px.primingPacket) {
          if (!(px.primingPacket instanceof kx.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === px.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const gx = {
          ...px
        };
        return gx.group ??= this.defaultTrackGroup, this._addTrack(new lx(this.tracks.length + 1, this, xx, gx))
      }
      addSubtitleTrack(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof bx.j)) throw new TypeError("source must be a SubtitleSource.");
        vx(px);
        const gx = {
          ...px
        };
        return gx.group ??= this.defaultTrackGroup, this._addTrack(new Ix(this.tracks.length + 1, this, xx, gx))
      }
      setMetadataTags(xx) {
        if ((0, Px.l)(xx), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = xx
      }
      _addTrack(xx) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (xx.source._connectedTrack) throw new Error("Source is already used for a track.");
        const px = this.format.getSupportedTrackCounts(),
          gx = this.tracks.reduce(((px, gx) => px + (gx.type === xx.type ? 1 : 0)), 0),
          Zx = px[xx.type].max;
        if (gx === Zx) throw new Error(0 === Zx ? `${this.format._name} does not support ${xx.type} tracks.` : `${this.format._name} does not support more than ${Zx} ${xx.type} track` + (1 === Zx ? "" : "s") + ".");
        const Px = px.total.max;
        if (this.tracks.length === Px) throw new Error(`${this.format._name} does not support more than ${Px} tracks` + (1 === Px ? "" : "s") + " in total.");
        if (xx.isVideoTrack()) {
          const px = this.format.getSupportedVideoCodecs();
          if (0 === px.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!px.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${px.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        } else if (xx.isAudioTrack()) {
          const px = this.format.getSupportedAudioCodecs();
          if (0 === px.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!px.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${px.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        } else if (xx.isSubtitleTrack()) {
          const px = this.format.getSupportedSubtitleCodecs();
          if (0 === px.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!px.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${px.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        }
        return this.tracks.push(xx), xx.source._connectedTrack = xx, xx
      }
      hasEnoughTracks() {
        const xx = this.format.getSupportedTrackCounts();
        for (const gx of ax) {
          if (this.tracks.reduce(((xx, px) => xx + (px.type === gx ? 1 : 0)), 0) < xx[gx].min) return !1
        }
        const px = xx.total.min;
        return !(this.tracks.length < px)
      }
      async start() {
        const xx = this.format.getSupportedTrackCounts();
        for (const gx of ax) {
          const px = this.tracks.reduce(((xx, px) => xx + (px.type === gx ? 1 : 0)), 0),
            Zx = xx[gx].min;
          if (px < Zx) throw new Error(Zx === xx[gx].max ? `${this.format._name} requires exactly ${Zx} ${gx} track${1===Zx?"":"s"}.` : `${this.format._name} requires at least ${Zx} ${gx} track${1===Zx?"":"s"}.`)
        }
        const px = xx.total.min;
        if (this.tracks.length < px) throw new Error(px === xx.total.max ? `${this.format._name} requires exactly ${px} track` + (1 === px ? "" : "s") + "." : `${this.format._name} requires at least ${px} track` + (1 === px ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (zx.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const xx = this._mutex.acquire();
          try {
            await this._muxer.start();
            const xx = this.tracks.map((xx => xx.source._start()));
            await Promise.all(xx)
          } finally {
            (await xx)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const xx = await this._mutex.acquire();
          try {
            const xx = this.tracks.map((xx => xx.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(xx), await Promise.all([...this._unfinalizedTargets].map((xx => xx._close()))), this._unfinalizedTargets.clear()
          } finally {
            xx()
          }
        })() : void("finalized" === this.state && zx.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (zx.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const xx = await this._mutex.acquire();
          try {
            const xx = this.tracks.map((xx => xx.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(xx), await this._muxer.finalize(), this._rootWriterPromise) {
              const xx = await this._rootWriterPromise;
              xx.finalized || (await xx.flush(), await xx.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (px) {
            throw this.state = "canceled", px
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((xx => xx._close().catch((() => {}))))), this._unfinalizedTargets.clear(), xx()
          }
        })()
      }
    }
  },
  43778: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      i: () => Px
    });
    var Zx = gx(43713);
    const Px = new Uint8Array(0);
    class Ux {
      constructor(xx, px, gx, Zx) {
        let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          bx = arguments.length > 5 ? arguments[5] : void 0,
          Fx = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = xx, this.type = px, this.timestamp = gx, this.duration = Zx, this.sequenceNumber = Ux, xx === Px && void 0 === bx) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === bx && (bx = xx.byteLength), !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== px && "delta" !== px) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(gx)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Zx) || Zx < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Ux)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(bx) || bx < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Fx && ("object" !== typeof Fx || !Fx)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Fx?.alpha && !(Fx.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Fx?.alphaByteLength && (!Number.isInteger(Fx.alphaByteLength) || Fx.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = bx, this.sideData = Fx ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Px
      }
      get microsecondTimestamp() {
        return Math.trunc(Zx.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Zx.p * this.duration)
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: xx,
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
      static fromEncodedChunk(xx, px) {
        if (!(xx instanceof EncodedVideoChunk || xx instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const gx = new Uint8Array(xx.byteLength);
        return xx.copyTo(gx), new Ux(gx, xx.type, xx.timestamp / 1e6, (xx.duration ?? 0) / 1e6, void 0, void 0, px)
      }
      clone(xx) {
        if (void 0 !== xx && ("object" !== typeof xx || null === xx)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== xx?.data && !(xx.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== xx?.type && "key" !== xx.type && "delta" !== xx.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== xx?.timestamp && !Number.isFinite(xx.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== xx?.duration && !Number.isFinite(xx.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== xx?.sequenceNumber && !Number.isFinite(xx.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== xx?.sideData && ("object" !== typeof xx.sideData || null === xx.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Ux(xx?.data ?? this.data, xx?.type ?? this.type, xx?.timestamp ?? this.timestamp, xx?.duration ?? this.duration, xx?.sequenceNumber ?? this.sequenceNumber, this.byteLength, xx?.sideData ?? this.sideData)
      }
    }
  },
  43793: (xx, px, gx) => {
    gx.d(px, {
      e: () => Xx,
      i: () => wx,
      k: () => Ox,
      n: () => Wx,
      r: () => qx
    });
    var Zx = gx(43713),
      Px = gx(43744),
      Ux = function(xx, px, gx) {
        if (null !== px && void 0 !== px) {
          if ("object" !== typeof px && "function" !== typeof px) throw new TypeError("Object expected.");
          var Zx, Px;
          if (gx) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Zx = px[Symbol.asyncDispose]
          }
          if (void 0 === Zx) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Zx = px[Symbol.dispose], gx && (Px = Zx)
          }
          if ("function" !== typeof Zx) throw new TypeError("Object not disposable.");
          Px && (Zx = function() {
            try {
              Px.call(this)
            } catch (xx) {
              return Promise.reject(xx)
            }
          }), xx.stack.push({
            value: px,
            dispose: Zx,
            async: gx
          })
        } else gx && xx.stack.push({
          async: !0
        });
        return px
      },
      bx = function(xx) {
        return function(px) {
          function gx(gx) {
            px.error = px.hasError ? new xx(gx, px.error, "An error was suppressed during disposal.") : gx, px.hasError = !0
          }
          var Zx, Px = 0;
          return function xx() {
            for (; Zx = px.stack.pop();) try {
              if (!Zx.async && 1 === Px) return Px = 0, px.stack.push(Zx), Promise.resolve().then(xx);
              if (Zx.dispose) {
                var Ux = Zx.dispose.call(Zx.value);
                if (Zx.async) return Px |= 2, Promise.resolve(Ux).then(xx, (function(px) {
                  return gx(px), xx()
                }))
              } else Px |= 1
            } catch (bx) {
              gx(bx)
            }
            if (1 === Px) return px.hasError ? Promise.reject(px.error) : Promise.resolve();
            if (px.hasError) throw px.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(xx, px, gx) {
        var Zx = new Error(gx);
        return Zx.name = "SuppressedError", Zx.error = xx, Zx.suppressed = px, Zx
      });
    (0, Zx.Ac)();
    let Fx = -1 / 0,
      fx = -1 / 0,
      zx = null;
    "undefined" !== typeof FinalizationRegistry && (zx = new FinalizationRegistry((xx => {
      const px = performance.now();
      "video" === xx.type ? (px - Fx >= 1e3 && (Px.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Fx = px), "undefined" !== typeof VideoFrame && xx.data instanceof VideoFrame && xx.data.close()) : (px - fx >= 1e3 && (Px.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), fx = px), "undefined" !== typeof AudioData && xx.data instanceof AudioData && xx.data.close())
    })));
    class kx {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const sx = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      ax = new Set(sx);
    class wx {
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
        return Math.trunc(Zx.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Zx.p * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(xx, px) {
        if (this._closed = !1, xx instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && xx instanceof SharedArrayBuffer || ArrayBuffer.isView(xx)) {
          if (!px || "object" !== typeof px) throw new TypeError("init must be an object.");
          if (void 0 === px.format || !ax.has(px.format)) throw new TypeError("init.format must be one of: " + sx.join(", "));
          if (!Number.isInteger(px.codedWidth) || px.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(px.codedHeight) || px.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== px.rotation && ![0, 90, 180, 270].includes(px.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== px.flip && "boolean" !== typeof px.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(px.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== px.duration && (!Number.isFinite(px.duration) || px.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== px.layout) {
            if (!Array.isArray(px.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const xx of px.layout) {
              if (!xx || "object" !== typeof xx || Array.isArray(xx)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(xx.offset) || xx.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(xx.stride) || xx.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== px.visibleRect && (0, Zx.xd)(px.visibleRect, "init.visibleRect"), void 0 !== px.displayWidth && (!Number.isInteger(px.displayWidth) || px.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== px.displayHeight && (!Number.isInteger(px.displayHeight) || px.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== px.displayWidth !== (void 0 !== px.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = px.format, this.rotation = px.rotation ?? 0, this.flip = px.flip ?? !1, this.timestamp = px.timestamp, this.duration = px.duration ?? 0;
          const gx = px.layout ?? nx(px.format, px.codedWidth, px.codedHeight);
          let Px = px.colorSpace ?? null;
          null === Px && (Px = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: px.visibleRect?.left ?? 0,
            top: px.visibleRect?.top ?? 0,
            width: px.visibleRect?.width ?? px.codedWidth,
            height: px.visibleRect?.height ?? px.codedHeight
          }, void 0 !== px.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? px.displayWidth : px.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? px.displayHeight : px.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = px._doNotCopy ? (0, Zx.td)(xx) : (0, Zx.td)(xx).slice(), this._layout = gx, this.colorSpace = new vx(Px)
        } else if ("undefined" !== typeof VideoFrame && xx instanceof VideoFrame) {
          if (void 0 !== px?.rotation && ![0, 90, 180, 270].includes(px.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== px?.flip && "boolean" !== typeof px.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== px?.timestamp && !Number.isFinite(px?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== px?.duration && (!Number.isFinite(px.duration) || px.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== px?.visibleRect && (0, Zx.xd)(px.visibleRect, "init.visibleRect"), this._data = xx, this._layout = null, this.format = xx.format, this.visibleRect = {
            left: xx.visibleRect?.x ?? 0,
            top: xx.visibleRect?.y ?? 0,
            width: xx.visibleRect?.width ?? xx.codedWidth,
            height: xx.visibleRect?.height ?? xx.codedHeight
          }, this.rotation = px?.rotation ?? 0, this.flip = px?.flip ?? !1, this.squarePixelWidth = xx.displayWidth, this.squarePixelHeight = xx.displayHeight, this.timestamp = px?.timestamp ?? xx.timestamp / 1e6, this.duration = px?.duration ?? (xx.duration ?? 0) / 1e6, this.colorSpace = new vx(xx.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && xx instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && xx instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && xx instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && xx instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && xx instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && xx instanceof OffscreenCanvas) {
          if (!px || "object" !== typeof px) throw new TypeError("init must be an object.");
          if (void 0 !== px.rotation && ![0, 90, 180, 270].includes(px.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== px.flip && "boolean" !== typeof px.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(px.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== px.duration && (!Number.isFinite(px.duration) || px.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== px.visibleRect && (0, Zx.xd)(px.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new wx(new VideoFrame(xx, {
            timestamp: Math.trunc(px.timestamp * Zx.p),
            duration: Math.trunc((px.duration ?? 0) * Zx.p) || void 0,
            visibleRect: px.visibleRect && {
              x: px.visibleRect.left,
              y: px.visibleRect.top,
              width: px.visibleRect.width,
              height: px.visibleRect.height
            }
          }), px);
          let gx = 0,
            Px = 0;
          if ("naturalWidth" in xx ? (gx = xx.naturalWidth, Px = xx.naturalHeight) : "videoWidth" in xx ? (gx = xx.videoWidth, Px = xx.videoHeight) : "width" in xx && (gx = Number(xx.width), Px = Number(xx.height)), !gx || !Px) throw new TypeError("Could not determine dimensions.");
          const Ux = px.visibleRect ?? {
              left: 0,
              top: 0,
              width: gx,
              height: Px
            },
            bx = new OffscreenCanvas(Ux.width, Ux.height),
            Fx = bx.getContext("2d", {
              alpha: (0, Zx.Ib)(),
              willReadFrequently: !0
            });
          if (!Fx) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Fx.drawImage(xx, -Ux.left, -Ux.top), this._data = bx, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Ux.width,
            height: Ux.height
          }, this.squarePixelWidth = Ux.width, this.squarePixelHeight = Ux.height, this.rotation = px.rotation ?? 0, this.flip = px.flip ?? !1, this.timestamp = px.timestamp, this.duration = px.duration ?? 0, this.colorSpace = new vx({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(xx instanceof kx)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!px || "object" !== typeof px) throw new TypeError("init must be an object.");
          if (void 0 !== px.rotation && ![0, 90, 180, 270].includes(px.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== px.flip && "boolean" !== typeof px.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(px.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== px.duration && (!Number.isFinite(px.duration) || px.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), null !== this.format && !sx.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: xx.getCodedWidth(),
              height: xx.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = xx.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = xx.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = px.rotation ?? 0, this.flip = px.flip ?? !1, this.timestamp = px.timestamp, this.duration = px.duration ?? 0, this.colorSpace = xx.getColorSpace()
        }
        this.encodeOptions = px?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Zx.id)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), zx?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Zx.F)(null !== this._data), this._data instanceof kx ? new wx(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : dx(this._data) ? new wx(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Zx.F)(this._layout), new wx(this._data, {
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
        })) : new wx(this._data, {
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
        this._closed || (zx?.unregister(this), this._data instanceof kx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : dx(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (hx(xx), this._closed) throw new Error("VideoSample is closed.");
        if (null == (xx.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (dx(this._data)) return this._data.allocationSize(xx);
        return Lx(this, xx).allocationSize
      }
      async copyTo(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Zx.yb)(xx)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (hx(px), this._closed) throw new Error("VideoSample is closed.");
        if (null == (px.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Zx.F)(null !== this._data), dx(this._data)) return this._data.copyTo(xx, px);
        if (px.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(px.format)) {
          if (!(this._data instanceof kx)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const gx = this.toVideoFrame(),
              Zx = await gx.copyTo(xx, px);
            return gx.close(), Zx
          } {
            const gx = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Zx = Ux(gx, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, px.colorSpace ?? "srgb"), !1);
              if (!(Zx instanceof wx)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Zx.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Zx.format}' instead.`);
              return await Zx.copyTo(xx, px)
            } catch (ax) {
              gx.error = ax, gx.hasError = !0
            } finally {
              bx(gx)
            }
          }
        }
        const gx = Lx(this, px);
        (0, Zx.F)(this.format);
        const Px = (0, Zx.td)(xx);
        if (Px.byteLength < gx.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${gx.allocationSize}, Available: ${Px.byteLength}`);
        const Fx = ox(this.format);
        let fx;
        if (this._data instanceof kx) {
          let xx = this._data.getDataPlanes();
          if ((0, Zx.bc)(xx) && (xx = await xx), !Array.isArray(xx) || xx.some((xx => !(xx.data instanceof Uint8Array) || !Number.isInteger(xx.stride) || xx.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          fx = xx
        } else if (this._data instanceof Uint8Array)(0, Zx.F)(this._layout), (0, Zx.F)(this._layout.length === Fx.length), fx = this._layout.map(((xx, px) => {
          const gx = Math.ceil(this.codedHeight / Fx[px].heightDivisor);
          return {
            data: this._data.subarray(xx.offset, xx.offset + xx.stride * gx),
            stride: xx.stride
          }
        }));
        else {
          const xx = this._data.getContext("2d");
          (0, Zx.F)(xx);
          const px = xx.getImageData(0, 0, this.codedWidth, this.codedHeight);
          fx = [{
            data: (0, Zx.td)(px.data),
            stride: 4 * this.codedWidth
          }]
        }
        const zx = [],
          sx = Fx.length;
        for (let Zx = 0; Zx < sx; Zx++) {
          const xx = gx.computedLayouts[Zx],
            px = fx[Zx].stride,
            Ux = fx[Zx].data;
          let bx = xx.sourceTop * px;
          bx += xx.sourceLeftBytes;
          let Fx = xx.destinationOffset;
          const kx = xx.sourceWidthBytes,
            sx = {
              offset: Fx,
              stride: xx.destinationStride
            };
          for (let gx = 0; gx < xx.sourceHeight; gx++) {
            if (bx + kx > Ux.byteLength) throw new Error("Source buffer OOB read.");
            if (Fx + kx > Px.byteLength) throw new Error("Destination buffer OOB write.");
            const gx = Ux.subarray(bx, bx + kx);
            Px.set(gx, Fx), bx += px, Fx += xx.destinationStride
          }
          zx.push(sx)
        }
        if (void 0 !== px.format) {
          const xx = this.format.startsWith("RGB") !== px.format.startsWith("RGB"),
            Zx = this.format.includes("X") && px.format.includes("A");
          if (xx || Zx)
            for (let px = 0; px < gx.allocationSize; px += 4) {
              if (xx) {
                const xx = Px[px],
                  gx = Px[px + 2];
                Px[px] = gx, Px[px + 2] = xx
              }
              Zx && (Px[px + 3] = 255)
            }
        }
        return zx
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Zx.F)(null !== this._data), this._data instanceof kx) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const xx = this._data.getDataPlanes();
          if ((0, Zx.bc)(xx)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const px = xx.reduce(((xx, px) => xx + px.data.byteLength), 0),
            gx = new Uint8Array(px);
          let Px = 0;
          const Ux = [];
          for (const Zx of xx) gx.set(Zx.data, Px), Ux.push(Px), Px += Zx.data.byteLength;
          return new VideoFrame(gx, {
            format: this.format,
            layout: xx.map(((xx, px) => ({
              offset: Ux[px],
              stride: xx.stride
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
        return dx(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Zx.F)(this._layout), new VideoFrame(this._data, {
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
      draw(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        let zx = 0,
          kx = 0,
          sx = this.displayWidth,
          ax = this.displayHeight,
          wx = 0,
          Nx = 0,
          lx = this.displayWidth,
          Ix = this.displayHeight;
        if (void 0 !== Ux ? (zx = px, kx = gx, sx = Zx, ax = Px, wx = Ux, Nx = bx, void 0 !== Fx ? (lx = Fx, Ix = fx) : (lx = sx, Ix = ax)) : (wx = px, Nx = gx, void 0 !== Zx && (lx = Zx, Ix = Px)), !("undefined" !== typeof CanvasRenderingContext2D && xx instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && xx instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(zx)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(kx)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(sx) || sx < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(ax) || ax < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(wx)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Nx)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(lx) || lx < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Ix) || Ix < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: zx,
          sy: kx,
          sWidth: sx,
          sHeight: ax
        } = this._unmapSourceRegion(zx, kx, sx, ax, this.rotation, this.flip));
        const cx = this.toCanvasImageSource();
        xx.save();
        const vx = wx + lx / 2,
          dx = Nx + Ix / 2;
        xx.translate(vx, dx), this.flip && xx.scale(-1, 1), xx.rotate(this.rotation * Math.PI / 180);
        const Yx = this.rotation % 180 === 0 ? 1 : lx / Ix;
        xx.scale(1 / Yx, Yx), xx.drawImage(cx, zx, kx, sx, ax, -lx / 2, -Ix / 2, lx, Ix), xx.restore()
      }
      drawWithFit(xx, px) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && xx instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && xx instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!px || "object" !== typeof px) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(px.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== px.rotation && ![0, 90, 180, 270].includes(px.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== px.flip && "boolean" !== typeof px.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== px.crop && qx(px.crop, "options.");
        const gx = xx.canvas.width,
          Zx = xx.canvas.height,
          Px = px.rotation ?? this.rotation,
          Ux = px.flip ?? this.flip,
          [bx, Fx] = Px % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let fx, zx, kx, sx, ax = px.crop;
        ax && (ax = Yx(ax, bx, Fx));
        const {
          sx: wx,
          sy: Nx,
          sWidth: lx,
          sHeight: Ix
        } = this._unmapSourceRegion(px.crop?.left ?? 0, px.crop?.top ?? 0, px.crop?.width ?? bx, px.crop?.height ?? Fx, Px, Ux);
        if ("fill" === px.fit) fx = 0, zx = 0, kx = gx, sx = Zx;
        else {
          const [xx, Px] = px.crop ? [px.crop.width, px.crop.height] : [bx, Fx], Ux = "contain" === px.fit ? Math.min(gx / xx, Zx / Px) : Math.max(gx / xx, Zx / Px);
          kx = xx * Ux, sx = Px * Ux, fx = (gx - kx) / 2, zx = (Zx - sx) / 2
        }
        xx.save();
        const cx = Px % 180 === 0 ? 1 : kx / sx;
        xx.translate(gx / 2, Zx / 2), Ux && xx.scale(-1, 1), xx.rotate(Px * Math.PI / 180), xx.scale(1 / cx, cx), xx.translate(-gx / 2, -Zx / 2), xx.drawImage(this.toCanvasImageSource(), wx, Nx, lx, Ix, fx, zx, kx, sx), xx.restore()
      }
      _unmapSourceRegion(xx, px, gx, Zx, Px, Ux) {
        if (Ux) {
          xx = (Px % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - xx - gx
        }
        return 90 === Px ? [xx, px, gx, Zx] = [px, this.squarePixelHeight - xx - gx, Zx, gx] : 180 === Px ? [xx, px] = [this.squarePixelWidth - xx - gx, this.squarePixelHeight - px - Zx] : 270 === Px && ([xx, px, gx, Zx] = [this.squarePixelWidth - px - Zx, xx, Zx, gx]), {
          sx: xx,
          sy: px,
          sWidth: gx,
          sHeight: Zx
        }
      }
      _drawWithFitAndMipmapping(xx, px, gx) {
        const Zx = xx.width,
          Px = xx.height,
          [Ux, bx] = gx.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Fx = gx.crop ? gx.crop.width : Ux,
          fx = gx.crop ? gx.crop.height : bx;
        let zx = 0;
        2 * Zx < Fx && 2 * Px < fx && (zx = Math.floor(Math.log2(Math.min(Fx / Zx, fx / Px))));
        const kx = Zx * 2 ** zx,
          sx = Px * 2 ** zx,
          {
            canvas: ax,
            context: wx,
            isNew: Nx
          } = zx > 0 ? cx(kx, sx) : {
            canvas: xx,
            context: px,
            isNew: gx.targetIsFresh
          };
        wx.imageSmoothingQuality = "high", gx.fillBlack ? (wx.fillStyle = "black", wx.fillRect(0, 0, kx, sx)) : Nx || wx.clearRect(0, 0, kx, sx), this.drawWithFit(wx, {
          fit: gx.fit,
          rotation: gx.rotation,
          flip: gx.flip,
          crop: gx.crop
        }), wx.globalCompositeOperation = "copy";
        for (let lx = zx; lx > 1; lx--) {
          const xx = Zx * 2 ** lx,
            px = Px * 2 ** lx;
          wx.drawImage(ax, 0, 0, xx, px, 0, 0, xx / 2, px / 2)
        }
        wx.globalCompositeOperation = "source-over", zx > 0 && (px.imageSmoothingQuality = "high", px.globalCompositeOperation = "copy", px.drawImage(ax, 0, 0, 2 * Zx, 2 * Px, 0, 0, Zx, Px), px.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Zx.F)(null !== this._data), this._data instanceof kx || this._data instanceof Uint8Array) {
          const xx = this.toVideoFrame();
          return queueMicrotask((() => xx.close())), xx
        }
        return this._data
      }
      async transform(xx) {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.width && (!Number.isInteger(xx.width) || xx.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== xx.height && (!Number.isInteger(xx.height) || xx.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== xx.roundDimensionsTo && (!Number.isInteger(xx.roundDimensionsTo) || xx.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== xx.fit && !["fill", "contain", "cover"].includes(xx.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== xx.width && void 0 !== xx.height && void 0 === xx.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== xx.rotate && ![0, 90, 180, 270].includes(xx.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== xx.flip && "boolean" !== typeof xx.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== xx.crop && qx(xx.crop, "options."), void 0 !== xx.alpha && !["keep", "discard"].includes(xx.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: px,
          flip: gx
        } = (0, Zx.fb)(this.rotation, this.flip, xx.rotate ?? 0, xx.flip ?? !1), [Px, Ux] = px % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let bx = xx.crop;
        bx && (bx = Yx(bx, Px, Ux));
        const Fx = bx ? bx.width : Px,
          fx = bx ? bx.height : Ux,
          zx = Fx / fx;
        let kx, sx;
        void 0 !== xx.width && void 0 === xx.height ? (kx = xx.width, sx = kx / zx) : void 0 === xx.width && void 0 !== xx.height ? (sx = xx.height, kx = sx * zx) : void 0 !== xx.width && void 0 !== xx.height ? (kx = xx.width, sx = xx.height) : (kx = Fx, sx = fx), kx = (0, Zx.Wc)(kx, xx.roundDimensionsTo ?? 1), sx = (0, Zx.Wc)(sx, xx.roundDimensionsTo ?? 1);
        const ax = {
          width: kx,
          height: sx,
          fit: xx.fit ?? "fill",
          rotation: px,
          flip: gx,
          crop: bx ?? {
            left: 0,
            top: 0,
            width: Px,
            height: Ux
          },
          alpha: xx.alpha ?? "keep"
        };
        for (const wx of Nx) {
          let xx = wx(this, ax);
          if ((0, Zx.bc)(xx) && (xx = await xx), null !== xx) return xx
        }
        const {
          canvas: lx,
          context: Ix,
          isNew: vx
        } = cx(ax.width, ax.height);
        return this._drawWithFitAndMipmapping(lx, Ix, {
          fit: ax.fit,
          rotation: ax.rotation,
          flip: ax.flip,
          crop: ax.crop,
          targetIsFresh: vx,
          fillBlack: "discard" === ax.alpha
        }), new wx(lx, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(xx) {
        if (![0, 90, 180, 270].includes(xx)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = xx
      }
      setFlip(xx) {
        if ("boolean" !== typeof xx) throw new TypeError("newFlip must be a boolean.");
        this.flip = xx
      }
      setTimestamp(xx) {
        if (!Number.isFinite(xx)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = xx
      }
      setDuration(xx) {
        if (!Number.isFinite(xx) || xx < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = xx
      }
      setEncodeOptions(xx) {
        if (!xx || "object" !== typeof xx) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = xx
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Nx = [],
      lx = [];
    let Ix = 0;
    const cx = (xx, px) => {
      for (const Zx of lx)
        if (Zx.canvas.width === xx && Zx.canvas.height === px) return Zx.age = Ix++, {
          canvas: Zx.canvas,
          context: Zx.context,
          isNew: !1
        };
      let gx;
      if ("undefined" !== typeof OffscreenCanvas) gx = new OffscreenCanvas(xx, px);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        gx = document.createElement("canvas"), gx.width = xx, gx.height = px
      }
      const Px = gx.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Px) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return lx.length >= 3 && lx.splice((0, Zx.z)(lx, (xx => xx.age)), 1), lx.push({
        canvas: gx,
        context: Px,
        age: Ix++
      }), {
        canvas: gx,
        context: Px,
        isNew: !0
      }
    };
    class vx {
      constructor(xx) {
        if (void 0 !== xx) {
          if (!xx || "object" !== typeof xx) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const px = Object.keys(Zx.d);
          if (null != xx.primaries && !px.includes(xx.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${px.join(", ")}.`);
          const gx = Object.keys(Zx.t);
          if (null != xx.transfer && !gx.includes(xx.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${gx.join(", ")}.`);
          const Px = Object.keys(Zx.k);
          if (null != xx.matrix && !Px.includes(xx.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Px.join(", ")}.`);
          if (null != xx.fullRange && "boolean" !== typeof xx.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = xx?.primaries ?? null, this.transfer = xx?.transfer ?? null, this.matrix = xx?.matrix ?? null, this.fullRange = xx?.fullRange ?? null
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
    const dx = xx => "undefined" !== typeof VideoFrame && xx instanceof VideoFrame,
      Yx = (xx, px, gx) => {
        const Px = Math.min(xx.left, px),
          Ux = Math.min(xx.top, gx),
          bx = Math.min(xx.width, px - Px),
          Fx = Math.min(xx.height, gx - Ux);
        return (0, Zx.F)(bx >= 0), (0, Zx.F)(Fx >= 0), {
          left: Px,
          top: Ux,
          width: bx,
          height: Fx
        }
      },
      qx = (xx, px) => {
        if (!xx || "object" !== typeof xx) throw new TypeError(px + "crop, when provided, must be an object.");
        if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(px + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(xx.top) || xx.top < 0) throw new TypeError(px + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(xx.width) || xx.width < 0) throw new TypeError(px + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(xx.height) || xx.height < 0) throw new TypeError(px + "crop.height must be a non-negative integer.")
      },
      hx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.colorSpace && !["display-p3", "srgb"].includes(xx.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== xx.format && "string" !== typeof xx.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== xx.layout) {
          if (!Array.isArray(xx.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const px of xx.layout) {
            if (!px || "object" !== typeof px) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(px.offset) || px.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(px.stride) || px.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== xx.rect) {
          if (!xx.rect || "object" !== typeof xx.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== xx.rect.x && (!Number.isInteger(xx.rect.x) || xx.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== xx.rect.y && (!Number.isInteger(xx.rect.y) || xx.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== xx.rect.width && (!Number.isInteger(xx.rect.width) || xx.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== xx.rect.height && (!Number.isInteger(xx.rect.height) || xx.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      nx = (xx, px, gx) => {
        const Zx = ox(xx),
          Px = [];
        let Ux = 0;
        for (const bx of Zx) {
          const xx = Math.ceil(px / bx.widthDivisor),
            Zx = Math.ceil(gx / bx.heightDivisor),
            Fx = xx * bx.sampleBytes,
            fx = Fx * Zx;
          Px.push({
            offset: Ux,
            stride: Fx
          }), Ux += fx
        }
        return Px
      },
      ox = xx => {
        const px = (xx, px, gx, Zx, Px) => {
          const Ux = [{
            sampleBytes: xx,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: px,
            widthDivisor: gx,
            heightDivisor: Zx
          }, {
            sampleBytes: px,
            widthDivisor: gx,
            heightDivisor: Zx
          }];
          return Px && Ux.push({
            sampleBytes: xx,
            widthDivisor: 1,
            heightDivisor: 1
          }), Ux
        };
        switch (xx) {
          case "I420":
            return px(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return px(2, 2, 2, 2, !1);
          case "I420A":
            return px(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return px(2, 2, 2, 2, !0);
          case "I422":
            return px(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return px(2, 2, 2, 1, !1);
          case "I422A":
            return px(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return px(2, 2, 2, 1, !0);
          case "I444":
            return px(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return px(2, 2, 1, 1, !1);
          case "I444A":
            return px(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return px(2, 2, 1, 1, !0);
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
            (0, Zx.B)(xx), (0, Zx.F)(!1)
        }
      },
      Lx = (xx, px) => {
        const gx = {
            left: 0,
            top: 0,
            width: xx.codedWidth,
            height: xx.codedHeight
          },
          Zx = px.rect,
          Px = Tx(gx, Zx, xx.codedWidth, xx.codedHeight, xx.format),
          Ux = px.layout;
        let bx;
        if (px.format && px.format !== xx.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(px.format)) throw new Error("NotSupportedError: Invalid destination format.");
          bx = px.format
        } else bx = xx.format;
        return Hx(Px, bx, Ux)
      },
      Tx = (xx, px, gx, Zx, Px) => {
        const Ux = {
          ...xx
        };
        if (void 0 !== px) {
          if (0 === px.width || 0 === px.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((px.x || 0) + (px.width || 0) > gx) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((px.y || 0) + (px.height || 0) > Zx) throw new TypeError("visibleRect exceeds codedHeight.");
          Ux.x = px.x || 0, Ux.y = px.y || 0, Ux.width = px.width || 0, Ux.height = px.height || 0
        }
        if (!Cx(Px, Ux)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Ux
      },
      Cx = (xx, px) => {
        if (null === xx) return !0;
        const gx = ox(xx);
        for (let Zx = 0; Zx < gx.length; Zx++) {
          const xx = gx[Zx],
            Px = xx.widthDivisor,
            Ux = xx.heightDivisor;
          if ((px.x || 0) % Px !== 0) return !1;
          if ((px.y || 0) % Ux !== 0) return !1
        }
        return !0
      },
      Hx = (xx, px, gx) => {
        const Zx = ox(px),
          Px = Zx.length;
        if (void 0 !== gx && gx.length !== Px) throw new TypeError(`Layout must have ${Px} planes.`);
        let Ux = 0;
        const bx = [],
          Fx = [];
        for (let fx = 0; fx < Px; fx++) {
          const px = Zx[fx],
            Px = px.sampleBytes,
            zx = px.widthDivisor,
            kx = px.heightDivisor,
            sx = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (sx.sourceTop = Math.ceil(Math.trunc(xx.y || 0) / kx), sx.sourceHeight = Math.ceil(Math.trunc(xx.height || 0) / kx), sx.sourceLeftBytes = Math.floor(Math.trunc(xx.x || 0) / zx) * Px, sx.sourceWidthBytes = Math.floor(Math.trunc(xx.width || 0) / zx) * Px, void 0 !== gx) {
            const xx = gx[fx];
            if (xx.stride < sx.sourceWidthBytes) throw new TypeError(`Stride for plane ${fx} is too small.`);
            sx.destinationOffset = xx.offset, sx.destinationStride = xx.stride
          } else sx.destinationOffset = Ux, sx.destinationStride = sx.sourceWidthBytes;
          const ax = sx.destinationStride * sx.sourceHeight + sx.destinationOffset;
          if (ax > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Fx.push(ax), Ux = Math.max(Ux, ax);
          for (let xx = 0; xx < fx; xx++) {
            const px = bx[xx];
            if (!(Fx[fx] <= px.destinationOffset || Fx[xx] <= sx.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          bx.push(sx)
        }
        return {
          allocationSize: Ux,
          computedLayouts: bx
        }
      },
      Bx = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class ex {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Xx {
      get microsecondTimestamp() {
        return Math.trunc(Zx.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Zx.p * this.duration)
      }
      constructor(xx) {
        if (this._closed = !1, Kx(xx)) {
          if (null === xx.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = xx, this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = xx.numberOfFrames, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp / 1e6, this.duration = xx.numberOfFrames / xx.sampleRate
        } else if (xx instanceof ex) {
          if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), !Bx.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = xx.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = xx.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = xx.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = xx.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!xx || "object" !== typeof xx) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Bx.has(xx.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(xx.sampleRate) || xx.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(xx.numberOfChannels) || 0 === xx.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(xx?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const px = xx.data.byteLength / (yx(xx.format) * xx.numberOfChannels);
          if (!Number.isInteger(px)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let gx;
          if (this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = px, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp, this.duration = px / xx.sampleRate, xx.data instanceof ArrayBuffer) gx = new Uint8Array(xx.data);
          else {
            if (!ArrayBuffer.isView(xx.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            gx = new Uint8Array(xx.data.buffer, xx.data.byteOffset, xx.data.byteLength)
          }
          const Zx = this.numberOfFrames * this.numberOfChannels * yx(this.format);
          if (gx.byteLength < Zx) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = gx
        }
        zx?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(xx) {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (!Number.isInteger(xx.planeIndex) || xx.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== xx.format && !Bx.has(xx.format)) throw new TypeError("Invalid format.");
        if (void 0 !== xx.frameOffset && (!Number.isInteger(xx.frameOffset) || xx.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== xx.frameCount && (!Number.isInteger(xx.frameCount) || xx.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const px = xx.format ?? this.format,
          gx = xx.frameOffset ?? 0;
        if (gx >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Zx = void 0 !== xx.frameCount ? xx.frameCount : this.numberOfFrames - gx;
        if (Zx > this.numberOfFrames - gx) throw new RangeError("frameCount out of range");
        const Px = yx(px),
          Ux = Dx(px);
        if (Ux && xx.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Ux && 0 !== xx.planeIndex) throw new RangeError("planeIndex out of range");
        return (Ux ? Zx : Zx * this.numberOfChannels) * Px
      }
      copyTo(xx, px) {
        if (!(0, Zx.yb)(xx)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!px || "object" !== typeof px) throw new TypeError("options must be an object.");
        if (!Number.isInteger(px.planeIndex) || px.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== px.format && !Bx.has(px.format)) throw new TypeError("Invalid format.");
        if (void 0 !== px.frameOffset && (!Number.isInteger(px.frameOffset) || px.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== px.frameCount && (!Number.isInteger(px.frameCount) || px.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: gx,
          frameCount: Px,
          frameOffset: Ux
        } = px;
        let {
          planeIndex: bx
        } = px, Fx = this.format;
        const fx = gx ?? this.format;
        if (!fx) throw new Error("Destination format not determined");
        const zx = this.numberOfFrames,
          kx = this.numberOfChannels,
          sx = Ux ?? 0;
        if (sx >= zx) throw new RangeError("frameOffset out of range");
        const ax = void 0 !== Px ? Px : zx - sx;
        if (ax > zx - sx) throw new RangeError("frameCount out of range");
        const wx = yx(fx),
          Nx = Dx(fx);
        if (Nx && bx >= kx) throw new RangeError("planeIndex out of range");
        if (!Nx && 0 !== bx) throw new RangeError("planeIndex out of range");
        const lx = (Nx ? ax : ax * kx) * wx;
        if (xx.byteLength < lx) throw new RangeError("Destination buffer is too small");
        const Ix = (0, Zx.sd)(xx),
          cx = Qx(fx);
        if (Kx(this._data)) {
          if ((0, Zx.hc)() && kx > 2 && fx !== Fx) return void tx(this._data, Ix, Fx, fx, kx, bx, sx, ax);
          try {
            return void this._data.copyTo(xx, {
              planeIndex: bx,
              frameOffset: sx,
              frameCount: ax,
              format: fx
            })
          } catch (nx) {
            if ("f32-planar" === fx) throw nx;
            Fx = "f32-planar"
          }
        }
        const vx = Jx(Fx),
          dx = yx(Fx),
          Yx = Dx(Fx);
        let qx;
        if (this._data instanceof ex) {
          const xx = xx => {
            const px = this._data.getDataPlane(xx);
            if (!(px instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const gx = zx * dx * (Yx ? 1 : kx);
            if (px.byteLength !== gx) throw new TypeError(`Data plane ${xx} has invalid size. Expected exactly ${gx} bytes, got ${px.byteLength} bytes.`);
            return px
          };
          if (Yx)
            if (Nx) qx = xx(bx), bx = 0;
            else {
              qx = new Uint8Array(zx * dx * kx);
              for (let px = 0; px < kx; px++) {
                const gx = xx(px);
                qx.set(gx, px * zx * dx)
              }
            }
          else qx = xx(0)
        } else if (this._data instanceof Uint8Array) qx = this._data;
        else if ((0, Zx.F)("f32-planar" === Fx), Nx) qx = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: bx
        })), this._data.copyTo(qx, {
          format: "f32-planar",
          planeIndex: bx
        }), bx = 0;
        else {
          qx = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * kx);
          for (let xx = 0; xx < kx; xx++) this._data.copyTo(qx.subarray(xx * zx * dx, (xx + 1) * zx * dx), {
            format: "f32-planar",
            planeIndex: xx
          })
        }
        const hx = (0, Zx.sd)(qx);
        for (let Zx = 0; Zx < ax; Zx++)
          if (Nx) {
            let xx;
            xx = Yx ? (bx * zx + (Zx + sx)) * dx : ((Zx + sx) * kx + bx) * dx;
            cx(Ix, Zx * wx, vx(hx, xx))
          } else
            for (let xx = 0; xx < kx; xx++) {
              let px;
              px = Yx ? (xx * zx + (Zx + sx)) * dx : ((Zx + sx) * kx + xx) * dx;
              cx(Ix, (Zx * kx + xx) * wx, vx(hx, px))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof ex) {
          const xx = new Xx(this._data);
          return xx.setTimestamp(this.timestamp), xx
        }
        if (Kx(this._data)) {
          const xx = new Xx(this._data.clone());
          return xx.setTimestamp(this.timestamp), xx
        }
        return new Xx({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(xx) || xx < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(px) || px < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (xx > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (px > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (px < xx) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const gx = px - xx,
          Zx = yx(this.format);
        let Px;
        if (Dx(this.format)) {
          const px = gx * Zx;
          if (Px = new Uint8Array(px * this.numberOfChannels), gx > 0)
            for (let Zx = 0; Zx < this.numberOfChannels; Zx++) this.copyTo(Px.subarray(Zx * px, (Zx + 1) * px), {
              planeIndex: Zx,
              format: this.format,
              frameOffset: xx,
              frameCount: gx
            })
        } else Px = new Uint8Array(gx * this.numberOfChannels * Zx), gx > 0 && this.copyTo(Px, {
          planeIndex: 0,
          format: this.format,
          frameOffset: xx,
          frameCount: gx
        });
        return new Xx({
          data: Px,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + xx / this.sampleRate
        })
      }
      close() {
        this._closed || (zx?.unregister(this), this._data instanceof ex ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Kx(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof ex ? this._createAudioDataFromData() : Kx(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Dx(this.format)) {
          const xx = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            px = new ArrayBuffer(xx * this.numberOfChannels);
          for (let gx = 0; gx < this.numberOfChannels; gx++) this.copyTo(new Uint8Array(px, gx * xx, xx), {
            planeIndex: gx,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: px
          })
        } {
          const xx = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(xx, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: xx
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const xx = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          px = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let gx = 0; gx < this.numberOfChannels; gx++) this.copyTo(px, {
          planeIndex: gx,
          format: "f32-planar"
        }), xx.copyToChannel(px, gx);
        return xx
      }
      setTimestamp(xx) {
        if (!Number.isFinite(xx)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = xx
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(xx, px) {
        if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const gx = xx.numberOfChannels,
          Zx = xx.sampleRate,
          Px = xx.length,
          Ux = Math.floor(24e4 / gx);
        let bx = 0,
          Fx = Px;
        for (; Fx > 0;) {
          const Px = Math.min(Ux, Fx),
            fx = new Float32Array(gx * Px);
          for (let px = 0; px < gx; px++) xx.copyFromChannel(fx.subarray(px * Px, (px + 1) * Px), px, bx);
          yield new Xx({
            format: "f32-planar",
            sampleRate: Zx,
            numberOfFrames: Px,
            numberOfChannels: gx,
            timestamp: px + bx / Zx,
            data: fx
          }), bx += Px, Fx -= Px
        }
      }
      static fromAudioBuffer(xx, px) {
        if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const gx = xx.numberOfChannels,
          Zx = xx.sampleRate,
          Px = xx.length,
          Ux = Math.floor(24e4 / gx);
        let bx = 0,
          Fx = Px;
        const fx = [];
        for (; Fx > 0;) {
          const Px = Math.min(Ux, Fx),
            zx = new Float32Array(gx * Px);
          for (let px = 0; px < gx; px++) xx.copyFromChannel(zx.subarray(px * Px, (px + 1) * Px), px, bx);
          const kx = new Xx({
            format: "f32-planar",
            sampleRate: Zx,
            numberOfFrames: Px,
            numberOfChannels: gx,
            timestamp: px + bx / Zx,
            data: zx
          });
          fx.push(kx), bx += Px, Fx -= Px
        }
        return fx
      }
    }
    const yx = xx => {
        switch (xx) {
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
      Dx = xx => {
        switch (xx) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Jx = xx => {
        switch (xx) {
          case "u8":
          case "u8-planar":
            return (xx, px) => (xx.getUint8(px) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (xx, px) => xx.getInt16(px, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (xx, px) => xx.getInt32(px, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (xx, px) => xx.getFloat32(px, !0)
        }
      },
      Qx = xx => {
        switch (xx) {
          case "u8":
          case "u8-planar":
            return (xx, px, gx) => xx.setUint8(px, (0, Zx.W)(Math.round(128 * gx) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (xx, px, gx) => xx.setInt16(px, (0, Zx.W)(Math.round(32768 * gx), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (xx, px, gx) => xx.setInt32(px, (0, Zx.W)(Math.round(2147483648 * gx), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (xx, px, gx) => xx.setFloat32(px, gx, !0)
        }
      },
      Kx = xx => "undefined" !== typeof AudioData && xx instanceof AudioData,
      Wx = xx => {
        switch (xx) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return xx
        }
      },
      tx = (xx, px, gx, Px, Ux, bx, Fx, fx) => {
        const zx = Jx(gx),
          kx = Qx(Px),
          sx = yx(gx),
          ax = yx(Px),
          wx = Dx(gx);
        if (Dx(Px))
          if (wx) {
            const Px = new ArrayBuffer(fx * sx),
              Ux = (0, Zx.sd)(Px);
            xx.copyTo(Px, {
              planeIndex: bx,
              frameOffset: Fx,
              frameCount: fx,
              format: gx
            });
            for (let xx = 0; xx < fx; xx++) {
              kx(px, xx * ax, zx(Ux, xx * sx))
            }
          } else {
            const Px = new ArrayBuffer(fx * Ux * sx),
              wx = (0, Zx.sd)(Px);
            xx.copyTo(Px, {
              planeIndex: 0,
              frameOffset: Fx,
              frameCount: fx,
              format: gx
            });
            for (let xx = 0; xx < fx; xx++) {
              kx(px, xx * ax, zx(wx, (xx * Ux + bx) * sx))
            }
          }
        else if (wx) {
          const Px = new ArrayBuffer(fx * sx),
            bx = (0, Zx.sd)(Px);
          for (let Zx = 0; Zx < Ux; Zx++) {
            xx.copyTo(Px, {
              planeIndex: Zx,
              frameOffset: Fx,
              frameCount: fx,
              format: gx
            });
            for (let xx = 0; xx < fx; xx++) {
              kx(px, (xx * Ux + Zx) * ax, zx(bx, xx * sx))
            }
          }
        } else {
          const Px = new ArrayBuffer(fx * Ux * sx),
            bx = (0, Zx.sd)(Px);
          xx.copyTo(Px, {
            planeIndex: 0,
            frameOffset: Fx,
            frameCount: fx,
            format: gx
          });
          for (let xx = 0; xx < fx; xx++)
            for (let gx = 0; gx < Ux; gx++) {
              const Zx = xx * Ux + gx;
              kx(px, Zx * ax, zx(bx, Zx * sx))
            }
        }
      },
      Ox = (xx, px) => {
        const gx = xx.allocationSize({
            format: px,
            planeIndex: 0
          }),
          Zx = new ArrayBuffer(gx);
        return xx.copyTo(Zx, {
          format: px,
          planeIndex: 0
        }), new Xx({
          data: Zx,
          format: px,
          numberOfChannels: xx.numberOfChannels,
          sampleRate: xx.sampleRate,
          timestamp: xx.timestamp,
          duration: xx.duration
        })
      }
  },
  43752: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => zx,
      i: () => Ux,
      m: () => fx
    });
    const Zx = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Px = /^WEBVTT(.|\n)*?\n{2}/,
      Ux = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class bx {
      constructor(xx) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = xx
      }
      parse(xx) {
        let px;
        if (xx = xx.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Zx.lastIndex = 0, !this.preambleText) {
          if (!Px.test(xx)) throw new Error("WebVTT preamble incorrect.");
          px = Zx.exec(xx);
          const gx = xx.slice(0, px?.index ?? xx.length).trimEnd();
          if (!gx) throw new Error("No WebVTT preamble provided.");
          this.preambleText = gx, px && (xx = xx.slice(px.index), Zx.lastIndex = 0)
        }
        for (; px = Zx.exec(xx);) {
          const gx = xx.slice(0, px.index),
            Px = px[1],
            Ux = px.index + px[0].length,
            bx = xx.indexOf("\n", Ux) + 1,
            Fx = xx.slice(Ux, bx).trim();
          let zx = xx.indexOf("\n\n", Ux); - 1 === zx && (zx = xx.length);
          const kx = fx(px[2]),
            sx = fx(px[3]) - kx,
            ax = xx.slice(bx, zx).trim();
          xx = xx.slice(zx).trimStart(), Zx.lastIndex = 0;
          const wx = {
              timestamp: kx / 1e3,
              duration: sx / 1e3,
              text: ax,
              identifier: Px,
              settings: Fx,
              notes: gx
            },
            Nx = {};
          this.preambleEmitted || (Nx.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(wx, Nx)
        }
      }
    }
    const Fx = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      fx = xx => {
        const px = Fx.exec(xx);
        if (!px) throw new Error("Expected match.");
        return 36e5 * Number(px[1] || "0") + 6e4 * Number(px[2]) + 1e3 * Number(px[3]) + Number(px[4])
      },
      zx = xx => {
        const px = Math.floor(xx / 36e5),
          gx = Math.floor(xx % 36e5 / 6e4),
          Zx = Math.floor(xx % 6e4 / 1e3),
          Px = xx % 1e3;
        return px.toString().padStart(2, "0") + ":" + gx.toString().padStart(2, "0") + ":" + Zx.toString().padStart(2, "0") + "." + Px.toString().padStart(3, "0")
      }
  },
  43762: (xx, px, gx) => {
    var Zx;
    gx.d(px, {
      b: () => zx,
      d: () => kx,
      g: () => ax,
      j: () => bx
    });
    var Px = gx(43770),
      Ux = gx(43713);
    "undefined" !== typeof(Zx || (Zx = gx.t(Px, 2))) && (Zx || (Zx = gx.t(Px, 2)));
    class bx extends Ux.f {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(xx) {
        !1 !== this._monotonicity && (this._monotonicity = xx)
      }
      _dispatchWrite(xx, px) {
        this.onwrite?.(xx, px), this._emit("write", {
          start: xx,
          end: px
        })
      }
      slice(xx) {
        if (!Number.isInteger(xx) || xx < 0) throw new TypeError("offset must be a non-negative integer.");
        return new sx(this, xx)
      }
    }
    const Fx = 65536,
      fx = 2 ** 32;
    class zx extends bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !xx || "object" !== typeof xx) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = xx, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Fx, {
            maxByteLength: fx
          })
        } catch {
          this._buffer = new ArrayBuffer(Fx), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Fx);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(xx) {
        let px = this._buffer.byteLength;
        for (; px < xx;) px *= 2;
        if (px !== this._buffer.byteLength) {
          if (px > fx) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(px);
          else {
            const xx = new ArrayBuffer(px),
              gx = new Uint8Array(xx);
            gx.set(this._bytes, 0), this._buffer = xx, this._bytes = gx
          }
        }
      }
      _start() {}
      _write(xx, px) {
        this._ensureSize(px + xx.byteLength), this._bytes.set(xx, px), this._maxPos = Math.max(this._maxPos, px + xx.byteLength), this._dispatchWrite(px, px + xx.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(xx, px) {
        return this._bytes.slice(xx, px)
      }
    }
    class kx extends bx {
      _start() {}
      _write(xx, px) {
        this._dispatchWrite(px, px + xx.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class sx extends bx {
      constructor(xx, px) {
        super(), this._baseTarget = xx, this._offset = px
      }
      _start() {}
      _write(xx, px) {
        this._baseTarget._write(xx, this._offset + px), this._dispatchWrite(px, px + xx.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(xx) {
        super._setMonotonicity(xx), this._baseTarget._setMonotonicity(xx)
      }
    }
    class ax {
      constructor(xx, px) {
        if (this.rootPath = xx, this.getTarget = px, "string" !== typeof xx) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof px) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43750: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    const Zx = "Mediabunny v1.61.3"
  },
  43760: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(43713);
    class Px {
      constructor(xx, px) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, xx._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = xx, xx._setMonotonicity(px), xx._writerAcquired = !0
      }
      start() {
        (0, Zx.F)(!this.started), this.target._start(), this.started = !0
      }
      write(xx) {
        (0, Zx.F)(this.started && !this.finalized), this.maybeTrackWrites(xx), this.target._write(xx, this.pos), this.pos += xx.byteLength
      }
      seek(xx) {
        this.pos = xx
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Zx.F)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Zx.F)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(xx) {
        if (!this.trackedWrites) return;
        let px = this.getPos();
        if (px < this.trackedStart) {
          if (px + xx.byteLength <= this.trackedStart) return;
          xx = xx.subarray(this.trackedStart - px), px = 0
        }
        const gx = px + xx.byteLength - this.trackedStart;
        let Zx = this.trackedWrites.byteLength;
        for (; Zx < gx;) Zx *= 2;
        if (Zx !== this.trackedWrites.byteLength) {
          const xx = new Uint8Array(Zx);
          xx.set(this.trackedWrites, 0), this.trackedWrites = xx
        }
        this.trackedWrites.set(xx, px - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, px + xx.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const xx = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, xx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);