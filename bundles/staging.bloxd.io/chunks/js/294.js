/*! For license information please see 0b7cto.294.e8d2a7db.chunk.js.LICENSE.txt */
export const id = 294;
export const ids = [294, 301];
export const modules = {
  41925: xx => {
    xx.exports = function(xx) {
      return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
    }
  },
  41913: (xx, px, gx) => {
    var Zx = gx(41921),
      Px = gx(41923),
      Ux = gx(41925);
    gx.g.__TYPEDARRAY_POOL || (gx.g.__TYPEDARRAY_POOL = {
      UINT8: Px([32, 0]),
      UINT16: Px([32, 0]),
      UINT32: Px([32, 0]),
      INT8: Px([32, 0]),
      INT16: Px([32, 0]),
      INT32: Px([32, 0]),
      FLOAT: Px([32, 0]),
      DOUBLE: Px([32, 0]),
      DATA: Px([32, 0]),
      UINT8C: Px([32, 0]),
      BUFFER: Px([32, 0])
    });
    var bx = "undefined" !== typeof Uint8ClampedArray,
      Fx = gx.g.__TYPEDARRAY_POOL;
    Fx.UINT8C || (Fx.UINT8C = Px([32, 0])), Fx.BUFFER || (Fx.BUFFER = Px([32, 0]));
    var fx = Fx.DATA,
      zx = Fx.BUFFER;

    function kx(xx) {
      if (xx) {
        var px = xx.length || xx.byteLength,
          gx = Zx.log2(px);
        fx[gx].push(xx)
      }
    }

    function sx(xx) {
      xx = Zx.nextPow2(xx);
      var px = Zx.log2(xx),
        gx = fx[px];
      return gx.length > 0 ? gx.pop() : new ArrayBuffer(xx)
    }

    function ax(xx) {
      return new Uint8Array(sx(xx), 0, xx)
    }

    function wx(xx) {
      return new Uint16Array(sx(2 * xx), 0, xx)
    }

    function Nx(xx) {
      return new Uint32Array(sx(4 * xx), 0, xx)
    }

    function lx(xx) {
      return new Int8Array(sx(xx), 0, xx)
    }

    function Ix(xx) {
      return new Int16Array(sx(2 * xx), 0, xx)
    }

    function cx(xx) {
      return new Int32Array(sx(4 * xx), 0, xx)
    }

    function vx(xx) {
      return new Float32Array(sx(4 * xx), 0, xx)
    }

    function dx(xx) {
      return new Float64Array(sx(8 * xx), 0, xx)
    }

    function Yx(xx) {
      return bx ? new Uint8ClampedArray(sx(xx), 0, xx) : ax(xx)
    }

    function qx(xx) {
      return new DataView(sx(xx), 0, xx)
    }
    px.free = function(xx) {
      if (Ux(xx)) zx[Zx.log2(xx.length)].push(xx);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(xx) && (xx = xx.buffer), !xx) return;
        var px = xx.length || xx.byteLength,
          gx = 0 | Zx.log2(px);
        fx[gx].push(xx)
      }
    }, px.freeUint8 = px.freeUint16 = px.freeUint32 = px.freeInt8 = px.freeInt16 = px.freeInt32 = px.freeFloat32 = px.freeFloat = px.freeFloat64 = px.freeDouble = px.freeUint8Clamped = px.freeDataView = function(xx) {
      kx(xx.buffer)
    }, px.freeArrayBuffer = kx, px.freeBuffer = function(xx) {
      zx[Zx.log2(xx.length)].push(xx)
    }, px.malloc = function(xx, px) {
      if (void 0 === px || "arraybuffer" === px) return sx(xx);
      switch (px) {
        case "uint8":
          return ax(xx);
        case "uint16":
          return wx(xx);
        case "uint32":
          return Nx(xx);
        case "int8":
          return lx(xx);
        case "int16":
          return Ix(xx);
        case "int32":
          return cx(xx);
        case "float":
        case "float32":
          return vx(xx);
        case "double":
        case "float64":
          return dx(xx);
        case "uint8_clamped":
          return Yx(xx);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return qx(xx);
        default:
          return null
      }
      return null
    }, px.mallocArrayBuffer = sx, px.mallocUint8 = ax, px.mallocUint16 = wx, px.mallocUint32 = Nx, px.mallocInt8 = lx, px.mallocInt16 = Ix, px.mallocInt32 = cx, px.mallocFloat32 = px.mallocFloat = vx, px.mallocFloat64 = px.mallocDouble = dx, px.mallocUint8Clamped = Yx, px.mallocDataView = qx, px.clearCache = function() {
      for (var xx = 0; xx < 32; ++xx) Fx.UINT8[xx].length = 0, Fx.UINT16[xx].length = 0, Fx.UINT32[xx].length = 0, Fx.INT8[xx].length = 0, Fx.INT16[xx].length = 0, Fx.INT32[xx].length = 0, Fx.FLOAT[xx].length = 0, Fx.DOUBLE[xx].length = 0, Fx.UINT8C[xx].length = 0, fx[xx].length = 0, zx[xx].length = 0
    }
  },
  41921: (xx, px) => {
    function gx(xx) {
      var px = 32;
      return (xx &= -xx) && px--, 65535 & xx && (px -= 16), 16711935 & xx && (px -= 8), 252645135 & xx && (px -= 4), 858993459 & xx && (px -= 2), 1431655765 & xx && (px -= 1), px
    }
    px.INT_BITS = 32, px.INT_MAX = 2147483647, px.INT_MIN = -1 << 31, px.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, px.abs = function(xx) {
      var px = xx >> 31;
      return (xx ^ px) - px
    }, px.min = function(xx, px) {
      return px ^ (xx ^ px) & -(xx < px)
    }, px.max = function(xx, px) {
      return xx ^ (xx ^ px) & -(xx < px)
    }, px.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, px.log2 = function(xx) {
      var px, gx;
      return px = (xx > 65535) << 4, px |= gx = ((xx >>>= px) > 255) << 3, px |= gx = ((xx >>>= gx) > 15) << 2, (px |= gx = ((xx >>>= gx) > 3) << 1) | (xx >>>= gx) >> 1
    }, px.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, px.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, px.countTrailingZeros = gx, px.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, px.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, px.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var Zx = new Array(256);
    ! function(xx) {
      for (var px = 0; px < 256; ++px) {
        var gx = px,
          Zx = px,
          Px = 7;
        for (gx >>>= 1; gx; gx >>>= 1) Zx <<= 1, Zx |= 1 & gx, --Px;
        xx[px] = Zx << Px & 255
      }
    }(Zx), px.reverse = function(xx) {
      return Zx[255 & xx] << 24 | Zx[xx >>> 8 & 255] << 16 | Zx[xx >>> 16 & 255] << 8 | Zx[xx >>> 24 & 255]
    }, px.interleave2 = function(xx, px) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (px = 1431655765 & ((px = 858993459 & ((px = 252645135 & ((px = 16711935 & ((px &= 65535) | px << 8)) | px << 4)) | px << 2)) | px << 1)) << 1
    }, px.deinterleave2 = function(xx, px) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> px & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, px.interleave3 = function(xx, px, gx) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (px = 1227133513 & ((px = 3272356035 & ((px = 251719695 & ((px = 4278190335 & ((px &= 1023) | px << 16)) | px << 8)) | px << 4)) | px << 2)) << 1) | (gx = 1227133513 & ((gx = 3272356035 & ((gx = 251719695 & ((gx = 4278190335 & ((gx &= 1023) | gx << 16)) | gx << 8)) | gx << 4)) | gx << 2)) << 2
    }, px.deinterleave3 = function(xx, px) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> px & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, px.nextCombination = function(xx) {
      var px = xx | xx - 1;
      return px + 1 | (~px & -~px) - 1 >>> gx(xx) + 1
    }
  },
  41908: (xx, px, gx) => {
    xx.exports = function(xx, px, gx) {
      switch (arguments.length) {
        case 1:
          return Zx = [], zx(Px = xx, Px, kx, !0), Zx;
        case 2:
          return "function" === typeof px ? zx(xx, xx, px, !0) : function(xx, px) {
            return Zx = [], zx(xx, px, kx, !1), Zx
          }(xx, px);
        case 3:
          return zx(xx, px, gx, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Px
    };
    var Zx, Px = gx(41913),
      Ux = gx(41929),
      bx = gx(41936);

    function Fx(xx, px) {
      for (var gx = 0; gx < xx; ++gx)
        if (!(px[gx] <= px[gx + xx])) return !0;
      return !1
    }

    function fx(xx, px, gx, Zx) {
      for (var Px = 0, Ux = 0, bx = 0, fx = xx.length; bx < fx; ++bx) {
        var zx = xx[bx];
        if (!Fx(px, zx)) {
          for (var kx = 0; kx < 2 * px; ++kx) gx[Px++] = zx[kx];
          Zx[Ux++] = bx
        }
      }
      return Ux
    }

    function zx(xx, px, gx, Zx) {
      var Fx = xx.length,
        zx = px.length;
      if (!(Fx <= 0 || zx <= 0)) {
        var kx = xx[0].length >>> 1;
        if (!(kx <= 0)) {
          var sx, ax = Px.mallocDouble(2 * kx * Fx),
            wx = Px.mallocInt32(Fx);
          if ((Fx = fx(xx, kx, ax, wx)) > 0) {
            if (1 === kx && Zx) Ux.init(Fx), sx = Ux.sweepComplete(kx, gx, 0, Fx, ax, wx, 0, Fx, ax, wx);
            else {
              var Nx = Px.mallocDouble(2 * kx * zx),
                lx = Px.mallocInt32(zx);
              (zx = fx(px, kx, Nx, lx)) > 0 && (Ux.init(Fx + zx), sx = 1 === kx ? Ux.sweepBipartite(kx, gx, 0, Fx, ax, wx, 0, zx, Nx, lx) : bx(kx, gx, Zx, Fx, ax, wx, zx, Nx, lx), Px.free(Nx), Px.free(lx))
            }
            Px.free(ax), Px.free(wx)
          }
          return sx
        }
      }
    }

    function kx(xx, px) {
      Zx.push([xx, px])
    }
  },
  41942: (xx, px) => {
    var gx = "d",
      Zx = "ax",
      Px = "fp",
      Ux = "es",
      bx = "rs",
      Fx = "re",
      fx = "rb",
      zx = "bs",
      kx = "be",
      sx = "bb",
      ax = [gx, Zx, "vv", bx, Fx, fx, "ri", zx, kx, sx, "bi"];

    function wx(xx) {
      var px = "bruteForce" + (xx ? "Full" : "Partial"),
        Zx = [],
        bx = ax.slice();
      xx || bx.splice(3, 0, Px);
      var Fx = ["function " + px + "(" + bx.join() + "){"];

      function fx(px, Px) {
        var bx = function(xx, px, Zx) {
          var Px = "bruteForce" + (xx ? "Red" : "Blue") + (px ? "Flip" : "") + (Zx ? "Full" : ""),
            bx = ["function ", Px, "(", ax.join(), "){", "var ", Ux, "=2*", gx, ";"],
            Fx = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            fx = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Zx ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return xx ? bx.push(Fx, "Q", ":", fx) : bx.push(fx, "Q", ":", Fx), Zx ? bx.push("if(y1<x0||x1<y0)continue;") : px ? bx.push("if(y0<=x0||x1<y0)continue;") : bx.push("if(y0<x0||x1<y0)continue;"), bx.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), px ? bx.push("yi,xi") : bx.push("xi,yi"), bx.push(");if(rv!==void 0)return rv;}}}"), {
            name: Px,
            code: bx.join("")
          }
        }(px, Px, xx);
        Zx.push(bx.code), Fx.push("return " + bx.name + "(" + ax.join() + ");")
      }
      Fx.push("if(re-rs>be-bs){"), xx ? (fx(!0, !1), Fx.push("}else{"), fx(!1, !1)) : (Fx.push("if(fp){"), fx(!0, !0), Fx.push("}else{"), fx(!0, !1), Fx.push("}}else{if(fp){"), fx(!1, !0), Fx.push("}else{"), fx(!1, !1), Fx.push("}")), Fx.push("}}return " + px);
      var zx = Zx.join("") + Fx.join("");
      return new Function(zx)()
    }
    px.partial = wx(!1), px.full = wx(!0)
  },
  41936: (xx, px, gx) => {
    xx.exports = function(xx, px, gx, Ux, kx, Cx, Hx, Bx, ex) {
      ! function(xx, px) {
        var gx = 8 * Px.log2(px + 1) * (xx + 1) | 0,
          Ux = Px.nextPow2(Yx * gx);
        hx.length < Ux && (Zx.free(hx), hx = Zx.mallocInt32(Ux));
        var bx = Px.nextPow2(qx * gx);
        nx.length < bx && (Zx.free(nx), nx = Zx.mallocDouble(bx))
      }(xx, Ux + Hx);
      var Xx, yx = 0,
        Dx = 2 * xx;
      ox(yx++, 0, 0, Ux, 0, Hx, gx ? 16 : 0, -1 / 0, 1 / 0), gx || ox(yx++, 0, 0, Hx, 0, Ux, 1, -1 / 0, 1 / 0);
      for (; yx > 0;) {
        var Jx = (yx -= 1) * Yx,
          Qx = hx[Jx],
          Kx = hx[Jx + 1],
          Wx = hx[Jx + 2],
          tx = hx[Jx + 3],
          Ox = hx[Jx + 4],
          Vx = hx[Jx + 5],
          Mx = yx * qx,
          Gx = nx[Mx],
          Sx = nx[Mx + 1],
          ux = 1 & Vx,
          ix = !!(16 & Vx),
          rx = kx,
          mx = Cx,
          Ex = Bx,
          jx = ex;
        if (ux && (rx = Bx, mx = ex, Ex = kx, jx = Cx), !(2 & Vx && Kx >= (Wx = Ix(xx, Qx, Kx, Wx, rx, mx, Sx))) && !(4 & Vx && (Kx = cx(xx, Qx, Kx, Wx, rx, mx, Gx)) >= Wx)) {
          var Rx = Wx - Kx,
            Ax = Ox - tx;
          if (ix) {
            if (xx * Rx * (Rx + Ax) < wx) {
              if (void 0 !== (Xx = fx.scanComplete(xx, Qx, px, Kx, Wx, rx, mx, tx, Ox, Ex, jx))) return Xx;
              continue
            }
          } else {
            if (xx * Math.min(Rx, Ax) < sx) {
              if (void 0 !== (Xx = bx(xx, Qx, px, ux, Kx, Wx, rx, mx, tx, Ox, Ex, jx))) return Xx;
              continue
            }
            if (xx * Rx * Ax < ax) {
              if (void 0 !== (Xx = fx.scanBipartite(xx, Qx, px, ux, Kx, Wx, rx, mx, tx, Ox, Ex, jx))) return Xx;
              continue
            }
          }
          var xp = Nx(xx, Qx, Kx, Wx, rx, mx, Gx, Sx);
          if (Kx < xp)
            if (xx * (xp - Kx) < sx) {
              if (void 0 !== (Xx = Fx(xx, Qx + 1, px, Kx, xp, rx, mx, tx, Ox, Ex, jx))) return Xx
            } else if (Qx === xx - 2) {
            if (void 0 !== (Xx = ux ? fx.sweepBipartite(xx, px, tx, Ox, Ex, jx, Kx, xp, rx, mx) : fx.sweepBipartite(xx, px, Kx, xp, rx, mx, tx, Ox, Ex, jx))) return Xx
          } else ox(yx++, Qx + 1, Kx, xp, tx, Ox, ux, -1 / 0, 1 / 0), ox(yx++, Qx + 1, tx, Ox, Kx, xp, 1 ^ ux, -1 / 0, 1 / 0);
          if (xp < Wx) {
            var pp = zx(xx, Qx, tx, Ox, Ex, jx),
              gp = Ex[Dx * pp + Qx],
              Zp = lx(xx, Qx, pp, Ox, Ex, jx, gp);
            if (Zp < Ox && ox(yx++, Qx, xp, Wx, Zp, Ox, (4 | ux) + (ix ? 16 : 0), gp, Sx), tx < pp && ox(yx++, Qx, xp, Wx, tx, pp, (2 | ux) + (ix ? 16 : 0), Gx, gp), pp + 1 === Zp) {
              if (void 0 !== (Xx = ix ? Tx(xx, Qx, px, xp, Wx, rx, mx, pp, Ex, jx[pp]) : Lx(xx, Qx, px, ux, xp, Wx, rx, mx, pp, Ex, jx[pp]))) return Xx
            } else if (pp < Zp) {
              var Pp;
              if (ix) {
                if (xp < (Pp = vx(xx, Qx, xp, Wx, rx, mx, gp))) {
                  var Up = lx(xx, Qx, xp, Pp, rx, mx, gp);
                  if (Qx === xx - 2) {
                    if (xp < Up && void 0 !== (Xx = fx.sweepComplete(xx, px, xp, Up, rx, mx, pp, Zp, Ex, jx))) return Xx;
                    if (Up < Pp && void 0 !== (Xx = fx.sweepBipartite(xx, px, Up, Pp, rx, mx, pp, Zp, Ex, jx))) return Xx
                  } else xp < Up && ox(yx++, Qx + 1, xp, Up, pp, Zp, 16, -1 / 0, 1 / 0), Up < Pp && (ox(yx++, Qx + 1, Up, Pp, pp, Zp, 0, -1 / 0, 1 / 0), ox(yx++, Qx + 1, pp, Zp, Up, Pp, 1, -1 / 0, 1 / 0))
                }
              } else xp < (Pp = ux ? dx(xx, Qx, xp, Wx, rx, mx, gp) : vx(xx, Qx, xp, Wx, rx, mx, gp)) && (Qx === xx - 2 ? Xx = ux ? fx.sweepBipartite(xx, px, pp, Zp, Ex, jx, xp, Pp, rx, mx) : fx.sweepBipartite(xx, px, xp, Pp, rx, mx, pp, Zp, Ex, jx) : (ox(yx++, Qx + 1, xp, Pp, pp, Zp, ux, -1 / 0, 1 / 0), ox(yx++, Qx + 1, pp, Zp, xp, Pp, 1 ^ ux, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Zx = gx(41913),
      Px = gx(41921),
      Ux = gx(41942),
      bx = Ux.partial,
      Fx = Ux.full,
      fx = gx(41929),
      zx = gx(41947),
      kx = gx(41950),
      sx = 128,
      ax = 1 << 22,
      wx = 1 << 22,
      Nx = kx("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      lx = kx("lo===p0", ["p0"]),
      Ix = kx("lo<p0", ["p0"]),
      cx = kx("hi<=p0", ["p0"]),
      vx = kx("lo<=p0&&p0<=hi", ["p0"]),
      dx = kx("lo<p0&&p0<=hi", ["p0"]),
      Yx = 6,
      qx = 2,
      hx = Zx.mallocInt32(1024),
      nx = Zx.mallocDouble(1024);

    function ox(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
      var zx = Yx * xx;
      hx[zx] = px, hx[zx + 1] = gx, hx[zx + 2] = Zx, hx[zx + 3] = Px, hx[zx + 4] = Ux, hx[zx + 5] = bx;
      var kx = qx * xx;
      nx[kx] = Fx, nx[kx + 1] = fx
    }

    function Lx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
      var sx = 2 * xx,
        ax = fx * sx,
        wx = zx[ax + px];
      xx: for (var Nx = Px, lx = Px * sx; Nx < Ux; ++Nx, lx += sx) {
        var Ix = bx[lx + px],
          cx = bx[lx + px + xx];
        if (!(wx < Ix || cx < wx) && (!Zx || wx !== Ix)) {
          for (var vx, dx = Fx[Nx], Yx = px + 1; Yx < xx; ++Yx) {
            Ix = bx[lx + Yx], cx = bx[lx + Yx + xx];
            var qx = zx[ax + Yx],
              hx = zx[ax + Yx + xx];
            if (cx < qx || hx < Ix) continue xx
          }
          if (void 0 !== (vx = Zx ? gx(kx, dx) : gx(dx, kx))) return vx
        }
      }
    }

    function Tx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
      var kx = 2 * xx,
        sx = Fx * kx,
        ax = fx[sx + px];
      xx: for (var wx = Zx, Nx = Zx * kx; wx < Px; ++wx, Nx += kx) {
        var lx = bx[wx];
        if (lx !== zx) {
          var Ix = Ux[Nx + px],
            cx = Ux[Nx + px + xx];
          if (!(ax < Ix || cx < ax)) {
            for (var vx = px + 1; vx < xx; ++vx) {
              Ix = Ux[Nx + vx], cx = Ux[Nx + vx + xx];
              var dx = fx[sx + vx],
                Yx = fx[sx + vx + xx];
              if (cx < dx || Yx < Ix) continue xx
            }
            var qx = gx(lx, zx);
            if (void 0 !== qx) return qx
          }
        }
      }
    }
  },
  41947: (xx, px, gx) => {
    xx.exports = function(xx, px, gx, bx, Fx, fx) {
      if (bx <= gx + 1) return gx;
      var zx = gx,
        kx = bx,
        sx = bx + gx >>> 1,
        ax = 2 * xx,
        wx = sx,
        Nx = Fx[ax * sx + px];
      for (; zx < kx;) {
        if (kx - zx < Px) {
          Ux(xx, px, zx, kx, Fx, fx), Nx = Fx[ax * sx + px];
          break
        }
        var lx = kx - zx,
          Ix = Math.random() * lx + zx | 0,
          cx = Fx[ax * Ix + px],
          vx = Math.random() * lx + zx | 0,
          dx = Fx[ax * vx + px],
          Yx = Math.random() * lx + zx | 0,
          qx = Fx[ax * Yx + px];
        cx <= dx ? qx >= dx ? (wx = vx, Nx = dx) : cx >= qx ? (wx = Ix, Nx = cx) : (wx = Yx, Nx = qx) : dx >= qx ? (wx = vx, Nx = dx) : qx >= cx ? (wx = Ix, Nx = cx) : (wx = Yx, Nx = qx);
        for (var hx = ax * (kx - 1), nx = ax * wx, ox = 0; ox < ax; ++ox, ++hx, ++nx) {
          var Lx = Fx[hx];
          Fx[hx] = Fx[nx], Fx[nx] = Lx
        }
        var Tx = fx[kx - 1];
        fx[kx - 1] = fx[wx], fx[wx] = Tx;
        for (hx = ax * (kx - 1), nx = ax * (wx = Zx(xx, px, zx, kx - 1, Fx, fx, Nx)), ox = 0; ox < ax; ++ox, ++hx, ++nx) {
          Lx = Fx[hx];
          Fx[hx] = Fx[nx], Fx[nx] = Lx
        }
        Tx = fx[kx - 1];
        if (fx[kx - 1] = fx[wx], fx[wx] = Tx, sx < wx) {
          for (kx = wx - 1; zx < kx && Fx[ax * (kx - 1) + px] === Nx;) kx -= 1;
          kx += 1
        } else {
          if (!(wx < sx)) break;
          for (zx = wx + 1; zx < kx && Fx[ax * zx + px] === Nx;) zx += 1
        }
      }
      return Zx(xx, px, gx, sx, Fx, fx, Fx[ax * sx + px])
    };
    var Zx = gx(41950)("lo<p0", ["p0"]),
      Px = 8;

    function Ux(xx, px, gx, Zx, Px, Ux) {
      for (var bx = 2 * xx, Fx = bx * (gx + 1) + px, fx = gx + 1; fx < Zx; ++fx, Fx += bx)
        for (var zx = Px[Fx], kx = fx, sx = bx * (fx - 1); kx > gx && Px[sx + px] > zx; --kx, sx -= bx) {
          for (var ax = sx, wx = sx + bx, Nx = 0; Nx < bx; ++Nx, ++ax, ++wx) {
            var lx = Px[ax];
            Px[ax] = Px[wx], Px[wx] = lx
          }
          var Ix = Ux[kx];
          Ux[kx] = Ux[kx - 1], Ux[kx - 1] = Ix
        }
    }
  },
  41950: xx => {
    xx.exports = function(xx, gx) {
      var Zx = "abcdef".split("").concat(gx),
        Px = [];
      xx.indexOf("lo") >= 0 && Px.push("lo=e[k+n]");
      xx.indexOf("hi") >= 0 && Px.push("hi=e[k+o]");
      return Zx.push(px.replace("_", Px.join()).replace("$", xx)), Function.apply(void 0, Zx)
    };
    var px = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41934: xx => {
    xx.exports = function(xx, Zx) {
      Zx <= 4 * px ? gx(0, Zx - 1, xx) : zx(0, Zx - 1, xx)
    };
    var px = 32;

    function gx(xx, px, gx) {
      for (var Zx = 2 * (xx + 1), Px = xx + 1; Px <= px; ++Px) {
        for (var Ux = gx[Zx++], bx = gx[Zx++], Fx = Px, fx = Zx - 2; Fx-- > xx;) {
          var zx = gx[fx - 2],
            kx = gx[fx - 1];
          if (zx < Ux) break;
          if (zx === Ux && kx < bx) break;
          gx[fx] = zx, gx[fx + 1] = kx, fx -= 2
        }
        gx[fx] = Ux, gx[fx + 1] = bx
      }
    }

    function Zx(xx, px, gx) {
      px *= 2;
      var Zx = gx[xx *= 2],
        Px = gx[xx + 1];
      gx[xx] = gx[px], gx[xx + 1] = gx[px + 1], gx[px] = Zx, gx[px + 1] = Px
    }

    function Px(xx, px, gx) {
      px *= 2, gx[xx *= 2] = gx[px], gx[xx + 1] = gx[px + 1]
    }

    function Ux(xx, px, gx, Zx) {
      px *= 2, gx *= 2;
      var Px = Zx[xx *= 2],
        Ux = Zx[xx + 1];
      Zx[xx] = Zx[px], Zx[xx + 1] = Zx[px + 1], Zx[px] = Zx[gx], Zx[px + 1] = Zx[gx + 1], Zx[gx] = Px, Zx[gx + 1] = Ux
    }

    function bx(xx, px, gx, Zx, Px) {
      px *= 2, Px[xx *= 2] = Px[px], Px[px] = gx, Px[xx + 1] = Px[px + 1], Px[px + 1] = Zx
    }

    function Fx(xx, px, gx) {
      px *= 2;
      var Zx = gx[xx *= 2],
        Px = gx[px];
      return !(Zx < Px) && (Zx !== Px || gx[xx + 1] > gx[px + 1])
    }

    function fx(xx, px, gx, Zx) {
      var Px = Zx[xx *= 2];
      return Px < px || Px === px && Zx[xx + 1] < gx
    }

    function zx(xx, kx, sx) {
      var ax = (kx - xx + 1) / 6 | 0,
        wx = xx + ax,
        Nx = kx - ax,
        lx = xx + kx >> 1,
        Ix = lx - ax,
        cx = lx + ax,
        vx = wx,
        dx = Ix,
        Yx = lx,
        qx = cx,
        hx = Nx,
        nx = xx + 1,
        ox = kx - 1,
        Lx = 0;
      Fx(vx, dx, sx) && (Lx = vx, vx = dx, dx = Lx), Fx(qx, hx, sx) && (Lx = qx, qx = hx, hx = Lx), Fx(vx, Yx, sx) && (Lx = vx, vx = Yx, Yx = Lx), Fx(dx, Yx, sx) && (Lx = dx, dx = Yx, Yx = Lx), Fx(vx, qx, sx) && (Lx = vx, vx = qx, qx = Lx), Fx(Yx, qx, sx) && (Lx = Yx, Yx = qx, qx = Lx), Fx(dx, hx, sx) && (Lx = dx, dx = hx, hx = Lx), Fx(dx, Yx, sx) && (Lx = dx, dx = Yx, Yx = Lx), Fx(qx, hx, sx) && (Lx = qx, qx = hx, hx = Lx);
      for (var Tx = sx[2 * dx], Cx = sx[2 * dx + 1], Hx = sx[2 * qx], Bx = sx[2 * qx + 1], ex = 2 * vx, Xx = 2 * Yx, yx = 2 * hx, Dx = 2 * wx, Jx = 2 * lx, Qx = 2 * Nx, Kx = 0; Kx < 2; ++Kx) {
        var Wx = sx[ex + Kx],
          tx = sx[Xx + Kx],
          Ox = sx[yx + Kx];
        sx[Dx + Kx] = Wx, sx[Jx + Kx] = tx, sx[Qx + Kx] = Ox
      }
      Px(Ix, xx, sx), Px(cx, kx, sx);
      for (var Vx = nx; Vx <= ox; ++Vx)
        if (fx(Vx, Tx, Cx, sx)) Vx !== nx && Zx(Vx, nx, sx), ++nx;
        else if (!fx(Vx, Hx, Bx, sx))
        for (;;) {
          if (fx(ox, Hx, Bx, sx)) {
            fx(ox, Tx, Cx, sx) ? (Ux(Vx, nx, ox, sx), ++nx, --ox) : (Zx(Vx, ox, sx), --ox);
            break
          }
          if (--ox < Vx) break
        }
      bx(xx, nx - 1, Tx, Cx, sx), bx(kx, ox + 1, Hx, Bx, sx), nx - 2 - xx <= px ? gx(xx, nx - 2, sx) : zx(xx, nx - 2, sx), kx - (ox + 2) <= px ? gx(ox + 2, kx, sx) : zx(ox + 2, kx, sx), ox - nx <= px ? gx(nx, ox, sx) : zx(nx, ox, sx)
    }
  },
  41929: (xx, px, gx) => {
    xx.exports = {
      init: function(xx) {
        var px = Px.nextPow2(xx);
        fx.length < px && (Zx.free(fx), fx = Zx.mallocInt32(px));
        zx.length < px && (Zx.free(zx), zx = Zx.mallocInt32(px));
        kx.length < px && (Zx.free(kx), kx = Zx.mallocInt32(px));
        sx.length < px && (Zx.free(sx), sx = Zx.mallocInt32(px));
        ax.length < px && (Zx.free(ax), ax = Zx.mallocInt32(px));
        wx.length < px && (Zx.free(wx), wx = Zx.mallocInt32(px));
        var gx = 8 * px;
        Nx.length < gx && (Zx.free(Nx), Nx = Zx.mallocDouble(gx))
      },
      sweepBipartite: function(xx, px, gx, Zx, Px, Fx, ax, wx, cx, vx) {
        for (var dx = 0, Yx = 2 * xx, qx = xx - 1, hx = Yx - 1, nx = gx; nx < Zx; ++nx) {
          var ox = Fx[nx],
            Lx = Yx * nx;
          Nx[dx++] = Px[Lx + qx], Nx[dx++] = -(ox + 1), Nx[dx++] = Px[Lx + hx], Nx[dx++] = ox
        }
        for (nx = ax; nx < wx; ++nx) {
          ox = vx[nx] + bx;
          var Tx = Yx * nx;
          Nx[dx++] = cx[Tx + qx], Nx[dx++] = -ox, Nx[dx++] = cx[Tx + hx], Nx[dx++] = ox
        }
        var Cx = dx >>> 1;
        Ux(Nx, Cx);
        var Hx = 0,
          Bx = 0;
        for (nx = 0; nx < Cx; ++nx) {
          var ex = 0 | Nx[2 * nx + 1];
          if (ex >= bx) lx(kx, sx, Bx--, ex = ex - bx | 0);
          else if (ex >= 0) lx(fx, zx, Hx--, ex);
          else if (ex <= -bx) {
            ex = -ex - bx | 0;
            for (var Xx = 0; Xx < Hx; ++Xx) {
              if (void 0 !== (yx = px(fx[Xx], ex))) return yx
            }
            Ix(kx, sx, Bx++, ex)
          } else {
            ex = -ex - 1 | 0;
            for (Xx = 0; Xx < Bx; ++Xx) {
              var yx;
              if (void 0 !== (yx = px(ex, kx[Xx]))) return yx
            }
            Ix(fx, zx, Hx++, ex)
          }
        }
      },
      sweepComplete: function(xx, px, gx, Zx, Px, bx, Fx, cx, vx, dx) {
        for (var Yx = 0, qx = 2 * xx, hx = xx - 1, nx = qx - 1, ox = gx; ox < Zx; ++ox) {
          var Lx = bx[ox] + 1 << 1,
            Tx = qx * ox;
          Nx[Yx++] = Px[Tx + hx], Nx[Yx++] = -Lx, Nx[Yx++] = Px[Tx + nx], Nx[Yx++] = Lx
        }
        for (ox = Fx; ox < cx; ++ox) {
          Lx = dx[ox] + 1 << 1;
          var Cx = qx * ox;
          Nx[Yx++] = vx[Cx + hx], Nx[Yx++] = 1 | -Lx, Nx[Yx++] = vx[Cx + nx], Nx[Yx++] = 1 | Lx
        }
        var Hx = Yx >>> 1;
        Ux(Nx, Hx);
        var Bx = 0,
          ex = 0,
          Xx = 0;
        for (ox = 0; ox < Hx; ++ox) {
          var yx = 0 | Nx[2 * ox + 1],
            Dx = 1 & yx;
          if (ox < Hx - 1 && yx >> 1 === Nx[2 * ox + 3] >> 1 && (Dx = 2, ox += 1), yx < 0) {
            for (var Jx = -(yx >> 1) - 1, Qx = 0; Qx < Xx; ++Qx) {
              if (void 0 !== (Kx = px(ax[Qx], Jx))) return Kx
            }
            if (0 !== Dx)
              for (Qx = 0; Qx < Bx; ++Qx) {
                if (void 0 !== (Kx = px(fx[Qx], Jx))) return Kx
              }
            if (1 !== Dx)
              for (Qx = 0; Qx < ex; ++Qx) {
                var Kx;
                if (void 0 !== (Kx = px(kx[Qx], Jx))) return Kx
              }
            0 === Dx ? Ix(fx, zx, Bx++, Jx) : 1 === Dx ? Ix(kx, sx, ex++, Jx) : 2 === Dx && Ix(ax, wx, Xx++, Jx)
          } else {
            Jx = (yx >> 1) - 1;
            0 === Dx ? lx(fx, zx, Bx--, Jx) : 1 === Dx ? lx(kx, sx, ex--, Jx) : 2 === Dx && lx(ax, wx, Xx--, Jx)
          }
        }
      },
      scanBipartite: function(xx, px, gx, Zx, Px, Fx, kx, sx, ax, wx, cx, vx) {
        var dx = 0,
          Yx = 2 * xx,
          qx = px,
          hx = px + xx,
          nx = 1,
          ox = 1;
        Zx ? ox = bx : nx = bx;
        for (var Lx = Px; Lx < Fx; ++Lx) {
          var Tx = Lx + nx,
            Cx = Yx * Lx;
          Nx[dx++] = kx[Cx + qx], Nx[dx++] = -Tx, Nx[dx++] = kx[Cx + hx], Nx[dx++] = Tx
        }
        for (Lx = ax; Lx < wx; ++Lx) {
          Tx = Lx + ox;
          var Hx = Yx * Lx;
          Nx[dx++] = cx[Hx + qx], Nx[dx++] = -Tx
        }
        var Bx = dx >>> 1;
        Ux(Nx, Bx);
        var ex = 0;
        for (Lx = 0; Lx < Bx; ++Lx) {
          var Xx = 0 | Nx[2 * Lx + 1];
          if (Xx < 0) {
            var yx = !1;
            if ((Tx = -Xx) >= bx ? (yx = !Zx, Tx -= bx) : (yx = !!Zx, Tx -= 1), yx) Ix(fx, zx, ex++, Tx);
            else {
              var Dx = vx[Tx],
                Jx = Yx * Tx,
                Qx = cx[Jx + px + 1],
                Kx = cx[Jx + px + 1 + xx];
              xx: for (var Wx = 0; Wx < ex; ++Wx) {
                var tx = fx[Wx],
                  Ox = Yx * tx;
                if (!(Kx < kx[Ox + px + 1] || kx[Ox + px + 1 + xx] < Qx)) {
                  for (var Vx = px + 2; Vx < xx; ++Vx)
                    if (cx[Jx + Vx + xx] < kx[Ox + Vx] || kx[Ox + Vx + xx] < cx[Jx + Vx]) continue xx;
                  var Mx, Gx = sx[tx];
                  if (void 0 !== (Mx = Zx ? gx(Dx, Gx) : gx(Gx, Dx))) return Mx
                }
              }
            }
          } else lx(fx, zx, ex--, Xx - nx)
        }
      },
      scanComplete: function(xx, px, gx, Zx, Px, Fx, zx, kx, sx, ax, wx) {
        for (var lx = 0, Ix = 2 * xx, cx = px, vx = px + xx, dx = Zx; dx < Px; ++dx) {
          var Yx = dx + bx,
            qx = Ix * dx;
          Nx[lx++] = Fx[qx + cx], Nx[lx++] = -Yx, Nx[lx++] = Fx[qx + vx], Nx[lx++] = Yx
        }
        for (dx = kx; dx < sx; ++dx) {
          Yx = dx + 1;
          var hx = Ix * dx;
          Nx[lx++] = ax[hx + cx], Nx[lx++] = -Yx
        }
        var nx = lx >>> 1;
        Ux(Nx, nx);
        var ox = 0;
        for (dx = 0; dx < nx; ++dx) {
          var Lx = 0 | Nx[2 * dx + 1];
          if (Lx < 0) {
            if ((Yx = -Lx) >= bx) fx[ox++] = Yx - bx;
            else {
              var Tx = wx[Yx -= 1],
                Cx = Ix * Yx,
                Hx = ax[Cx + px + 1],
                Bx = ax[Cx + px + 1 + xx];
              xx: for (var ex = 0; ex < ox; ++ex) {
                var Xx = fx[ex],
                  yx = zx[Xx];
                if (yx === Tx) break;
                var Dx = Ix * Xx;
                if (!(Bx < Fx[Dx + px + 1] || Fx[Dx + px + 1 + xx] < Hx)) {
                  for (var Jx = px + 2; Jx < xx; ++Jx)
                    if (ax[Cx + Jx + xx] < Fx[Dx + Jx] || Fx[Dx + Jx + xx] < ax[Cx + Jx]) continue xx;
                  var Qx = gx(yx, Tx);
                  if (void 0 !== Qx) return Qx
                }
              }
            }
          } else {
            for (Yx = Lx - bx, ex = ox - 1; ex >= 0; --ex)
              if (fx[ex] === Yx) {
                for (Jx = ex + 1; Jx < ox; ++Jx) fx[Jx - 1] = fx[Jx];
                break
              }-- ox
          }
        }
      }
    };
    var Zx = gx(41913),
      Px = gx(41921),
      Ux = gx(41934),
      bx = 1 << 28,
      Fx = 1024,
      fx = Zx.mallocInt32(Fx),
      zx = Zx.mallocInt32(Fx),
      kx = Zx.mallocInt32(Fx),
      sx = Zx.mallocInt32(Fx),
      ax = Zx.mallocInt32(Fx),
      wx = Zx.mallocInt32(Fx),
      Nx = Zx.mallocDouble(8192);

    function lx(xx, px, gx, Zx) {
      var Px = px[Zx],
        Ux = xx[gx - 1];
      xx[Px] = Ux, px[Ux] = Px
    }

    function Ix(xx, px, gx, Zx) {
      xx[gx] = Zx, px[Zx] = gx
    }
  },
  41923: xx => {
    function px(xx, gx, Zx) {
      var Px = 0 | xx[Zx];
      if (Px <= 0) return [];
      var Ux, bx = new Array(Px);
      if (Zx === xx.length - 1)
        for (Ux = 0; Ux < Px; ++Ux) bx[Ux] = gx;
      else
        for (Ux = 0; Ux < Px; ++Ux) bx[Ux] = px(xx, gx, Zx + 1);
      return bx
    }
    xx.exports = function(xx, gx) {
      switch ("undefined" === typeof gx && (gx = 0), typeof xx) {
        case "number":
          if (xx > 0) return function(xx, px) {
            var gx, Zx;
            for (gx = new Array(xx), Zx = 0; Zx < xx; ++Zx) gx[Zx] = px;
            return gx
          }(0 | xx, gx);
          break;
        case "object":
          if ("number" === typeof xx.length) return px(xx, gx, 0)
      }
      return []
    }
  },
  41873: (xx, px, gx) => {
    xx.exports = function() {
      var xx = this;
      this.components = {}, this.comps = this.components;
      var px = this.components,
        gx = 1,
        Px = {},
        Ux = [],
        bx = [],
        Fx = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function fx(xx, gx) {
        var Zx = px[gx],
          Ux = Px[gx],
          bx = Ux.hash[xx];
        bx && (Ux.remove(xx), Zx.fW && (Zx.multi ? (bx.forEach((px => {
          px && Zx.fW(xx, px)
        })), bx.length = 0) : Zx.fW(xx, bx)), Fx.removals.push(Ux), zx())
      }

      function zx() {
        Fx.timeout || (Fx.timeout = !0, setTimeout(kx, 1))
      }

      function kx() {
        Fx.timeout = !1, sx()
      }

      function sx() {
        Fx.multiComps.length && function(xx) {
          for (var px = 0; px < xx.length; px++) {
            var {
              entID: gx,
              data: Zx
            } = xx[px], Px = Zx.hash[gx];
            if (Px) {
              for (var Ux = 0; Ux < Px.length; Ux++) Px[Ux] || (Px.splice(Ux, 1), Ux--);
              0 === Px.length && (Zx.remove(gx), Fx.removals.push(Zx))
            }
          }
          xx.length = 0
        }(Fx.multiComps), Fx.removals.length && function(xx) {
          for (var px = 0; px < xx.length; px++) {
            xx[px].flush()
          }
          xx.length = 0
        }(Fx.removals)
      }
      this.Bl = Px, this._systems = Ux, this._renderSystems = bx, this.qxx = function(px) {
        var Zx = gx++;
        return Array.isArray(px) && px.forEach((px => xx.iG(Zx, px))), Zx
      }, this.deleteEntity = function(px) {
        return Object.keys(Px).forEach((xx => {
          Px[xx].hash[px] && fx(px, xx)
        })), xx
      }, this.OPx = function(xx) {
        if (!xx) throw new Error("Missing component definition");
        var gx = xx.name;
        if (!gx) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof gx) throw new Error("Component name must be a string.");
        if ("" === gx) throw new Error("Component name must be a non-empty string.");
        if (Px[gx]) throw new Error(`Component ${gx} already exists.`);
        var Fx = {};
        return Fx.name = gx, Fx.multi = !!xx.multi, Fx.order = isNaN(xx.order) ? 99 : xx.order, Fx.stateConstructor = xx.stateConstructor || null, Fx.state = xx.state || {}, Fx.mC = xx.mC || null, Fx.fW = xx.fW || null, Fx.system = xx.system || null, Fx.UH = xx.UH || null, px[gx] = Fx, Px[gx] = new Zx, Px[gx]._pendingMultiCleanup = !1, Px[gx]._multiCleanupIDs = Fx.multi ? [] : null, Fx.system && (Ux.push(gx), Ux.sort(((xx, gx) => px[xx].order - px[gx].order))), Fx.UH && (bx.push(gx), bx.sort(((xx, gx) => px[xx].order - px[gx].order))), gx
      }, this.overwriteComponent = function(xx, gx) {
        var Zx = px[xx];
        if (!Zx) throw new Error(`Unknown component: ${xx}`);
        if (!gx) throw new Error("Missing component definition");
        if (Zx.name !== gx.name) throw new Error("Overwriting component must use the same name property.");
        var Fx = {};
        Fx.name = xx, Fx.multi = !!gx.multi, Fx.order = isNaN(gx.order) ? 99 : gx.order, Fx.state = gx.state || {}, Fx.mC = gx.mC || null, Fx.fW = gx.fW || null, Fx.system = gx.system || null, Fx.UH = gx.UH || null, px[xx] = Fx, Px[xx]._pendingMultiCleanup = !1, Px[xx]._multiCleanupIDs = Fx.multi ? [] : null;
        var fx = Ux.indexOf(xx);
        Fx.system && fx < 0 && Ux.push(xx), !Fx.system && fx >= 0 && Ux.splice(fx, 1), Ux.sort(((xx, gx) => px[xx].order - px[gx].order));
        var zx = bx.indexOf(xx);
        Fx.UH && zx < 0 && bx.push(xx), !Fx.UH && zx >= 0 && bx.splice(zx, 1), bx.sort(((xx, gx) => px[xx].order - px[gx].order));
        var kx = Fx.state;
        return this.QG(xx).forEach((xx => {
          for (var px in kx) px in xx || (xx[px] = kx[px]);
          Fx.mC && Fx.mC(xx.WG, xx)
        })), xx
      }, this.deleteComponent = function(gx) {
        var Zx = Px[gx];
        if (!Zx) throw new Error(`Unknown component: ${gx}`);
        Zx.flush(), Zx.list.forEach((xx => {
          xx && fx(xx.WG || xx[0].WG, gx)
        }));
        var Fx = Ux.indexOf(gx),
          zx = bx.indexOf(gx);
        return Fx > -1 && Ux.splice(Fx, 1), zx > -1 && bx.splice(zx, 1), Px[gx].dispose(), delete Px[gx], delete px[gx], xx
      }, this.iG = function(xx, gx, Zx) {
        var Ux, bx = px[gx],
          Fx = Px[gx];
        if (!Fx) throw new Error(`Unknown component: ${gx}.`);
        if (Fx.hash[xx] && !bx.multi) throw new Error(`Entity ${xx} already has component: ${gx}.`);
        if (bx.stateConstructor) {
          if (!(Ux = new bx.stateConstructor).hasOwnProperty("WG")) throw new Error(`Component ${bx.name} stateConstructor type does not have property __id`);
          Object.assign(Ux, bx.state, Zx)
        } else Ux = {
          WG: xx,
          ...bx.state,
          ...Zx
        };
        if (Ux.WG = xx, bx.multi) {
          var fx = Fx.hash[xx];
          fx || (fx = [], Fx.add(xx, fx)), fx.push(Ux)
        } else Fx.add(xx, Ux);
        return bx.mC && bx.mC(xx, Ux), this
      }, this.KZx = function(xx, px) {
        var gx = Px[px];
        if (!gx) throw new Error(`Unknown component: ${px}.`);
        return !!gx.hash[xx]
      }, this.mG = function(px, gx) {
        if (!Px[gx]) throw new Error(`Unknown component: ${gx}.`);
        return fx(px, gx), xx
      }, this.getState = function(xx, px) {
        var gx = Px[px];
        if (!gx) throw new Error(`Unknown component: ${px}.`);
        return gx.hash[xx]
      }, this.QG = function(xx) {
        var px = Px[xx];
        if (!px) throw new Error(`Unknown component: ${xx}.`);
        return sx(), px.list
      }, this.dPx = function(xx) {
        if (!Px[xx]) throw new Error(`Unknown component: ${xx}.`);
        var px = Px[xx].hash;
        return xx => px[xx]
      }, this.LPx = function(xx) {
        if (!Px[xx]) throw new Error(`Unknown component: ${xx}.`);
        var px = Px[xx].hash;
        return xx => !!px[xx]
      }, this.Hs = function(gx) {
        sx();
        for (var Zx = 0; Zx < Ux.length; Zx++) {
          var bx = Ux[Zx],
            Fx = px[bx],
            fx = Px[bx];
          Fx.system(gx, fx.list), sx()
        }
        return xx
      }, this.render = function(gx) {
        sx();
        for (var Zx = 0; Zx < bx.length; Zx++) {
          var Ux = bx[Zx],
            Fx = px[Ux],
            fx = Px[Ux];
          Fx.UH(gx, fx.list), sx()
        }
        return xx
      }, this.removeMultiComponent = function(gx, Zx, Ux) {
        var bx = px[Zx],
          fx = Px[Zx];
        if (!fx) throw new Error(`Unknown component: ${Zx}.`);
        if (!bx.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(xx, px, gx, Zx) {
          var Px = gx.hash[xx];
          if (Px) {
            var Ux = Px[Zx];
            Ux && (Px[Zx] = null, px.fW && px.fW(xx, Ux), Fx.multiComps.push({
              entID: xx,
              data: gx
            }), zx())
          }
        }(gx, bx, fx, Ux), xx
      }
    };
    var Zx = gx(41879)
  },
  41879: xx => {
    function px(xx, px) {
      var gx = xx._map[px];
      if (delete xx.hash[px], delete xx._map[px], gx === xx.list.length - 1) xx.list.pop(), xx._idList.pop();
      else {
        var Zx = xx.list.pop();
        xx.list[gx] = Zx;
        var Px = xx._idList.pop();
        xx._idList[gx] = Px, xx._map[Px] = gx
      }
    }
    xx.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(xx, px) {
        if ("number" === typeof this._map[xx]) {
          var gx = this._map[xx];
          this.hash[xx] = px, this.list[gx] = px, this._idList[gx] = xx
        } else this._map[xx] = this.list.length, this.hash[xx] = px, this.list.push(px), this._idList.push(xx)
      }
      remove(xx) {
        var px = this._map[xx];
        this.hash[xx] = null, this.list[px] = null, this._pendingRemovals.push(xx)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var xx = 0; xx < this._pendingRemovals.length; xx++) {
          var gx = this._pendingRemovals[xx];
          null === this.hash[gx] && px(this, gx)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41678: (xx, px, gx) => {
    xx = gx.nmd(xx);
    var Zx = "__lodash_hash_undefined__",
      Px = 9007199254740991,
      Ux = "[object Arguments]",
      bx = "[object Boolean]",
      Fx = "[object Date]",
      fx = "[object Function]",
      zx = "[object GeneratorFunction]",
      kx = "[object Map]",
      sx = "[object Number]",
      ax = "[object Object]",
      wx = "[object Promise]",
      Nx = "[object RegExp]",
      lx = "[object Set]",
      Ix = "[object String]",
      cx = "[object Symbol]",
      vx = "[object WeakMap]",
      dx = "[object ArrayBuffer]",
      Yx = "[object DataView]",
      qx = "[object Float32Array]",
      hx = "[object Float64Array]",
      nx = "[object Int8Array]",
      ox = "[object Int16Array]",
      Lx = "[object Int32Array]",
      Tx = "[object Uint8Array]",
      Cx = "[object Uint8ClampedArray]",
      Hx = "[object Uint16Array]",
      Bx = "[object Uint32Array]",
      ex = /\w*$/,
      Xx = /^\[object .+?Constructor\]$/,
      yx = /^(?:0|[1-9]\d*)$/,
      Dx = {};
    Dx[Ux] = Dx["[object Array]"] = Dx[dx] = Dx[Yx] = Dx[bx] = Dx[Fx] = Dx[qx] = Dx[hx] = Dx[nx] = Dx[ox] = Dx[Lx] = Dx[kx] = Dx[sx] = Dx[ax] = Dx[Nx] = Dx[lx] = Dx[Ix] = Dx[cx] = Dx[Tx] = Dx[Cx] = Dx[Hx] = Dx[Bx] = !0, Dx["[object Error]"] = Dx[fx] = Dx[vx] = !1;
    var Jx = "object" == typeof gx.g && gx.g && gx.g.Object === Object && gx.g,
      Qx = "object" == typeof self && self && self.Object === Object && self,
      Kx = Jx || Qx || Function("return this")(),
      Wx = px && !px.nodeType && px,
      tx = Wx && xx && !xx.nodeType && xx,
      Ox = tx && tx.exports === Wx;

    function Vx(xx, px) {
      return xx.set(px[0], px[1]), xx
    }

    function Mx(xx, px) {
      return xx.add(px), xx
    }

    function Gx(xx, px, gx, Zx) {
      var Px = -1,
        Ux = xx ? xx.length : 0;
      for (Zx && Ux && (gx = xx[++Px]); ++Px < Ux;) gx = px(gx, xx[Px], Px, xx);
      return gx
    }

    function Sx(xx) {
      var px = !1;
      if (null != xx && "function" != typeof xx.toString) try {
        px = !!(xx + "")
      } catch (gx) {}
      return px
    }

    function ux(xx) {
      var px = -1,
        gx = Array(xx.size);
      return xx.forEach((function(xx, Zx) {
        gx[++px] = [Zx, xx]
      })), gx
    }

    function ix(xx, px) {
      return function(gx) {
        return xx(px(gx))
      }
    }

    function rx(xx) {
      var px = -1,
        gx = Array(xx.size);
      return xx.forEach((function(xx) {
        gx[++px] = xx
      })), gx
    }
    var mx = Array.prototype,
      Ex = Function.prototype,
      jx = Object.prototype,
      Rx = Kx["__core-js_shared__"],
      Ax = function() {
        var xx = /[^.]+$/.exec(Rx && Rx.keys && Rx.keys.IE_PROTO || "");
        return xx ? "Symbol(src)_1." + xx : ""
      }(),
      xp = Ex.toString,
      pp = jx.hasOwnProperty,
      gp = jx.toString,
      Zp = RegExp("^" + xp.call(pp).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      Pp = Ox ? Kx.xs : void 0,
      Up = Kx.Symbol,
      bp = Kx.Uint8Array,
      Fp = ix(Object.getPrototypeOf, Object),
      fp = Object.create,
      zp = jx.propertyIsEnumerable,
      kp = mx.splice,
      sp = Object.getOwnPropertySymbols,
      ap = Pp ? Pp.isBuffer : void 0,
      wp = ix(Object.keys, Object),
      Np = Op(Kx, "DataView"),
      lp = Op(Kx, "Map"),
      Ip = Op(Kx, "Promise"),
      cp = Op(Kx, "Set"),
      vp = Op(Kx, "WeakMap"),
      dp = Op(Object, "create"),
      Yp = ip(Np),
      qp = ip(lp),
      hp = ip(Ip),
      np = ip(cp),
      op = ip(vp),
      Lp = Up ? Up.prototype : void 0,
      Tp = Lp ? Lp.valueOf : void 0;

    function Cp(xx) {
      var px = -1,
        gx = xx ? xx.length : 0;
      for (this.clear(); ++px < gx;) {
        var Zx = xx[px];
        this.set(Zx[0], Zx[1])
      }
    }

    function Hp(xx) {
      var px = -1,
        gx = xx ? xx.length : 0;
      for (this.clear(); ++px < gx;) {
        var Zx = xx[px];
        this.set(Zx[0], Zx[1])
      }
    }

    function Bp(xx) {
      var px = -1,
        gx = xx ? xx.length : 0;
      for (this.clear(); ++px < gx;) {
        var Zx = xx[px];
        this.set(Zx[0], Zx[1])
      }
    }

    function ep(xx) {
      this.__data__ = new Hp(xx)
    }

    function Xp(xx, px) {
      var gx = mp(xx) || function(xx) {
          return function(xx) {
            return function(xx) {
              return !!xx && "object" == typeof xx
            }(xx) && Ep(xx)
          }(xx) && pp.call(xx, "callee") && (!zp.call(xx, "callee") || gp.call(xx) == Ux)
        }(xx) ? function(xx, px) {
          for (var gx = -1, Zx = Array(xx); ++gx < xx;) Zx[gx] = px(gx);
          return Zx
        }(xx.length, String) : [],
        Zx = gx.length,
        Px = !!Zx;
      for (var bx in xx) !px && !pp.call(xx, bx) || Px && ("length" == bx || Gp(bx, Zx)) || gx.push(bx);
      return gx
    }

    function yp(xx, px, gx) {
      var Zx = xx[px];
      pp.call(xx, px) && rp(Zx, gx) && (void 0 !== gx || px in xx) || (xx[px] = gx)
    }

    function Dp(xx, px) {
      for (var gx = xx.length; gx--;)
        if (rp(xx[gx][0], px)) return gx;
      return -1
    }

    function Jp(xx, px, gx, Zx, Px, wx, vx) {
      var Xx;
      if (Zx && (Xx = wx ? Zx(xx, Px, wx, vx) : Zx(xx)), void 0 !== Xx) return Xx;
      if (!Ap(xx)) return xx;
      var yx = mp(xx);
      if (yx) {
        if (Xx = function(xx) {
            var px = xx.length,
              gx = xx.constructor(px);
            px && "string" == typeof xx[0] && pp.call(xx, "index") && (gx.index = xx.index, gx.input = xx.input);
            return gx
          }(xx), !px) return function(xx, px) {
          var gx = -1,
            Zx = xx.length;
          px || (px = Array(Zx));
          for (; ++gx < Zx;) px[gx] = xx[gx];
          return px
        }(xx, Xx)
      } else {
        var Jx = Mp(xx),
          Qx = Jx == fx || Jx == zx;
        if (jp(xx)) return function(xx, px) {
          if (px) return xx.slice();
          var gx = new xx.constructor(xx.length);
          return xx.copy(gx), gx
        }(xx, px);
        if (Jx == ax || Jx == Ux || Qx && !wx) {
          if (Sx(xx)) return wx ? xx : {};
          if (Xx = function(xx) {
              return "function" != typeof xx.constructor || Sp(xx) ? {} : (px = Fp(xx), Ap(px) ? fp(px) : {});
              var px
            }(Qx ? {} : xx), !px) return function(xx, px) {
            return Wp(xx, Vp(xx), px)
          }(xx, function(xx, px) {
            return xx && Wp(px, xg(px), xx)
          }(Xx, xx))
        } else {
          if (!Dx[Jx]) return wx ? xx : {};
          Xx = function(xx, px, gx, Zx) {
            var Px = xx.constructor;
            switch (px) {
              case dx:
                return Kp(xx);
              case bx:
              case Fx:
                return new Px(+xx);
              case Yx:
                return function(xx, px) {
                  var gx = px ? Kp(xx.buffer) : xx.buffer;
                  return new xx.constructor(gx, xx.byteOffset, xx.byteLength)
                }(xx, Zx);
              case qx:
              case hx:
              case nx:
              case ox:
              case Lx:
              case Tx:
              case Cx:
              case Hx:
              case Bx:
                return function(xx, px) {
                  var gx = px ? Kp(xx.buffer) : xx.buffer;
                  return new xx.constructor(gx, xx.byteOffset, xx.length)
                }(xx, Zx);
              case kx:
                return function(xx, px, gx) {
                  var Zx = px ? gx(ux(xx), !0) : ux(xx);
                  return Gx(Zx, Vx, new xx.constructor)
                }(xx, Zx, gx);
              case sx:
              case Ix:
                return new Px(xx);
              case Nx:
                return function(xx) {
                  var px = new xx.constructor(xx.source, ex.exec(xx));
                  return px.lastIndex = xx.lastIndex, px
                }(xx);
              case lx:
                return function(xx, px, gx) {
                  var Zx = px ? gx(rx(xx), !0) : rx(xx);
                  return Gx(Zx, Mx, new xx.constructor)
                }(xx, Zx, gx);
              case cx:
                return Ux = xx, Tp ? Object(Tp.call(Ux)) : {}
            }
            var Ux
          }(xx, Jx, Jp, px)
        }
      }
      vx || (vx = new ep);
      var Kx = vx.get(xx);
      if (Kx) return Kx;
      if (vx.set(xx, Xx), !yx) var Wx = gx ? function(xx) {
        return function(xx, px, gx) {
          var Zx = px(xx);
          return mp(xx) ? Zx : function(xx, px) {
            for (var gx = -1, Zx = px.length, Px = xx.length; ++gx < Zx;) xx[Px + gx] = px[gx];
            return xx
          }(Zx, gx(xx))
        }(xx, xg, Vp)
      }(xx) : xg(xx);
      return function(xx, px) {
        for (var gx = -1, Zx = xx ? xx.length : 0; ++gx < Zx && !1 !== px(xx[gx], gx, xx););
      }(Wx || xx, (function(Px, Ux) {
        Wx && (Px = xx[Ux = Px]), yp(Xx, Ux, Jp(Px, px, gx, Zx, Ux, xx, vx))
      })), Xx
    }

    function Qp(xx) {
      return !(!Ap(xx) || (px = xx, Ax && Ax in px)) && (Rp(xx) || Sx(xx) ? Zp : Xx).test(ip(xx));
      var px
    }

    function Kp(xx) {
      var px = new xx.constructor(xx.byteLength);
      return new bp(px).set(new bp(xx)), px
    }

    function Wp(xx, px, gx, Zx) {
      gx || (gx = {});
      for (var Px = -1, Ux = px.length; ++Px < Ux;) {
        var bx = px[Px],
          Fx = Zx ? Zx(gx[bx], xx[bx], bx, gx, xx) : void 0;
        yp(gx, bx, void 0 === Fx ? xx[bx] : Fx)
      }
      return gx
    }

    function tp(xx, px) {
      var gx = xx.__data__;
      return function(xx) {
        var px = typeof xx;
        return "string" == px || "number" == px || "symbol" == px || "boolean" == px ? "__proto__" !== xx : null === xx
      }(px) ? gx["string" == typeof px ? "string" : "hash"] : gx.map
    }

    function Op(xx, px) {
      var gx = function(xx, px) {
        return null == xx ? void 0 : xx[px]
      }(xx, px);
      return Qp(gx) ? gx : void 0
    }
    Cp.prototype.clear = function() {
      this.__data__ = dp ? dp(null) : {}
    }, Cp.prototype.delete = function(xx) {
      return this.has(xx) && delete this.__data__[xx]
    }, Cp.prototype.get = function(xx) {
      var px = this.__data__;
      if (dp) {
        var gx = px[xx];
        return gx === Zx ? void 0 : gx
      }
      return pp.call(px, xx) ? px[xx] : void 0
    }, Cp.prototype.has = function(xx) {
      var px = this.__data__;
      return dp ? void 0 !== px[xx] : pp.call(px, xx)
    }, Cp.prototype.set = function(xx, px) {
      return this.__data__[xx] = dp && void 0 === px ? Zx : px, this
    }, Hp.prototype.clear = function() {
      this.__data__ = []
    }, Hp.prototype.delete = function(xx) {
      var px = this.__data__,
        gx = Dp(px, xx);
      return !(gx < 0) && (gx == px.length - 1 ? px.pop() : kp.call(px, gx, 1), !0)
    }, Hp.prototype.get = function(xx) {
      var px = this.__data__,
        gx = Dp(px, xx);
      return gx < 0 ? void 0 : px[gx][1]
    }, Hp.prototype.has = function(xx) {
      return Dp(this.__data__, xx) > -1
    }, Hp.prototype.set = function(xx, px) {
      var gx = this.__data__,
        Zx = Dp(gx, xx);
      return Zx < 0 ? gx.push([xx, px]) : gx[Zx][1] = px, this
    }, Bp.prototype.clear = function() {
      this.__data__ = {
        hash: new Cp,
        map: new(lp || Hp),
        string: new Cp
      }
    }, Bp.prototype.delete = function(xx) {
      return tp(this, xx).delete(xx)
    }, Bp.prototype.get = function(xx) {
      return tp(this, xx).get(xx)
    }, Bp.prototype.has = function(xx) {
      return tp(this, xx).has(xx)
    }, Bp.prototype.set = function(xx, px) {
      return tp(this, xx).set(xx, px), this
    }, ep.prototype.clear = function() {
      this.__data__ = new Hp
    }, ep.prototype.delete = function(xx) {
      return this.__data__.delete(xx)
    }, ep.prototype.get = function(xx) {
      return this.__data__.get(xx)
    }, ep.prototype.has = function(xx) {
      return this.__data__.has(xx)
    }, ep.prototype.set = function(xx, px) {
      var gx = this.__data__;
      if (gx instanceof Hp) {
        var Zx = gx.__data__;
        if (!lp || Zx.length < 199) return Zx.push([xx, px]), this;
        gx = this.__data__ = new Bp(Zx)
      }
      return gx.set(xx, px), this
    };
    var Vp = sp ? ix(sp, Object) : function() {
        return []
      },
      Mp = function(xx) {
        return gp.call(xx)
      };

    function Gp(xx, px) {
      return !!(px = null == px ? Px : px) && ("number" == typeof xx || yx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < px
    }

    function Sp(xx) {
      var px = xx && xx.constructor;
      return xx === ("function" == typeof px && px.prototype || jx)
    }

    function ip(xx) {
      if (null != xx) {
        try {
          return xp.call(xx)
        } catch (px) {}
        try {
          return xx + ""
        } catch (px) {}
      }
      return ""
    }

    function rp(xx, px) {
      return xx === px || xx !== xx && px !== px
    }(Np && Mp(new Np(new ArrayBuffer(1))) != Yx || lp && Mp(new lp) != kx || Ip && Mp(Ip.resolve()) != wx || cp && Mp(new cp) != lx || vp && Mp(new vp) != vx) && (Mp = function(xx) {
      var px = gp.call(xx),
        gx = px == ax ? xx.constructor : void 0,
        Zx = gx ? ip(gx) : void 0;
      if (Zx) switch (Zx) {
        case Yp:
          return Yx;
        case qp:
          return kx;
        case hp:
          return wx;
        case np:
          return lx;
        case op:
          return vx
      }
      return px
    });
    var mp = Array.isArray;

    function Ep(xx) {
      return null != xx && function(xx) {
        return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= Px
      }(xx.length) && !Rp(xx)
    }
    var jp = ap || function() {
      return !1
    };

    function Rp(xx) {
      var px = Ap(xx) ? gp.call(xx) : "";
      return px == fx || px == zx
    }

    function Ap(xx) {
      var px = typeof xx;
      return !!xx && ("object" == px || "function" == px)
    }

    function xg(xx) {
      return Ep(xx) ? Xp(xx) : function(xx) {
        if (!Sp(xx)) return wp(xx);
        var px = [];
        for (var gx in Object(xx)) pp.call(xx, gx) && "constructor" != gx && px.push(gx);
        return px
      }(xx)
    }
    xx.exports = function(xx) {
      return Jp(xx, !0, !0)
    }
  },
  42089: xx => {
    function px(xx, px, gx) {
      for (var Zx = xx.length, Px = -1 / 0, Ux = 1 / 0, bx = 0; bx < Zx; bx++) {
        var Fx = (gx[0][bx] - xx[bx]) / px[bx],
          fx = (gx[1][bx] - xx[bx]) / px[bx];
        if (Fx > fx) {
          var zx = Fx;
          Fx = fx, fx = zx
        }
        if (fx < Px || Fx > Ux) return 1 / 0;
        Fx > Px && (Px = Fx), fx < Ux && (Ux = fx)
      }
      return Px > Ux ? 1 / 0 : Px
    }
    xx.exports = function(xx, gx, Zx, Px) {
      var Ux = px(gx, Zx, Px);
      if (Ux === 1 / 0) xx = null;
      else {
        xx = xx || [];
        for (var bx = 0; bx < gx.length; bx++) xx[bx] = gx[bx] + Zx[bx] * Ux
      }
      return xx
    }, xx.exports.distance = px
  },
  41345: (xx, px, gx) => {
    var Zx = gx(41351);

    function Px(xx) {
      for (var px, gx, Px = 0, Ux = xx.length, bx = 0; bx < xx.length;) {
        for (px = xx[bx], gx = 0; bx < Ux && xx[bx] === px;) ++bx, ++gx;
        Px += Zx.log2(gx) / 7 | 0, Px += Zx.log2(px >>> 0) / 7 | 0, Px += 2
      }
      return Px
    }
    px.size = Px, px.encode = function(xx, px) {
      px || (px = new Uint8Array(Px(xx)));
      for (var gx, Zx, Ux = 0, bx = px.length, Fx = 0; Fx < xx.length;) {
        for (gx = xx[Fx], Zx = 0; Fx < xx.length && xx[Fx] === gx;) ++Fx, ++Zx;
        for (; Ux < bx && Zx >= 128;) px[Ux++] = 128 + (127 & Zx), Zx >>>= 7;
        if (Ux >= bx) throw new Error("RLE buffer overflow");
        for (px[Ux++] = Zx, gx >>>= 0; Ux < bx && gx >= 128;) px[Ux++] = 128 + (127 & gx), gx >>>= 7;
        if (Ux >= bx) throw new Error("RLE buffer overflow");
        px[Ux++] = gx
      }
      return px
    }, px.decode = function(xx, px) {
      for (var gx, Zx, Px, Ux, bx = px.length, Fx = xx.length, fx = 0, zx = 0; zx < Fx;) {
        for (gx = 0, Zx = 0; zx < Fx && xx[zx] >= 128;) gx += (127 & xx[zx++]) << Zx, Zx += 7;
        if (gx += xx[zx++] << Zx, zx >= Fx) throw new Error("RLE buffer underrun");
        if (fx + gx > bx) throw new Error("Chunk buffer overflow");
        for (Px = 0, Zx = 0; zx < Fx && xx[zx] >= 128;) Px += (127 & xx[zx++]) << Zx, Zx += 7;
        if (zx >= Fx) throw new Error("RLE buffer underrun");
        for (Px += xx[zx++] << Zx, Ux = 0; Ux < gx; ++Ux) px[fx++] = Px
      }
      return px
    }
  },
  41351: (xx, px) => {
    function gx(xx) {
      var px = 32;
      return (xx &= -xx) && px--, 65535 & xx && (px -= 16), 16711935 & xx && (px -= 8), 252645135 & xx && (px -= 4), 858993459 & xx && (px -= 2), 1431655765 & xx && (px -= 1), px
    }
    px.INT_BITS = 32, px.INT_MAX = 2147483647, px.INT_MIN = -1 << 31, px.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, px.abs = function(xx) {
      var px = xx >> 31;
      return (xx ^ px) - px
    }, px.min = function(xx, px) {
      return px ^ (xx ^ px) & -(xx < px)
    }, px.max = function(xx, px) {
      return xx ^ (xx ^ px) & -(xx < px)
    }, px.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, px.log2 = function(xx) {
      var px, gx;
      return px = (xx > 65535) << 4, px |= gx = ((xx >>>= px) > 255) << 3, px |= gx = ((xx >>>= gx) > 15) << 2, (px |= gx = ((xx >>>= gx) > 3) << 1) | (xx >>>= gx) >> 1
    }, px.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, px.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, px.countTrailingZeros = gx, px.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, px.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, px.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var Zx = new Array(256);
    ! function(xx) {
      for (var px = 0; px < 256; ++px) {
        var gx = px,
          Zx = px,
          Px = 7;
        for (gx >>>= 1; gx; gx >>>= 1) Zx <<= 1, Zx |= 1 & gx, --Px;
        xx[px] = Zx << Px & 255
      }
    }(Zx), px.reverse = function(xx) {
      return Zx[255 & xx] << 24 | Zx[xx >>> 8 & 255] << 16 | Zx[xx >>> 16 & 255] << 8 | Zx[xx >>> 24 & 255]
    }, px.interleave2 = function(xx, px) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (px = 1431655765 & ((px = 858993459 & ((px = 252645135 & ((px = 16711935 & ((px &= 65535) | px << 8)) | px << 4)) | px << 2)) | px << 1)) << 1
    }, px.deinterleave2 = function(xx, px) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> px & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, px.interleave3 = function(xx, px, gx) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (px = 1227133513 & ((px = 3272356035 & ((px = 251719695 & ((px = 4278190335 & ((px &= 1023) | px << 16)) | px << 8)) | px << 4)) | px << 2)) << 1) | (gx = 1227133513 & ((gx = 3272356035 & ((gx = 251719695 & ((gx = 4278190335 & ((gx &= 1023) | gx << 16)) | gx << 8)) | gx << 4)) | gx << 2)) << 2
    }, px.deinterleave3 = function(xx, px) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> px & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, px.nextCombination = function(xx) {
      var px = xx | xx - 1;
      return px + 1 | (~px & -~px) - 1 >>> gx(xx) + 1
    }
  },
  40777: (xx, px, gx) => {
    gx.d(px, {
      Color3: () => Zx.b,
      b: () => Zx.c
    });
    var Zx = gx(40779);
    (0, Zx.d)()
  },
  41373: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(41376);
    class Px {
      static GetPlanes(xx) {
        const px = [];
        for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
        return Px.GetPlanesToRef(xx, px), px
      }
      static GetNearPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[2], px.normal.y = gx[7] + gx[6], px.normal.z = gx[11] + gx[10], px.d = gx[15] + gx[14], px.normalize()
      }
      static GetFarPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[2], px.normal.y = gx[7] - gx[6], px.normal.z = gx[11] - gx[10], px.d = gx[15] - gx[14], px.normalize()
      }
      static GetLeftPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[0], px.normal.y = gx[7] + gx[4], px.normal.z = gx[11] + gx[8], px.d = gx[15] + gx[12], px.normalize()
      }
      static GetRightPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[0], px.normal.y = gx[7] - gx[4], px.normal.z = gx[11] - gx[8], px.d = gx[15] - gx[12], px.normalize()
      }
      static GetTopPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[1], px.normal.y = gx[7] - gx[5], px.normal.z = gx[11] - gx[9], px.d = gx[15] - gx[13], px.normalize()
      }
      static GetBottomPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[1], px.normal.y = gx[7] + gx[5], px.normal.z = gx[11] + gx[9], px.d = gx[15] + gx[13], px.normalize()
      }
      static GetPlanesToRef(xx, px) {
        Px.GetNearPlaneToRef(xx, px[0]), Px.GetFarPlaneToRef(xx, px[1]), Px.GetLeftPlaneToRef(xx, px[2]), Px.GetRightPlaneToRef(xx, px[3]), Px.GetTopPlaneToRef(xx, px[4]), Px.GetBottomPlaneToRef(xx, px[5])
      }
      static IsPointInFrustum(xx, px) {
        for (let gx = 0; gx < 6; gx++)
          if (px[gx].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  41376: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(40666);
    class Px {
      constructor(xx, px, gx, Px) {
        this.normal = new Zx.o(xx, px, gx), this.d = Px
      }
      dbx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Px(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let xx = this.normal.getHashCode();
        return xx = 397 * xx ^ this.d, xx
      }
      normalize() {
        const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let px = 0;
        return 0 !== xx && (px = 1 / xx), this.normal.x *= px, this.normal.y *= px, this.normal.z *= px, this.d *= px, this
      }
      transform(xx) {
        const px = Px._TmpMatrix;
        xx.invertToRef(px);
        const gx = px.m,
          Zx = this.normal.x,
          Ux = this.normal.y,
          bx = this.normal.z,
          Fx = this.d,
          fx = Zx * gx[0] + Ux * gx[1] + bx * gx[2] + Fx * gx[3],
          zx = Zx * gx[4] + Ux * gx[5] + bx * gx[6] + Fx * gx[7],
          kx = Zx * gx[8] + Ux * gx[9] + bx * gx[10] + Fx * gx[11],
          sx = Zx * gx[12] + Ux * gx[13] + bx * gx[14] + Fx * gx[15];
        return new Px(fx, zx, kx, sx)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, px, gx) {
        const Zx = px.x - xx.x,
          Px = px.y - xx.y,
          Ux = px.z - xx.z,
          bx = gx.x - xx.x,
          Fx = gx.y - xx.y,
          fx = gx.z - xx.z,
          zx = Px * fx - Ux * Fx,
          kx = Ux * bx - Zx * fx,
          sx = Zx * Fx - Px * bx,
          ax = Math.sqrt(zx * zx + kx * kx + sx * sx);
        let wx;
        return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, px) {
        return Zx.o.Dot(this.normal, xx) <= px
      }
      signedDistanceTo(xx) {
        return Zx.o.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Px(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, px, gx) {
        const Zx = new Px(0, 0, 0, 0);
        return Zx.copyFromPoints(xx, px, gx), Zx
      }
      static FromPositionAndNormal(xx, px) {
        const gx = new Px(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, px, gx)
      }
      static FromPositionAndNormalToRef(xx, px, gx) {
        return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, px, gx) {
        const Px = -(px.x * xx.x + px.y * xx.y + px.z * xx.z);
        return Zx.o.Dot(gx, px) + Px
      }
    }
    Px._TmpMatrix = Zx.b.Identity()
  },
  40660: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Matrix: () => Zx.b,
      Quaternion: () => Zx.d,
      RegisterMathVector: () => Zx.g,
      TmpVectors: () => Zx.i,
      Vector2: () => Zx.m,
      rN: () => Zx.o,
      Vector4: () => Zx.s
    });
    var Zx = gx(40666);
    (0, Zx.g)()
  },
  41721: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx, Zx) {
        this.x = xx, this.y = px, this.width = gx, this.height = Zx
      }
      toGlobal(xx, px) {
        return new Zx(this.x * xx, this.y * px, this.width * xx, this.height * px)
      }
      toGlobalToRef(xx, px, gx) {
        return gx.x = this.x * xx, gx.y = this.y * px, gx.width = this.width * xx, gx.height = this.height * px, this
      }
      clone() {
        return new Zx(this.x, this.y, this.width, this.height)
      }
    }
  },
  41539: (xx, px, gx) => {
    function Zx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const px = 16 * Math.random() | 0;
        return ("x" === xx ? px : 3 & px | 8).toString(16)
      }))
    }
    gx.d(px, {
      d: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);