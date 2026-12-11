/*! For license information please see bvbs3a.304.52a62da5.chunk.js.LICENSE.txt */
export const id = 304;
export const ids = [304];
export const modules = {
  43385: xx => {
    xx.exports = function(xx) {
      return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
    }
  },
  43367: (xx, Ex, Hx) => {
    var Kx = Hx(43369),
      rx = Hx(43376),
      vx = Hx(43385);
    Hx.g.__TYPEDARRAY_POOL || (Hx.g.__TYPEDARRAY_POOL = {
      UINT8: rx([32, 0]),
      UINT16: rx([32, 0]),
      UINT32: rx([32, 0]),
      INT8: rx([32, 0]),
      INT16: rx([32, 0]),
      INT32: rx([32, 0]),
      FLOAT: rx([32, 0]),
      DOUBLE: rx([32, 0]),
      DATA: rx([32, 0]),
      UINT8C: rx([32, 0]),
      BUFFER: rx([32, 0])
    });
    var Bx = "undefined" !== typeof Uint8ClampedArray,
      ox = Hx.g.__TYPEDARRAY_POOL;
    ox.UINT8C || (ox.UINT8C = rx([32, 0])), ox.BUFFER || (ox.BUFFER = rx([32, 0]));
    var fx = ox.DATA,
      cx = ox.BUFFER;

    function Tx(xx) {
      if (xx) {
        var Ex = xx.length || xx.byteLength,
          Hx = Kx.log2(Ex);
        fx[Hx].push(xx)
      }
    }

    function px(xx) {
      xx = Kx.nextPow2(xx);
      var Ex = Kx.log2(xx),
        Hx = fx[Ex];
      return Hx.length > 0 ? Hx.pop() : new ArrayBuffer(xx)
    }

    function hx(xx) {
      return new Uint8Array(px(xx), 0, xx)
    }

    function Px(xx) {
      return new Uint16Array(px(2 * xx), 0, xx)
    }

    function Zx(xx) {
      return new Uint32Array(px(4 * xx), 0, xx)
    }

    function jx(xx) {
      return new Int8Array(px(xx), 0, xx)
    }

    function Yx(xx) {
      return new Int16Array(px(2 * xx), 0, xx)
    }

    function Sx(xx) {
      return new Int32Array(px(4 * xx), 0, xx)
    }

    function dx(xx) {
      return new Float32Array(px(4 * xx), 0, xx)
    }

    function Gx(xx) {
      return new Float64Array(px(8 * xx), 0, xx)
    }

    function ux(xx) {
      return Bx ? new Uint8ClampedArray(px(xx), 0, xx) : hx(xx)
    }

    function ax(xx) {
      return new DataView(px(xx), 0, xx)
    }
    Ex.free = function(xx) {
      if (vx(xx)) cx[Kx.log2(xx.length)].push(xx);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(xx) && (xx = xx.buffer), !xx) return;
        var Ex = xx.length || xx.byteLength,
          Hx = 0 | Kx.log2(Ex);
        fx[Hx].push(xx)
      }
    }, Ex.freeUint8 = Ex.freeUint16 = Ex.freeUint32 = Ex.freeInt8 = Ex.freeInt16 = Ex.freeInt32 = Ex.freeFloat32 = Ex.freeFloat = Ex.freeFloat64 = Ex.freeDouble = Ex.freeUint8Clamped = Ex.freeDataView = function(xx) {
      Tx(xx.buffer)
    }, Ex.freeArrayBuffer = Tx, Ex.freeBuffer = function(xx) {
      cx[Kx.log2(xx.length)].push(xx)
    }, Ex.malloc = function(xx, Ex) {
      if (void 0 === Ex || "arraybuffer" === Ex) return px(xx);
      switch (Ex) {
        case "uint8":
          return hx(xx);
        case "uint16":
          return Px(xx);
        case "uint32":
          return Zx(xx);
        case "int8":
          return jx(xx);
        case "int16":
          return Yx(xx);
        case "int32":
          return Sx(xx);
        case "float":
        case "float32":
          return dx(xx);
        case "double":
        case "float64":
          return Gx(xx);
        case "uint8_clamped":
          return ux(xx);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return ax(xx);
        default:
          return null
      }
      return null
    }, Ex.mallocArrayBuffer = px, Ex.mallocUint8 = hx, Ex.mallocUint16 = Px, Ex.mallocUint32 = Zx, Ex.mallocInt8 = jx, Ex.mallocInt16 = Yx, Ex.mallocInt32 = Sx, Ex.mallocFloat32 = Ex.mallocFloat = dx, Ex.mallocFloat64 = Ex.mallocDouble = Gx, Ex.mallocUint8Clamped = ux, Ex.mallocDataView = ax, Ex.clearCache = function() {
      for (var xx = 0; xx < 32; ++xx) ox.UINT8[xx].length = 0, ox.UINT16[xx].length = 0, ox.UINT32[xx].length = 0, ox.INT8[xx].length = 0, ox.INT16[xx].length = 0, ox.INT32[xx].length = 0, ox.FLOAT[xx].length = 0, ox.DOUBLE[xx].length = 0, ox.UINT8C[xx].length = 0, fx[xx].length = 0, cx[xx].length = 0
    }
  },
  43369: (xx, Ex) => {
    function Hx(xx) {
      var Ex = 32;
      return (xx &= -xx) && Ex--, 65535 & xx && (Ex -= 16), 16711935 & xx && (Ex -= 8), 252645135 & xx && (Ex -= 4), 858993459 & xx && (Ex -= 2), 1431655765 & xx && (Ex -= 1), Ex
    }
    Ex.INT_BITS = 32, Ex.INT_MAX = 2147483647, Ex.INT_MIN = -1 << 31, Ex.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, Ex.abs = function(xx) {
      var Ex = xx >> 31;
      return (xx ^ Ex) - Ex
    }, Ex.min = function(xx, Ex) {
      return Ex ^ (xx ^ Ex) & -(xx < Ex)
    }, Ex.max = function(xx, Ex) {
      return xx ^ (xx ^ Ex) & -(xx < Ex)
    }, Ex.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, Ex.log2 = function(xx) {
      var Ex, Hx;
      return Ex = (xx > 65535) << 4, Ex |= Hx = ((xx >>>= Ex) > 255) << 3, Ex |= Hx = ((xx >>>= Hx) > 15) << 2, (Ex |= Hx = ((xx >>>= Hx) > 3) << 1) | (xx >>>= Hx) >> 1
    }, Ex.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, Ex.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, Ex.countTrailingZeros = Hx, Ex.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, Ex.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, Ex.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var Kx = new Array(256);
    ! function(xx) {
      for (var Ex = 0; Ex < 256; ++Ex) {
        var Hx = Ex,
          Kx = Ex,
          rx = 7;
        for (Hx >>>= 1; Hx; Hx >>>= 1) Kx <<= 1, Kx |= 1 & Hx, --rx;
        xx[Ex] = Kx << rx & 255
      }
    }(Kx), Ex.reverse = function(xx) {
      return Kx[255 & xx] << 24 | Kx[xx >>> 8 & 255] << 16 | Kx[xx >>> 16 & 255] << 8 | Kx[xx >>> 24 & 255]
    }, Ex.interleave2 = function(xx, Ex) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (Ex = 1431655765 & ((Ex = 858993459 & ((Ex = 252645135 & ((Ex = 16711935 & ((Ex &= 65535) | Ex << 8)) | Ex << 4)) | Ex << 2)) | Ex << 1)) << 1
    }, Ex.deinterleave2 = function(xx, Ex) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> Ex & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, Ex.interleave3 = function(xx, Ex, Hx) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (Ex = 1227133513 & ((Ex = 3272356035 & ((Ex = 251719695 & ((Ex = 4278190335 & ((Ex &= 1023) | Ex << 16)) | Ex << 8)) | Ex << 4)) | Ex << 2)) << 1) | (Hx = 1227133513 & ((Hx = 3272356035 & ((Hx = 251719695 & ((Hx = 4278190335 & ((Hx &= 1023) | Hx << 16)) | Hx << 8)) | Hx << 4)) | Hx << 2)) << 2
    }, Ex.deinterleave3 = function(xx, Ex) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> Ex & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, Ex.nextCombination = function(xx) {
      var Ex = xx | xx - 1;
      return Ex + 1 | (~Ex & -~Ex) - 1 >>> Hx(xx) + 1
    }
  },
  43364: (xx, Ex, Hx) => {
    xx.exports = function(xx, Ex, Hx) {
      switch (arguments.length) {
        case 1:
          return Kx = [], cx(rx = xx, rx, Tx, !0), Kx;
        case 2:
          return "function" === typeof Ex ? cx(xx, xx, Ex, !0) : function(xx, Ex) {
            return Kx = [], cx(xx, Ex, Tx, !1), Kx
          }(xx, Ex);
        case 3:
          return cx(xx, Ex, Hx, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var rx
    };
    var Kx, rx = Hx(43367),
      vx = Hx(43392),
      Bx = Hx(43402);

    function ox(xx, Ex) {
      for (var Hx = 0; Hx < xx; ++Hx)
        if (!(Ex[Hx] <= Ex[Hx + xx])) return !0;
      return !1
    }

    function fx(xx, Ex, Hx, Kx) {
      for (var rx = 0, vx = 0, Bx = 0, fx = xx.length; Bx < fx; ++Bx) {
        var cx = xx[Bx];
        if (!ox(Ex, cx)) {
          for (var Tx = 0; Tx < 2 * Ex; ++Tx) Hx[rx++] = cx[Tx];
          Kx[vx++] = Bx
        }
      }
      return vx
    }

    function cx(xx, Ex, Hx, Kx) {
      var ox = xx.length,
        cx = Ex.length;
      if (!(ox <= 0 || cx <= 0)) {
        var Tx = xx[0].length >>> 1;
        if (!(Tx <= 0)) {
          var px, hx = rx.mallocDouble(2 * Tx * ox),
            Px = rx.mallocInt32(ox);
          if ((ox = fx(xx, Tx, hx, Px)) > 0) {
            if (1 === Tx && Kx) vx.init(ox), px = vx.sweepComplete(Tx, Hx, 0, ox, hx, Px, 0, ox, hx, Px);
            else {
              var Zx = rx.mallocDouble(2 * Tx * cx),
                jx = rx.mallocInt32(cx);
              (cx = fx(Ex, Tx, Zx, jx)) > 0 && (vx.init(ox + cx), px = 1 === Tx ? vx.sweepBipartite(Tx, Hx, 0, ox, hx, Px, 0, cx, Zx, jx) : Bx(Tx, Hx, Kx, ox, hx, Px, cx, Zx, jx), rx.free(Zx), rx.free(jx))
            }
            rx.free(hx), rx.free(Px)
          }
          return px
        }
      }
    }

    function Tx(xx, Ex) {
      Kx.push([xx, Ex])
    }
  },
  43411: (xx, Ex) => {
    var Hx = "d",
      Kx = "ax",
      rx = "fp",
      vx = "es",
      Bx = "rs",
      ox = "re",
      fx = "rb",
      cx = "bs",
      Tx = "be",
      px = "bb",
      hx = [Hx, Kx, "vv", Bx, ox, fx, "ri", cx, Tx, px, "bi"];

    function Px(xx) {
      var Ex = "bruteForce" + (xx ? "Full" : "Partial"),
        Kx = [],
        Bx = hx.slice();
      xx || Bx.splice(3, 0, rx);
      var ox = ["function " + Ex + "(" + Bx.join() + "){"];

      function fx(Ex, rx) {
        var Bx = function(xx, Ex, Kx) {
          var rx = "bruteForce" + (xx ? "Red" : "Blue") + (Ex ? "Flip" : "") + (Kx ? "Full" : ""),
            Bx = ["function ", rx, "(", hx.join(), "){", "var ", vx, "=2*", Hx, ";"],
            ox = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            fx = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Kx ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return xx ? Bx.push(ox, "Q", ":", fx) : Bx.push(fx, "Q", ":", ox), Kx ? Bx.push("if(y1<x0||x1<y0)continue;") : Ex ? Bx.push("if(y0<=x0||x1<y0)continue;") : Bx.push("if(y0<x0||x1<y0)continue;"), Bx.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Ex ? Bx.push("yi,xi") : Bx.push("xi,yi"), Bx.push(");if(rv!==void 0)return rv;}}}"), {
            name: rx,
            code: Bx.join("")
          }
        }(Ex, rx, xx);
        Kx.push(Bx.code), ox.push("return " + Bx.name + "(" + hx.join() + ");")
      }
      ox.push("if(re-rs>be-bs){"), xx ? (fx(!0, !1), ox.push("}else{"), fx(!1, !1)) : (ox.push("if(fp){"), fx(!0, !0), ox.push("}else{"), fx(!0, !1), ox.push("}}else{if(fp){"), fx(!1, !0), ox.push("}else{"), fx(!1, !1), ox.push("}")), ox.push("}}return " + Ex);
      var cx = Kx.join("") + ox.join("");
      return new Function(cx)()
    }
    Ex.partial = Px(!1), Ex.full = Px(!0)
  },
  43402: (xx, Ex, Hx) => {
    xx.exports = function(xx, Ex, Hx, vx, Tx, nx, wx, Dx, Fx) {
      ! function(xx, Ex) {
        var Hx = 8 * rx.log2(Ex + 1) * (xx + 1) | 0,
          vx = rx.nextPow2(ux * Hx);
        Rx.length < vx && (Kx.free(Rx), Rx = Kx.mallocInt32(vx));
        var Bx = rx.nextPow2(ax * Hx);
        tx.length < Bx && (Kx.free(tx), tx = Kx.mallocDouble(Bx))
      }(xx, vx + wx);
      var Xx, qx = 0,
        gx = 2 * xx;
      Ax(qx++, 0, 0, vx, 0, wx, Hx ? 16 : 0, -1 / 0, 1 / 0), Hx || Ax(qx++, 0, 0, wx, 0, vx, 1, -1 / 0, 1 / 0);
      for (; qx > 0;) {
        var Vx = (qx -= 1) * ux,
          Ix = Rx[Vx],
          lx = Rx[Vx + 1],
          yx = Rx[Vx + 2],
          Ux = Rx[Vx + 3],
          kx = Rx[Vx + 4],
          Mx = Rx[Vx + 5],
          Jx = qx * ax,
          ex = tx[Jx],
          mx = tx[Jx + 1],
          Lx = 1 & Mx,
          Ox = !!(16 & Mx),
          Wx = Tx,
          ix = nx,
          zx = Dx,
          Nx = Fx;
        if (Lx && (Wx = Dx, ix = Fx, zx = Tx, Nx = nx), !(2 & Mx && lx >= (yx = Yx(xx, Ix, lx, yx, Wx, ix, mx))) && !(4 & Mx && (lx = Sx(xx, Ix, lx, yx, Wx, ix, ex)) >= yx)) {
          var Cx = yx - lx,
            sx = kx - Ux;
          if (Ox) {
            if (xx * Cx * (Cx + sx) < Px) {
              if (void 0 !== (Xx = fx.scanComplete(xx, Ix, Ex, lx, yx, Wx, ix, Ux, kx, zx, Nx))) return Xx;
              continue
            }
          } else {
            if (xx * Math.min(Cx, sx) < px) {
              if (void 0 !== (Xx = Bx(xx, Ix, Ex, Lx, lx, yx, Wx, ix, Ux, kx, zx, Nx))) return Xx;
              continue
            }
            if (xx * Cx * sx < hx) {
              if (void 0 !== (Xx = fx.scanBipartite(xx, Ix, Ex, Lx, lx, yx, Wx, ix, Ux, kx, zx, Nx))) return Xx;
              continue
            }
          }
          var xE = Zx(xx, Ix, lx, yx, Wx, ix, ex, mx);
          if (lx < xE)
            if (xx * (xE - lx) < px) {
              if (void 0 !== (Xx = ox(xx, Ix + 1, Ex, lx, xE, Wx, ix, Ux, kx, zx, Nx))) return Xx
            } else if (Ix === xx - 2) {
            if (void 0 !== (Xx = Lx ? fx.sweepBipartite(xx, Ex, Ux, kx, zx, Nx, lx, xE, Wx, ix) : fx.sweepBipartite(xx, Ex, lx, xE, Wx, ix, Ux, kx, zx, Nx))) return Xx
          } else Ax(qx++, Ix + 1, lx, xE, Ux, kx, Lx, -1 / 0, 1 / 0), Ax(qx++, Ix + 1, Ux, kx, lx, xE, 1 ^ Lx, -1 / 0, 1 / 0);
          if (xE < yx) {
            var EE = cx(xx, Ix, Ux, kx, zx, Nx),
              HE = zx[gx * EE + Ix],
              KE = jx(xx, Ix, EE, kx, zx, Nx, HE);
            if (KE < kx && Ax(qx++, Ix, xE, yx, KE, kx, (4 | Lx) + (Ox ? 16 : 0), HE, mx), Ux < EE && Ax(qx++, Ix, xE, yx, Ux, EE, (2 | Lx) + (Ox ? 16 : 0), ex, HE), EE + 1 === KE) {
              if (void 0 !== (Xx = Ox ? Qx(xx, Ix, Ex, xE, yx, Wx, ix, EE, zx, Nx[EE]) : bx(xx, Ix, Ex, Lx, xE, yx, Wx, ix, EE, zx, Nx[EE]))) return Xx
            } else if (EE < KE) {
              var rE;
              if (Ox) {
                if (xE < (rE = dx(xx, Ix, xE, yx, Wx, ix, HE))) {
                  var vE = jx(xx, Ix, xE, rE, Wx, ix, HE);
                  if (Ix === xx - 2) {
                    if (xE < vE && void 0 !== (Xx = fx.sweepComplete(xx, Ex, xE, vE, Wx, ix, EE, KE, zx, Nx))) return Xx;
                    if (vE < rE && void 0 !== (Xx = fx.sweepBipartite(xx, Ex, vE, rE, Wx, ix, EE, KE, zx, Nx))) return Xx
                  } else xE < vE && Ax(qx++, Ix + 1, xE, vE, EE, KE, 16, -1 / 0, 1 / 0), vE < rE && (Ax(qx++, Ix + 1, vE, rE, EE, KE, 0, -1 / 0, 1 / 0), Ax(qx++, Ix + 1, EE, KE, vE, rE, 1, -1 / 0, 1 / 0))
                }
              } else xE < (rE = Lx ? Gx(xx, Ix, xE, yx, Wx, ix, HE) : dx(xx, Ix, xE, yx, Wx, ix, HE)) && (Ix === xx - 2 ? Xx = Lx ? fx.sweepBipartite(xx, Ex, EE, KE, zx, Nx, xE, rE, Wx, ix) : fx.sweepBipartite(xx, Ex, xE, rE, Wx, ix, EE, KE, zx, Nx) : (Ax(qx++, Ix + 1, xE, rE, EE, KE, Lx, -1 / 0, 1 / 0), Ax(qx++, Ix + 1, EE, KE, xE, rE, 1 ^ Lx, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Kx = Hx(43367),
      rx = Hx(43369),
      vx = Hx(43411),
      Bx = vx.partial,
      ox = vx.full,
      fx = Hx(43392),
      cx = Hx(43417),
      Tx = Hx(43422),
      px = 128,
      hx = 1 << 22,
      Px = 1 << 22,
      Zx = Tx("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      jx = Tx("lo===p0", ["p0"]),
      Yx = Tx("lo<p0", ["p0"]),
      Sx = Tx("hi<=p0", ["p0"]),
      dx = Tx("lo<=p0&&p0<=hi", ["p0"]),
      Gx = Tx("lo<p0&&p0<=hi", ["p0"]),
      ux = 6,
      ax = 2,
      Rx = Kx.mallocInt32(1024),
      tx = Kx.mallocDouble(1024);

    function Ax(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
      var cx = ux * xx;
      Rx[cx] = Ex, Rx[cx + 1] = Hx, Rx[cx + 2] = Kx, Rx[cx + 3] = rx, Rx[cx + 4] = vx, Rx[cx + 5] = Bx;
      var Tx = ax * xx;
      tx[Tx] = ox, tx[Tx + 1] = fx
    }

    function bx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx) {
      var px = 2 * xx,
        hx = fx * px,
        Px = cx[hx + Ex];
      xx: for (var Zx = rx, jx = rx * px; Zx < vx; ++Zx, jx += px) {
        var Yx = Bx[jx + Ex],
          Sx = Bx[jx + Ex + xx];
        if (!(Px < Yx || Sx < Px) && (!Kx || Px !== Yx)) {
          for (var dx, Gx = ox[Zx], ux = Ex + 1; ux < xx; ++ux) {
            Yx = Bx[jx + ux], Sx = Bx[jx + ux + xx];
            var ax = cx[hx + ux],
              Rx = cx[hx + ux + xx];
            if (Sx < ax || Rx < Yx) continue xx
          }
          if (void 0 !== (dx = Kx ? Hx(Tx, Gx) : Hx(Gx, Tx))) return dx
        }
      }
    }

    function Qx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx) {
      var Tx = 2 * xx,
        px = ox * Tx,
        hx = fx[px + Ex];
      xx: for (var Px = Kx, Zx = Kx * Tx; Px < rx; ++Px, Zx += Tx) {
        var jx = Bx[Px];
        if (jx !== cx) {
          var Yx = vx[Zx + Ex],
            Sx = vx[Zx + Ex + xx];
          if (!(hx < Yx || Sx < hx)) {
            for (var dx = Ex + 1; dx < xx; ++dx) {
              Yx = vx[Zx + dx], Sx = vx[Zx + dx + xx];
              var Gx = fx[px + dx],
                ux = fx[px + dx + xx];
              if (Sx < Gx || ux < Yx) continue xx
            }
            var ax = Hx(jx, cx);
            if (void 0 !== ax) return ax
          }
        }
      }
    }
  },
  43417: (xx, Ex, Hx) => {
    xx.exports = function(xx, Ex, Hx, Bx, ox, fx) {
      if (Bx <= Hx + 1) return Hx;
      var cx = Hx,
        Tx = Bx,
        px = Bx + Hx >>> 1,
        hx = 2 * xx,
        Px = px,
        Zx = ox[hx * px + Ex];
      for (; cx < Tx;) {
        if (Tx - cx < rx) {
          vx(xx, Ex, cx, Tx, ox, fx), Zx = ox[hx * px + Ex];
          break
        }
        var jx = Tx - cx,
          Yx = Math.random() * jx + cx | 0,
          Sx = ox[hx * Yx + Ex],
          dx = Math.random() * jx + cx | 0,
          Gx = ox[hx * dx + Ex],
          ux = Math.random() * jx + cx | 0,
          ax = ox[hx * ux + Ex];
        Sx <= Gx ? ax >= Gx ? (Px = dx, Zx = Gx) : Sx >= ax ? (Px = Yx, Zx = Sx) : (Px = ux, Zx = ax) : Gx >= ax ? (Px = dx, Zx = Gx) : ax >= Sx ? (Px = Yx, Zx = Sx) : (Px = ux, Zx = ax);
        for (var Rx = hx * (Tx - 1), tx = hx * Px, Ax = 0; Ax < hx; ++Ax, ++Rx, ++tx) {
          var bx = ox[Rx];
          ox[Rx] = ox[tx], ox[tx] = bx
        }
        var Qx = fx[Tx - 1];
        fx[Tx - 1] = fx[Px], fx[Px] = Qx;
        for (Rx = hx * (Tx - 1), tx = hx * (Px = Kx(xx, Ex, cx, Tx - 1, ox, fx, Zx)), Ax = 0; Ax < hx; ++Ax, ++Rx, ++tx) {
          bx = ox[Rx];
          ox[Rx] = ox[tx], ox[tx] = bx
        }
        Qx = fx[Tx - 1];
        if (fx[Tx - 1] = fx[Px], fx[Px] = Qx, px < Px) {
          for (Tx = Px - 1; cx < Tx && ox[hx * (Tx - 1) + Ex] === Zx;) Tx -= 1;
          Tx += 1
        } else {
          if (!(Px < px)) break;
          for (cx = Px + 1; cx < Tx && ox[hx * cx + Ex] === Zx;) cx += 1
        }
      }
      return Kx(xx, Ex, Hx, px, ox, fx, ox[hx * px + Ex])
    };
    var Kx = Hx(43422)("lo<p0", ["p0"]),
      rx = 8;

    function vx(xx, Ex, Hx, Kx, rx, vx) {
      for (var Bx = 2 * xx, ox = Bx * (Hx + 1) + Ex, fx = Hx + 1; fx < Kx; ++fx, ox += Bx)
        for (var cx = rx[ox], Tx = fx, px = Bx * (fx - 1); Tx > Hx && rx[px + Ex] > cx; --Tx, px -= Bx) {
          for (var hx = px, Px = px + Bx, Zx = 0; Zx < Bx; ++Zx, ++hx, ++Px) {
            var jx = rx[hx];
            rx[hx] = rx[Px], rx[Px] = jx
          }
          var Yx = vx[Tx];
          vx[Tx] = vx[Tx - 1], vx[Tx - 1] = Yx
        }
    }
  },
  43422: xx => {
    xx.exports = function(xx, Hx) {
      var Kx = "abcdef".split("").concat(Hx),
        rx = [];
      xx.indexOf("lo") >= 0 && rx.push("lo=e[k+n]");
      xx.indexOf("hi") >= 0 && rx.push("hi=e[k+o]");
      return Kx.push(Ex.replace("_", rx.join()).replace("$", xx)), Function.apply(void 0, Kx)
    };
    var Ex = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  43396: xx => {
    xx.exports = function(xx, Kx) {
      Kx <= 4 * Ex ? Hx(0, Kx - 1, xx) : cx(0, Kx - 1, xx)
    };
    var Ex = 32;

    function Hx(xx, Ex, Hx) {
      for (var Kx = 2 * (xx + 1), rx = xx + 1; rx <= Ex; ++rx) {
        for (var vx = Hx[Kx++], Bx = Hx[Kx++], ox = rx, fx = Kx - 2; ox-- > xx;) {
          var cx = Hx[fx - 2],
            Tx = Hx[fx - 1];
          if (cx < vx) break;
          if (cx === vx && Tx < Bx) break;
          Hx[fx] = cx, Hx[fx + 1] = Tx, fx -= 2
        }
        Hx[fx] = vx, Hx[fx + 1] = Bx
      }
    }

    function Kx(xx, Ex, Hx) {
      Ex *= 2;
      var Kx = Hx[xx *= 2],
        rx = Hx[xx + 1];
      Hx[xx] = Hx[Ex], Hx[xx + 1] = Hx[Ex + 1], Hx[Ex] = Kx, Hx[Ex + 1] = rx
    }

    function rx(xx, Ex, Hx) {
      Ex *= 2, Hx[xx *= 2] = Hx[Ex], Hx[xx + 1] = Hx[Ex + 1]
    }

    function vx(xx, Ex, Hx, Kx) {
      Ex *= 2, Hx *= 2;
      var rx = Kx[xx *= 2],
        vx = Kx[xx + 1];
      Kx[xx] = Kx[Ex], Kx[xx + 1] = Kx[Ex + 1], Kx[Ex] = Kx[Hx], Kx[Ex + 1] = Kx[Hx + 1], Kx[Hx] = rx, Kx[Hx + 1] = vx
    }

    function Bx(xx, Ex, Hx, Kx, rx) {
      Ex *= 2, rx[xx *= 2] = rx[Ex], rx[Ex] = Hx, rx[xx + 1] = rx[Ex + 1], rx[Ex + 1] = Kx
    }

    function ox(xx, Ex, Hx) {
      Ex *= 2;
      var Kx = Hx[xx *= 2],
        rx = Hx[Ex];
      return !(Kx < rx) && (Kx !== rx || Hx[xx + 1] > Hx[Ex + 1])
    }

    function fx(xx, Ex, Hx, Kx) {
      var rx = Kx[xx *= 2];
      return rx < Ex || rx === Ex && Kx[xx + 1] < Hx
    }

    function cx(xx, Tx, px) {
      var hx = (Tx - xx + 1) / 6 | 0,
        Px = xx + hx,
        Zx = Tx - hx,
        jx = xx + Tx >> 1,
        Yx = jx - hx,
        Sx = jx + hx,
        dx = Px,
        Gx = Yx,
        ux = jx,
        ax = Sx,
        Rx = Zx,
        tx = xx + 1,
        Ax = Tx - 1,
        bx = 0;
      ox(dx, Gx, px) && (bx = dx, dx = Gx, Gx = bx), ox(ax, Rx, px) && (bx = ax, ax = Rx, Rx = bx), ox(dx, ux, px) && (bx = dx, dx = ux, ux = bx), ox(Gx, ux, px) && (bx = Gx, Gx = ux, ux = bx), ox(dx, ax, px) && (bx = dx, dx = ax, ax = bx), ox(ux, ax, px) && (bx = ux, ux = ax, ax = bx), ox(Gx, Rx, px) && (bx = Gx, Gx = Rx, Rx = bx), ox(Gx, ux, px) && (bx = Gx, Gx = ux, ux = bx), ox(ax, Rx, px) && (bx = ax, ax = Rx, Rx = bx);
      for (var Qx = px[2 * Gx], nx = px[2 * Gx + 1], wx = px[2 * ax], Dx = px[2 * ax + 1], Fx = 2 * dx, Xx = 2 * ux, qx = 2 * Rx, gx = 2 * Px, Vx = 2 * jx, Ix = 2 * Zx, lx = 0; lx < 2; ++lx) {
        var yx = px[Fx + lx],
          Ux = px[Xx + lx],
          kx = px[qx + lx];
        px[gx + lx] = yx, px[Vx + lx] = Ux, px[Ix + lx] = kx
      }
      rx(Yx, xx, px), rx(Sx, Tx, px);
      for (var Mx = tx; Mx <= Ax; ++Mx)
        if (fx(Mx, Qx, nx, px)) Mx !== tx && Kx(Mx, tx, px), ++tx;
        else if (!fx(Mx, wx, Dx, px))
        for (;;) {
          if (fx(Ax, wx, Dx, px)) {
            fx(Ax, Qx, nx, px) ? (vx(Mx, tx, Ax, px), ++tx, --Ax) : (Kx(Mx, Ax, px), --Ax);
            break
          }
          if (--Ax < Mx) break
        }
      Bx(xx, tx - 1, Qx, nx, px), Bx(Tx, Ax + 1, wx, Dx, px), tx - 2 - xx <= Ex ? Hx(xx, tx - 2, px) : cx(xx, tx - 2, px), Tx - (Ax + 2) <= Ex ? Hx(Ax + 2, Tx, px) : cx(Ax + 2, Tx, px), Ax - tx <= Ex ? Hx(tx, Ax, px) : cx(tx, Ax, px)
    }
  },
  43392: (xx, Ex, Hx) => {
    xx.exports = {
      init: function(xx) {
        var Ex = rx.nextPow2(xx);
        fx.length < Ex && (Kx.free(fx), fx = Kx.mallocInt32(Ex));
        cx.length < Ex && (Kx.free(cx), cx = Kx.mallocInt32(Ex));
        Tx.length < Ex && (Kx.free(Tx), Tx = Kx.mallocInt32(Ex));
        px.length < Ex && (Kx.free(px), px = Kx.mallocInt32(Ex));
        hx.length < Ex && (Kx.free(hx), hx = Kx.mallocInt32(Ex));
        Px.length < Ex && (Kx.free(Px), Px = Kx.mallocInt32(Ex));
        var Hx = 8 * Ex;
        Zx.length < Hx && (Kx.free(Zx), Zx = Kx.mallocDouble(Hx))
      },
      sweepBipartite: function(xx, Ex, Hx, Kx, rx, ox, hx, Px, Sx, dx) {
        for (var Gx = 0, ux = 2 * xx, ax = xx - 1, Rx = ux - 1, tx = Hx; tx < Kx; ++tx) {
          var Ax = ox[tx],
            bx = ux * tx;
          Zx[Gx++] = rx[bx + ax], Zx[Gx++] = -(Ax + 1), Zx[Gx++] = rx[bx + Rx], Zx[Gx++] = Ax
        }
        for (tx = hx; tx < Px; ++tx) {
          Ax = dx[tx] + Bx;
          var Qx = ux * tx;
          Zx[Gx++] = Sx[Qx + ax], Zx[Gx++] = -Ax, Zx[Gx++] = Sx[Qx + Rx], Zx[Gx++] = Ax
        }
        var nx = Gx >>> 1;
        vx(Zx, nx);
        var wx = 0,
          Dx = 0;
        for (tx = 0; tx < nx; ++tx) {
          var Fx = 0 | Zx[2 * tx + 1];
          if (Fx >= Bx) jx(Tx, px, Dx--, Fx = Fx - Bx | 0);
          else if (Fx >= 0) jx(fx, cx, wx--, Fx);
          else if (Fx <= -Bx) {
            Fx = -Fx - Bx | 0;
            for (var Xx = 0; Xx < wx; ++Xx) {
              if (void 0 !== (qx = Ex(fx[Xx], Fx))) return qx
            }
            Yx(Tx, px, Dx++, Fx)
          } else {
            Fx = -Fx - 1 | 0;
            for (Xx = 0; Xx < Dx; ++Xx) {
              var qx;
              if (void 0 !== (qx = Ex(Fx, Tx[Xx]))) return qx
            }
            Yx(fx, cx, wx++, Fx)
          }
        }
      },
      sweepComplete: function(xx, Ex, Hx, Kx, rx, Bx, ox, Sx, dx, Gx) {
        for (var ux = 0, ax = 2 * xx, Rx = xx - 1, tx = ax - 1, Ax = Hx; Ax < Kx; ++Ax) {
          var bx = Bx[Ax] + 1 << 1,
            Qx = ax * Ax;
          Zx[ux++] = rx[Qx + Rx], Zx[ux++] = -bx, Zx[ux++] = rx[Qx + tx], Zx[ux++] = bx
        }
        for (Ax = ox; Ax < Sx; ++Ax) {
          bx = Gx[Ax] + 1 << 1;
          var nx = ax * Ax;
          Zx[ux++] = dx[nx + Rx], Zx[ux++] = 1 | -bx, Zx[ux++] = dx[nx + tx], Zx[ux++] = 1 | bx
        }
        var wx = ux >>> 1;
        vx(Zx, wx);
        var Dx = 0,
          Fx = 0,
          Xx = 0;
        for (Ax = 0; Ax < wx; ++Ax) {
          var qx = 0 | Zx[2 * Ax + 1],
            gx = 1 & qx;
          if (Ax < wx - 1 && qx >> 1 === Zx[2 * Ax + 3] >> 1 && (gx = 2, Ax += 1), qx < 0) {
            for (var Vx = -(qx >> 1) - 1, Ix = 0; Ix < Xx; ++Ix) {
              if (void 0 !== (lx = Ex(hx[Ix], Vx))) return lx
            }
            if (0 !== gx)
              for (Ix = 0; Ix < Dx; ++Ix) {
                if (void 0 !== (lx = Ex(fx[Ix], Vx))) return lx
              }
            if (1 !== gx)
              for (Ix = 0; Ix < Fx; ++Ix) {
                var lx;
                if (void 0 !== (lx = Ex(Tx[Ix], Vx))) return lx
              }
            0 === gx ? Yx(fx, cx, Dx++, Vx) : 1 === gx ? Yx(Tx, px, Fx++, Vx) : 2 === gx && Yx(hx, Px, Xx++, Vx)
          } else {
            Vx = (qx >> 1) - 1;
            0 === gx ? jx(fx, cx, Dx--, Vx) : 1 === gx ? jx(Tx, px, Fx--, Vx) : 2 === gx && jx(hx, Px, Xx--, Vx)
          }
        }
      },
      scanBipartite: function(xx, Ex, Hx, Kx, rx, ox, Tx, px, hx, Px, Sx, dx) {
        var Gx = 0,
          ux = 2 * xx,
          ax = Ex,
          Rx = Ex + xx,
          tx = 1,
          Ax = 1;
        Kx ? Ax = Bx : tx = Bx;
        for (var bx = rx; bx < ox; ++bx) {
          var Qx = bx + tx,
            nx = ux * bx;
          Zx[Gx++] = Tx[nx + ax], Zx[Gx++] = -Qx, Zx[Gx++] = Tx[nx + Rx], Zx[Gx++] = Qx
        }
        for (bx = hx; bx < Px; ++bx) {
          Qx = bx + Ax;
          var wx = ux * bx;
          Zx[Gx++] = Sx[wx + ax], Zx[Gx++] = -Qx
        }
        var Dx = Gx >>> 1;
        vx(Zx, Dx);
        var Fx = 0;
        for (bx = 0; bx < Dx; ++bx) {
          var Xx = 0 | Zx[2 * bx + 1];
          if (Xx < 0) {
            var qx = !1;
            if ((Qx = -Xx) >= Bx ? (qx = !Kx, Qx -= Bx) : (qx = !!Kx, Qx -= 1), qx) Yx(fx, cx, Fx++, Qx);
            else {
              var gx = dx[Qx],
                Vx = ux * Qx,
                Ix = Sx[Vx + Ex + 1],
                lx = Sx[Vx + Ex + 1 + xx];
              xx: for (var yx = 0; yx < Fx; ++yx) {
                var Ux = fx[yx],
                  kx = ux * Ux;
                if (!(lx < Tx[kx + Ex + 1] || Tx[kx + Ex + 1 + xx] < Ix)) {
                  for (var Mx = Ex + 2; Mx < xx; ++Mx)
                    if (Sx[Vx + Mx + xx] < Tx[kx + Mx] || Tx[kx + Mx + xx] < Sx[Vx + Mx]) continue xx;
                  var Jx, ex = px[Ux];
                  if (void 0 !== (Jx = Kx ? Hx(gx, ex) : Hx(ex, gx))) return Jx
                }
              }
            }
          } else jx(fx, cx, Fx--, Xx - tx)
        }
      },
      scanComplete: function(xx, Ex, Hx, Kx, rx, ox, cx, Tx, px, hx, Px) {
        for (var jx = 0, Yx = 2 * xx, Sx = Ex, dx = Ex + xx, Gx = Kx; Gx < rx; ++Gx) {
          var ux = Gx + Bx,
            ax = Yx * Gx;
          Zx[jx++] = ox[ax + Sx], Zx[jx++] = -ux, Zx[jx++] = ox[ax + dx], Zx[jx++] = ux
        }
        for (Gx = Tx; Gx < px; ++Gx) {
          ux = Gx + 1;
          var Rx = Yx * Gx;
          Zx[jx++] = hx[Rx + Sx], Zx[jx++] = -ux
        }
        var tx = jx >>> 1;
        vx(Zx, tx);
        var Ax = 0;
        for (Gx = 0; Gx < tx; ++Gx) {
          var bx = 0 | Zx[2 * Gx + 1];
          if (bx < 0) {
            if ((ux = -bx) >= Bx) fx[Ax++] = ux - Bx;
            else {
              var Qx = Px[ux -= 1],
                nx = Yx * ux,
                wx = hx[nx + Ex + 1],
                Dx = hx[nx + Ex + 1 + xx];
              xx: for (var Fx = 0; Fx < Ax; ++Fx) {
                var Xx = fx[Fx],
                  qx = cx[Xx];
                if (qx === Qx) break;
                var gx = Yx * Xx;
                if (!(Dx < ox[gx + Ex + 1] || ox[gx + Ex + 1 + xx] < wx)) {
                  for (var Vx = Ex + 2; Vx < xx; ++Vx)
                    if (hx[nx + Vx + xx] < ox[gx + Vx] || ox[gx + Vx + xx] < hx[nx + Vx]) continue xx;
                  var Ix = Hx(qx, Qx);
                  if (void 0 !== Ix) return Ix
                }
              }
            }
          } else {
            for (ux = bx - Bx, Fx = Ax - 1; Fx >= 0; --Fx)
              if (fx[Fx] === ux) {
                for (Vx = Fx + 1; Vx < Ax; ++Vx) fx[Vx - 1] = fx[Vx];
                break
              }-- Ax
          }
        }
      }
    };
    var Kx = Hx(43367),
      rx = Hx(43369),
      vx = Hx(43396),
      Bx = 1 << 28,
      ox = 1024,
      fx = Kx.mallocInt32(ox),
      cx = Kx.mallocInt32(ox),
      Tx = Kx.mallocInt32(ox),
      px = Kx.mallocInt32(ox),
      hx = Kx.mallocInt32(ox),
      Px = Kx.mallocInt32(ox),
      Zx = Kx.mallocDouble(8192);

    function jx(xx, Ex, Hx, Kx) {
      var rx = Ex[Kx],
        vx = xx[Hx - 1];
      xx[rx] = vx, Ex[vx] = rx
    }

    function Yx(xx, Ex, Hx, Kx) {
      xx[Hx] = Kx, Ex[Kx] = Hx
    }
  },
  43376: xx => {
    function Ex(xx, Hx, Kx) {
      var rx = 0 | xx[Kx];
      if (rx <= 0) return [];
      var vx, Bx = new Array(rx);
      if (Kx === xx.length - 1)
        for (vx = 0; vx < rx; ++vx) Bx[vx] = Hx;
      else
        for (vx = 0; vx < rx; ++vx) Bx[vx] = Ex(xx, Hx, Kx + 1);
      return Bx
    }
    xx.exports = function(xx, Hx) {
      switch ("undefined" === typeof Hx && (Hx = 0), typeof xx) {
        case "number":
          if (xx > 0) return function(xx, Ex) {
            var Hx, Kx;
            for (Hx = new Array(xx), Kx = 0; Kx < xx; ++Kx) Hx[Kx] = Ex;
            return Hx
          }(0 | xx, Hx);
          break;
        case "object":
          if ("number" === typeof xx.length) return Ex(xx, Hx, 0)
      }
      return []
    }
  },
  43321: (xx, Ex, Hx) => {
    xx.exports = function() {
      var xx = this;
      this.components = {}, this.comps = this.components;
      var Ex = this.components,
        Hx = 1,
        rx = {},
        vx = [],
        Bx = [],
        ox = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function fx(xx, Hx) {
        var Kx = Ex[Hx],
          vx = rx[Hx],
          Bx = vx.hash[xx];
        Bx && (vx.remove(xx), Kx.pI && (Kx.multi ? (Bx.forEach((Ex => {
          Ex && Kx.pI(xx, Ex)
        })), Bx.length = 0) : Kx.pI(xx, Bx)), ox.removals.push(vx), cx())
      }

      function cx() {
        ox.timeout || (ox.timeout = !0, setTimeout(Tx, 1))
      }

      function Tx() {
        ox.timeout = !1, px()
      }

      function px() {
        ox.multiComps.length && function(xx) {
          for (var Ex = 0; Ex < xx.length; Ex++) {
            var {
              entID: Hx,
              data: Kx
            } = xx[Ex], rx = Kx.hash[Hx];
            if (rx) {
              for (var vx = 0; vx < rx.length; vx++) rx[vx] || (rx.splice(vx, 1), vx--);
              0 === rx.length && (Kx.remove(Hx), ox.removals.push(Kx))
            }
          }
          xx.length = 0
        }(ox.multiComps), ox.removals.length && function(xx) {
          for (var Ex = 0; Ex < xx.length; Ex++) {
            xx[Ex].flush()
          }
          xx.length = 0
        }(ox.removals)
      }
      this.sKx = rx, this._systems = vx, this._renderSystems = Bx, this.Erx = function(Ex) {
        var Kx = Hx++;
        return Array.isArray(Ex) && Ex.forEach((Ex => xx.T_(Kx, Ex))), Kx
      }, this.deleteEntity = function(Ex) {
        return Object.keys(rx).forEach((xx => {
          rx[xx].hash[Ex] && fx(Ex, xx)
        })), xx
      }, this.xrx = function(xx) {
        if (!xx) throw new Error("Missing component definition");
        var Hx = xx.name;
        if (!Hx) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof Hx) throw new Error("Component name must be a string.");
        if ("" === Hx) throw new Error("Component name must be a non-empty string.");
        if (rx[Hx]) throw new Error(`Component ${Hx} already exists.`);
        var ox = {};
        return ox.name = Hx, ox.multi = !!xx.multi, ox.order = isNaN(xx.order) ? 99 : xx.order, ox.stateConstructor = xx.stateConstructor || null, ox.state = xx.state || {}, ox.qD = xx.qD || null, ox.pI = xx.pI || null, ox.system = xx.system || null, ox.lF = xx.lF || null, Ex[Hx] = ox, rx[Hx] = new Kx, rx[Hx]._pendingMultiCleanup = !1, rx[Hx]._multiCleanupIDs = ox.multi ? [] : null, ox.system && (vx.push(Hx), vx.sort(((xx, Hx) => Ex[xx].order - Ex[Hx].order))), ox.lF && (Bx.push(Hx), Bx.sort(((xx, Hx) => Ex[xx].order - Ex[Hx].order))), Hx
      }, this.overwriteComponent = function(xx, Hx) {
        var Kx = Ex[xx];
        if (!Kx) throw new Error(`Unknown component: ${xx}`);
        if (!Hx) throw new Error("Missing component definition");
        if (Kx.name !== Hx.name) throw new Error("Overwriting component must use the same name property.");
        var ox = {};
        ox.name = xx, ox.multi = !!Hx.multi, ox.order = isNaN(Hx.order) ? 99 : Hx.order, ox.state = Hx.state || {}, ox.qD = Hx.qD || null, ox.pI = Hx.pI || null, ox.system = Hx.system || null, ox.lF = Hx.lF || null, Ex[xx] = ox, rx[xx]._pendingMultiCleanup = !1, rx[xx]._multiCleanupIDs = ox.multi ? [] : null;
        var fx = vx.indexOf(xx);
        ox.system && fx < 0 && vx.push(xx), !ox.system && fx >= 0 && vx.splice(fx, 1), vx.sort(((xx, Hx) => Ex[xx].order - Ex[Hx].order));
        var cx = Bx.indexOf(xx);
        ox.lF && cx < 0 && Bx.push(xx), !ox.lF && cx >= 0 && Bx.splice(cx, 1), Bx.sort(((xx, Hx) => Ex[xx].order - Ex[Hx].order));
        var Tx = ox.state;
        return this.Krx(xx).forEach((xx => {
          for (var Ex in Tx) Ex in xx || (xx[Ex] = Tx[Ex]);
          ox.qD && ox.qD(xx.rrx, xx)
        })), xx
      }, this.deleteComponent = function(Hx) {
        var Kx = rx[Hx];
        if (!Kx) throw new Error(`Unknown component: ${Hx}`);
        Kx.flush(), Kx.list.forEach((xx => {
          xx && fx(xx.rrx || xx[0].rrx, Hx)
        }));
        var ox = vx.indexOf(Hx),
          cx = Bx.indexOf(Hx);
        return ox > -1 && vx.splice(ox, 1), cx > -1 && Bx.splice(cx, 1), rx[Hx].dispose(), delete rx[Hx], delete Ex[Hx], xx
      }, this.T_ = function(xx, Hx, Kx) {
        var vx, Bx = Ex[Hx],
          ox = rx[Hx];
        if (!ox) throw new Error(`Unknown component: ${Hx}.`);
        if (ox.hash[xx] && !Bx.multi) throw new Error(`Entity ${xx} already has component: ${Hx}.`);
        if (Bx.stateConstructor) {
          if (!(vx = new Bx.stateConstructor).hasOwnProperty("rrx")) throw new Error(`Component ${Bx.name} stateConstructor type does not have property __id`);
          Object.assign(vx, Bx.state, Kx)
        } else vx = {
          rrx: xx,
          ...Bx.state,
          ...Kx
        };
        if (vx.rrx = xx, Bx.multi) {
          var fx = ox.hash[xx];
          fx || (fx = [], ox.add(xx, fx)), fx.push(vx)
        } else ox.add(xx, vx);
        return Bx.qD && Bx.qD(xx, vx), this
      }, this.vrx = function(xx, Ex) {
        var Hx = rx[Ex];
        if (!Hx) throw new Error(`Unknown component: ${Ex}.`);
        return !!Hx.hash[xx]
      }, this.Hrx = function(Ex, Hx) {
        if (!rx[Hx]) throw new Error(`Unknown component: ${Hx}.`);
        return fx(Ex, Hx), xx
      }, this.getState = function(xx, Ex) {
        var Hx = rx[Ex];
        if (!Hx) throw new Error(`Unknown component: ${Ex}.`);
        return Hx.hash[xx]
      }, this.Krx = function(xx) {
        var Ex = rx[xx];
        if (!Ex) throw new Error(`Unknown component: ${xx}.`);
        return px(), Ex.list
      }, this.Brx = function(xx) {
        if (!rx[xx]) throw new Error(`Unknown component: ${xx}.`);
        var Ex = rx[xx].hash;
        return xx => Ex[xx]
      }, this.orx = function(xx) {
        if (!rx[xx]) throw new Error(`Unknown component: ${xx}.`);
        var Ex = rx[xx].hash;
        return xx => !!Ex[xx]
      }, this.zp = function(Hx) {
        px();
        for (var Kx = 0; Kx < vx.length; Kx++) {
          var Bx = vx[Kx],
            ox = Ex[Bx],
            fx = rx[Bx];
          ox.system(Hx, fx.list), px()
        }
        return xx
      }, this.render = function(Hx) {
        px();
        for (var Kx = 0; Kx < Bx.length; Kx++) {
          var vx = Bx[Kx],
            ox = Ex[vx],
            fx = rx[vx];
          ox.lF(Hx, fx.list), px()
        }
        return xx
      }, this.removeMultiComponent = function(Hx, Kx, vx) {
        var Bx = Ex[Kx],
          fx = rx[Kx];
        if (!fx) throw new Error(`Unknown component: ${Kx}.`);
        if (!Bx.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(xx, Ex, Hx, Kx) {
          var rx = Hx.hash[xx];
          if (rx) {
            var vx = rx[Kx];
            vx && (rx[Kx] = null, Ex.pI && Ex.pI(xx, vx), ox.multiComps.push({
              entID: xx,
              data: Hx
            }), cx())
          }
        }(Hx, Bx, fx, vx), xx
      }
    };
    var Kx = Hx(43330)
  },
  43330: xx => {
    function Ex(xx, Ex) {
      var Hx = xx._map[Ex];
      if (delete xx.hash[Ex], delete xx._map[Ex], Hx === xx.list.length - 1) xx.list.pop(), xx._idList.pop();
      else {
        var Kx = xx.list.pop();
        xx.list[Hx] = Kx;
        var rx = xx._idList.pop();
        xx._idList[Hx] = rx, xx._map[rx] = Hx
      }
    }
    xx.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(xx, Ex) {
        if ("number" === typeof this._map[xx]) {
          var Hx = this._map[xx];
          this.hash[xx] = Ex, this.list[Hx] = Ex, this._idList[Hx] = xx
        } else this._map[xx] = this.list.length, this.hash[xx] = Ex, this.list.push(Ex), this._idList.push(xx)
      }
      remove(xx) {
        var Ex = this._map[xx];
        this.hash[xx] = null, this.list[Ex] = null, this._pendingRemovals.push(xx)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var xx = 0; xx < this._pendingRemovals.length; xx++) {
          var Hx = this._pendingRemovals[xx];
          null === this.hash[Hx] && Ex(this, Hx)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  43265: xx => {
    xx.exports = function(xx) {
      for (var Ex = new Array(xx), Hx = 0; Hx < xx; ++Hx) Ex[Hx] = Hx;
      return Ex
    }
  },
  43269: xx => {
    function Ex(xx) {
      return !!xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
    }
    xx.exports = function(xx) {
      return null != xx && (Ex(xx) || function(xx) {
        return "function" === typeof xx.readFloatLE && "function" === typeof xx.slice && Ex(xx.slice(0, 0))
      }(xx) || !!xx._isBuffer)
    }
  },
  43474: (xx, Ex, Hx) => {
    xx = Hx.nmd(xx);
    var Kx = "__lodash_hash_undefined__",
      rx = 9007199254740991,
      vx = "[object Arguments]",
      Bx = "[object Boolean]",
      ox = "[object Date]",
      fx = "[object Function]",
      cx = "[object GeneratorFunction]",
      Tx = "[object Map]",
      px = "[object Number]",
      hx = "[object Object]",
      Px = "[object Promise]",
      Zx = "[object RegExp]",
      jx = "[object Set]",
      Yx = "[object String]",
      Sx = "[object Symbol]",
      dx = "[object WeakMap]",
      Gx = "[object ArrayBuffer]",
      ux = "[object DataView]",
      ax = "[object Float32Array]",
      Rx = "[object Float64Array]",
      tx = "[object Int8Array]",
      Ax = "[object Int16Array]",
      bx = "[object Int32Array]",
      Qx = "[object Uint8Array]",
      nx = "[object Uint8ClampedArray]",
      wx = "[object Uint16Array]",
      Dx = "[object Uint32Array]",
      Fx = /\w*$/,
      Xx = /^\[object .+?Constructor\]$/,
      qx = /^(?:0|[1-9]\d*)$/,
      gx = {};
    gx[vx] = gx["[object Array]"] = gx[Gx] = gx[ux] = gx[Bx] = gx[ox] = gx[ax] = gx[Rx] = gx[tx] = gx[Ax] = gx[bx] = gx[Tx] = gx[px] = gx[hx] = gx[Zx] = gx[jx] = gx[Yx] = gx[Sx] = gx[Qx] = gx[nx] = gx[wx] = gx[Dx] = !0, gx["[object Error]"] = gx[fx] = gx[dx] = !1;
    var Vx = "object" == typeof Hx.g && Hx.g && Hx.g.Object === Object && Hx.g,
      Ix = "object" == typeof self && self && self.Object === Object && self,
      lx = Vx || Ix || Function("return this")(),
      yx = Ex && !Ex.nodeType && Ex,
      Ux = yx && xx && !xx.nodeType && xx,
      kx = Ux && Ux.exports === yx;

    function Mx(xx, Ex) {
      return xx.set(Ex[0], Ex[1]), xx
    }

    function Jx(xx, Ex) {
      return xx.add(Ex), xx
    }

    function ex(xx, Ex, Hx, Kx) {
      var rx = -1,
        vx = xx ? xx.length : 0;
      for (Kx && vx && (Hx = xx[++rx]); ++rx < vx;) Hx = Ex(Hx, xx[rx], rx, xx);
      return Hx
    }

    function mx(xx) {
      var Ex = !1;
      if (null != xx && "function" != typeof xx.toString) try {
        Ex = !!(xx + "")
      } catch (Hx) {}
      return Ex
    }

    function Lx(xx) {
      var Ex = -1,
        Hx = Array(xx.size);
      return xx.forEach((function(xx, Kx) {
        Hx[++Ex] = [Kx, xx]
      })), Hx
    }

    function Ox(xx, Ex) {
      return function(Hx) {
        return xx(Ex(Hx))
      }
    }

    function Wx(xx) {
      var Ex = -1,
        Hx = Array(xx.size);
      return xx.forEach((function(xx) {
        Hx[++Ex] = xx
      })), Hx
    }
    var ix = Array.prototype,
      zx = Function.prototype,
      Nx = Object.prototype,
      Cx = lx["__core-js_shared__"],
      sx = function() {
        var xx = /[^.]+$/.exec(Cx && Cx.keys && Cx.keys.IE_PROTO || "");
        return xx ? "Symbol(src)_1." + xx : ""
      }(),
      xE = zx.toString,
      EE = Nx.hasOwnProperty,
      HE = Nx.toString,
      KE = RegExp("^" + xE.call(EE).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      rE = kx ? lx.Rp : void 0,
      vE = lx.Symbol,
      BE = lx.Uint8Array,
      oE = Ox(Object.getPrototypeOf, Object),
      fE = Object.create,
      cE = Nx.propertyIsEnumerable,
      TE = ix.splice,
      pE = Object.getOwnPropertySymbols,
      hE = rE ? rE.isBuffer : void 0,
      PE = Ox(Object.keys, Object),
      ZE = kE(lx, "DataView"),
      jE = kE(lx, "Map"),
      YE = kE(lx, "Promise"),
      SE = kE(lx, "Set"),
      dE = kE(lx, "WeakMap"),
      GE = kE(Object, "create"),
      uE = LE(ZE),
      aE = LE(jE),
      RE = LE(YE),
      tE = LE(SE),
      AE = LE(dE),
      bE = vE ? vE.prototype : void 0,
      QE = bE ? bE.valueOf : void 0;

    function nE(xx) {
      var Ex = -1,
        Hx = xx ? xx.length : 0;
      for (this.clear(); ++Ex < Hx;) {
        var Kx = xx[Ex];
        this.set(Kx[0], Kx[1])
      }
    }

    function wE(xx) {
      var Ex = -1,
        Hx = xx ? xx.length : 0;
      for (this.clear(); ++Ex < Hx;) {
        var Kx = xx[Ex];
        this.set(Kx[0], Kx[1])
      }
    }

    function DE(xx) {
      var Ex = -1,
        Hx = xx ? xx.length : 0;
      for (this.clear(); ++Ex < Hx;) {
        var Kx = xx[Ex];
        this.set(Kx[0], Kx[1])
      }
    }

    function FE(xx) {
      this.__data__ = new wE(xx)
    }

    function XE(xx, Ex) {
      var Hx = WE(xx) || function(xx) {
          return function(xx) {
            return function(xx) {
              return !!xx && "object" == typeof xx
            }(xx) && iE(xx)
          }(xx) && EE.call(xx, "callee") && (!cE.call(xx, "callee") || HE.call(xx) == vx)
        }(xx) ? function(xx, Ex) {
          for (var Hx = -1, Kx = Array(xx); ++Hx < xx;) Kx[Hx] = Ex(Hx);
          return Kx
        }(xx.length, String) : [],
        Kx = Hx.length,
        rx = !!Kx;
      for (var Bx in xx) !Ex && !EE.call(xx, Bx) || rx && ("length" == Bx || eE(Bx, Kx)) || Hx.push(Bx);
      return Hx
    }

    function qE(xx, Ex, Hx) {
      var Kx = xx[Ex];
      EE.call(xx, Ex) && OE(Kx, Hx) && (void 0 !== Hx || Ex in xx) || (xx[Ex] = Hx)
    }

    function gE(xx, Ex) {
      for (var Hx = xx.length; Hx--;)
        if (OE(xx[Hx][0], Ex)) return Hx;
      return -1
    }

    function VE(xx, Ex, Hx, Kx, rx, Px, dx) {
      var Xx;
      if (Kx && (Xx = Px ? Kx(xx, rx, Px, dx) : Kx(xx)), void 0 !== Xx) return Xx;
      if (!CE(xx)) return xx;
      var qx = WE(xx);
      if (qx) {
        if (Xx = function(xx) {
            var Ex = xx.length,
              Hx = xx.constructor(Ex);
            Ex && "string" == typeof xx[0] && EE.call(xx, "index") && (Hx.index = xx.index, Hx.input = xx.input);
            return Hx
          }(xx), !Ex) return function(xx, Ex) {
          var Hx = -1,
            Kx = xx.length;
          Ex || (Ex = Array(Kx));
          for (; ++Hx < Kx;) Ex[Hx] = xx[Hx];
          return Ex
        }(xx, Xx)
      } else {
        var Vx = JE(xx),
          Ix = Vx == fx || Vx == cx;
        if (zE(xx)) return function(xx, Ex) {
          if (Ex) return xx.slice();
          var Hx = new xx.constructor(xx.length);
          return xx.copy(Hx), Hx
        }(xx, Ex);
        if (Vx == hx || Vx == vx || Ix && !Px) {
          if (mx(xx)) return Px ? xx : {};
          if (Xx = function(xx) {
              return "function" != typeof xx.constructor || mE(xx) ? {} : (Ex = oE(xx), CE(Ex) ? fE(Ex) : {});
              var Ex
            }(Ix ? {} : xx), !Ex) return function(xx, Ex) {
            return yE(xx, ME(xx), Ex)
          }(xx, function(xx, Ex) {
            return xx && yE(Ex, sE(Ex), xx)
          }(Xx, xx))
        } else {
          if (!gx[Vx]) return Px ? xx : {};
          Xx = function(xx, Ex, Hx, Kx) {
            var rx = xx.constructor;
            switch (Ex) {
              case Gx:
                return lE(xx);
              case Bx:
              case ox:
                return new rx(+xx);
              case ux:
                return function(xx, Ex) {
                  var Hx = Ex ? lE(xx.buffer) : xx.buffer;
                  return new xx.constructor(Hx, xx.byteOffset, xx.byteLength)
                }(xx, Kx);
              case ax:
              case Rx:
              case tx:
              case Ax:
              case bx:
              case Qx:
              case nx:
              case wx:
              case Dx:
                return function(xx, Ex) {
                  var Hx = Ex ? lE(xx.buffer) : xx.buffer;
                  return new xx.constructor(Hx, xx.byteOffset, xx.length)
                }(xx, Kx);
              case Tx:
                return function(xx, Ex, Hx) {
                  var Kx = Ex ? Hx(Lx(xx), !0) : Lx(xx);
                  return ex(Kx, Mx, new xx.constructor)
                }(xx, Kx, Hx);
              case px:
              case Yx:
                return new rx(xx);
              case Zx:
                return function(xx) {
                  var Ex = new xx.constructor(xx.source, Fx.exec(xx));
                  return Ex.lastIndex = xx.lastIndex, Ex
                }(xx);
              case jx:
                return function(xx, Ex, Hx) {
                  var Kx = Ex ? Hx(Wx(xx), !0) : Wx(xx);
                  return ex(Kx, Jx, new xx.constructor)
                }(xx, Kx, Hx);
              case Sx:
                return vx = xx, QE ? Object(QE.call(vx)) : {}
            }
            var vx
          }(xx, Vx, VE, Ex)
        }
      }
      dx || (dx = new FE);
      var lx = dx.get(xx);
      if (lx) return lx;
      if (dx.set(xx, Xx), !qx) var yx = Hx ? function(xx) {
        return function(xx, Ex, Hx) {
          var Kx = Ex(xx);
          return WE(xx) ? Kx : function(xx, Ex) {
            for (var Hx = -1, Kx = Ex.length, rx = xx.length; ++Hx < Kx;) xx[rx + Hx] = Ex[Hx];
            return xx
          }(Kx, Hx(xx))
        }(xx, sE, ME)
      }(xx) : sE(xx);
      return function(xx, Ex) {
        for (var Hx = -1, Kx = xx ? xx.length : 0; ++Hx < Kx && !1 !== Ex(xx[Hx], Hx, xx););
      }(yx || xx, (function(rx, vx) {
        yx && (rx = xx[vx = rx]), qE(Xx, vx, VE(rx, Ex, Hx, Kx, vx, xx, dx))
      })), Xx
    }

    function IE(xx) {
      return !(!CE(xx) || (Ex = xx, sx && sx in Ex)) && (NE(xx) || mx(xx) ? KE : Xx).test(LE(xx));
      var Ex
    }

    function lE(xx) {
      var Ex = new xx.constructor(xx.byteLength);
      return new BE(Ex).set(new BE(xx)), Ex
    }

    function yE(xx, Ex, Hx, Kx) {
      Hx || (Hx = {});
      for (var rx = -1, vx = Ex.length; ++rx < vx;) {
        var Bx = Ex[rx],
          ox = Kx ? Kx(Hx[Bx], xx[Bx], Bx, Hx, xx) : void 0;
        qE(Hx, Bx, void 0 === ox ? xx[Bx] : ox)
      }
      return Hx
    }

    function UE(xx, Ex) {
      var Hx = xx.__data__;
      return function(xx) {
        var Ex = typeof xx;
        return "string" == Ex || "number" == Ex || "symbol" == Ex || "boolean" == Ex ? "__proto__" !== xx : null === xx
      }(Ex) ? Hx["string" == typeof Ex ? "string" : "hash"] : Hx.map
    }

    function kE(xx, Ex) {
      var Hx = function(xx, Ex) {
        return null == xx ? void 0 : xx[Ex]
      }(xx, Ex);
      return IE(Hx) ? Hx : void 0
    }
    nE.prototype.clear = function() {
      this.__data__ = GE ? GE(null) : {}
    }, nE.prototype.delete = function(xx) {
      return this.has(xx) && delete this.__data__[xx]
    }, nE.prototype.get = function(xx) {
      var Ex = this.__data__;
      if (GE) {
        var Hx = Ex[xx];
        return Hx === Kx ? void 0 : Hx
      }
      return EE.call(Ex, xx) ? Ex[xx] : void 0
    }, nE.prototype.has = function(xx) {
      var Ex = this.__data__;
      return GE ? void 0 !== Ex[xx] : EE.call(Ex, xx)
    }, nE.prototype.set = function(xx, Ex) {
      return this.__data__[xx] = GE && void 0 === Ex ? Kx : Ex, this
    }, wE.prototype.clear = function() {
      this.__data__ = []
    }, wE.prototype.delete = function(xx) {
      var Ex = this.__data__,
        Hx = gE(Ex, xx);
      return !(Hx < 0) && (Hx == Ex.length - 1 ? Ex.pop() : TE.call(Ex, Hx, 1), !0)
    }, wE.prototype.get = function(xx) {
      var Ex = this.__data__,
        Hx = gE(Ex, xx);
      return Hx < 0 ? void 0 : Ex[Hx][1]
    }, wE.prototype.has = function(xx) {
      return gE(this.__data__, xx) > -1
    }, wE.prototype.set = function(xx, Ex) {
      var Hx = this.__data__,
        Kx = gE(Hx, xx);
      return Kx < 0 ? Hx.push([xx, Ex]) : Hx[Kx][1] = Ex, this
    }, DE.prototype.clear = function() {
      this.__data__ = {
        hash: new nE,
        map: new(jE || wE),
        string: new nE
      }
    }, DE.prototype.delete = function(xx) {
      return UE(this, xx).delete(xx)
    }, DE.prototype.get = function(xx) {
      return UE(this, xx).get(xx)
    }, DE.prototype.has = function(xx) {
      return UE(this, xx).has(xx)
    }, DE.prototype.set = function(xx, Ex) {
      return UE(this, xx).set(xx, Ex), this
    }, FE.prototype.clear = function() {
      this.__data__ = new wE
    }, FE.prototype.delete = function(xx) {
      return this.__data__.delete(xx)
    }, FE.prototype.get = function(xx) {
      return this.__data__.get(xx)
    }, FE.prototype.has = function(xx) {
      return this.__data__.has(xx)
    }, FE.prototype.set = function(xx, Ex) {
      var Hx = this.__data__;
      if (Hx instanceof wE) {
        var Kx = Hx.__data__;
        if (!jE || Kx.length < 199) return Kx.push([xx, Ex]), this;
        Hx = this.__data__ = new DE(Kx)
      }
      return Hx.set(xx, Ex), this
    };
    var ME = pE ? Ox(pE, Object) : function() {
        return []
      },
      JE = function(xx) {
        return HE.call(xx)
      };

    function eE(xx, Ex) {
      return !!(Ex = null == Ex ? rx : Ex) && ("number" == typeof xx || qx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < Ex
    }

    function mE(xx) {
      var Ex = xx && xx.constructor;
      return xx === ("function" == typeof Ex && Ex.prototype || Nx)
    }

    function LE(xx) {
      if (null != xx) {
        try {
          return xE.call(xx)
        } catch (Ex) {}
        try {
          return xx + ""
        } catch (Ex) {}
      }
      return ""
    }

    function OE(xx, Ex) {
      return xx === Ex || xx !== xx && Ex !== Ex
    }(ZE && JE(new ZE(new ArrayBuffer(1))) != ux || jE && JE(new jE) != Tx || YE && JE(YE.resolve()) != Px || SE && JE(new SE) != jx || dE && JE(new dE) != dx) && (JE = function(xx) {
      var Ex = HE.call(xx),
        Hx = Ex == hx ? xx.constructor : void 0,
        Kx = Hx ? LE(Hx) : void 0;
      if (Kx) switch (Kx) {
        case uE:
          return ux;
        case aE:
          return Tx;
        case RE:
          return Px;
        case tE:
          return jx;
        case AE:
          return dx
      }
      return Ex
    });
    var WE = Array.isArray;

    function iE(xx) {
      return null != xx && function(xx) {
        return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= rx
      }(xx.length) && !NE(xx)
    }
    var zE = hE || function() {
      return !1
    };

    function NE(xx) {
      var Ex = CE(xx) ? HE.call(xx) : "";
      return Ex == fx || Ex == cx
    }

    function CE(xx) {
      var Ex = typeof xx;
      return !!xx && ("object" == Ex || "function" == Ex)
    }

    function sE(xx) {
      return iE(xx) ? XE(xx) : function(xx) {
        if (!mE(xx)) return PE(xx);
        var Ex = [];
        for (var Hx in Object(xx)) EE.call(xx, Hx) && "constructor" != Hx && Ex.push(Hx);
        return Ex
      }(xx)
    }
    xx.exports = function(xx) {
      return VE(xx, !0, !0)
    }
  },
  43263: (xx, Ex, Hx) => {
    var Kx = Hx(43265),
      rx = Hx(43269),
      vx = "undefined" !== typeof Float64Array;

    function Bx(xx, Ex) {
      return xx[0] - Ex[0]
    }

    function ox() {
      var xx, Ex = this.stride,
        Hx = new Array(Ex.length);
      for (xx = 0; xx < Hx.length; ++xx) Hx[xx] = [Math.abs(Ex[xx]), xx];
      Hx.sort(Bx);
      var Kx = new Array(Hx.length);
      for (xx = 0; xx < Kx.length; ++xx) Kx[xx] = Hx[xx][1];
      return Kx
    }

    function fx(xx, Ex) {
      var Hx = ["View", Ex, "d", xx].join("");
      Ex < 0 && (Hx = "View_Nil" + xx);
      var rx = "generic" === xx;
      if (-1 === Ex) {
        var vx = "function " + Hx + "(a){this.data=a;};var proto=" + Hx + ".prototype;proto.dtype='" + xx + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Hx + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Hx + "(a){return new " + Hx + "(a);}";
        return new Function(vx)()
      }
      if (0 === Ex) {
        vx = "function " + Hx + "(a,d) {this.data = a;this.offset = d};var proto=" + Hx + ".prototype;proto.dtype='" + xx + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Hx + "_copy() {return new " + Hx + "(this.data,this.offset)};proto.pick=function " + Hx + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Hx + "_get(){return " + (rx ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Hx + "_set(v){return " + (rx ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Hx + "(a,b,c,d){return new " + Hx + "(a,d)}";
        return new Function("TrivialArray", vx)(cx[xx][0])
      }
      vx = ["'use strict'"];
      var Bx = Kx(Ex),
        fx = Bx.map((function(xx) {
          return "i" + xx
        })),
        Tx = "this.offset+" + Bx.map((function(xx) {
          return "this.stride[" + xx + "]*i" + xx
        })).join("+"),
        px = Bx.map((function(xx) {
          return "b" + xx
        })).join(","),
        hx = Bx.map((function(xx) {
          return "c" + xx
        })).join(",");
      vx.push("function " + Hx + "(a," + px + "," + hx + ",d){this.data=a", "this.shape=[" + px + "]", "this.stride=[" + hx + "]", "this.offset=d|0}", "var proto=" + Hx + ".prototype", "proto.dtype='" + xx + "'", "proto.dimension=" + Ex), vx.push("Object.defineProperty(proto,'size',{get:function " + Hx + "_size(){return " + Bx.map((function(xx) {
        return "this.shape[" + xx + "]"
      })).join("*"), "}})"), 1 === Ex ? vx.push("proto.order=[0]") : (vx.push("Object.defineProperty(proto,'order',{get:"), Ex < 4 ? (vx.push("function " + Hx + "_order(){"), 2 === Ex ? vx.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === Ex && vx.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : vx.push("ORDER})")), vx.push("proto.set=function " + Hx + "_set(" + fx.join(",") + ",v){"), rx ? vx.push("return this.data.set(" + Tx + ",v)}") : vx.push("return this.data[" + Tx + "]=v}"), vx.push("proto.get=function " + Hx + "_get(" + fx.join(",") + "){"), rx ? vx.push("return this.data.get(" + Tx + ")}") : vx.push("return this.data[" + Tx + "]}"), vx.push("proto.index=function " + Hx + "_index(", fx.join(), "){return " + Tx + "}"), vx.push("proto.hi=function " + Hx + "_hi(" + fx.join(",") + "){return new " + Hx + "(this.data," + Bx.map((function(xx) {
        return ["(typeof i", xx, "!=='number'||i", xx, "<0)?this.shape[", xx, "]:i", xx, "|0"].join("")
      })).join(",") + "," + Bx.map((function(xx) {
        return "this.stride[" + xx + "]"
      })).join(",") + ",this.offset)}");
      var Px = Bx.map((function(xx) {
          return "a" + xx + "=this.shape[" + xx + "]"
        })),
        Zx = Bx.map((function(xx) {
          return "c" + xx + "=this.stride[" + xx + "]"
        }));
      vx.push("proto.lo=function " + Hx + "_lo(" + fx.join(",") + "){var b=this.offset,d=0," + Px.join(",") + "," + Zx.join(","));
      for (var jx = 0; jx < Ex; ++jx) vx.push("if(typeof i" + jx + "==='number'&&i" + jx + ">=0){d=i" + jx + "|0;b+=c" + jx + "*d;a" + jx + "-=d}");
      vx.push("return new " + Hx + "(this.data," + Bx.map((function(xx) {
        return "a" + xx
      })).join(",") + "," + Bx.map((function(xx) {
        return "c" + xx
      })).join(",") + ",b)}"), vx.push("proto.step=function " + Hx + "_step(" + fx.join(",") + "){var " + Bx.map((function(xx) {
        return "a" + xx + "=this.shape[" + xx + "]"
      })).join(",") + "," + Bx.map((function(xx) {
        return "b" + xx + "=this.stride[" + xx + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (jx = 0; jx < Ex; ++jx) vx.push("if(typeof i" + jx + "==='number'){d=i" + jx + "|0;if(d<0){c+=b" + jx + "*(a" + jx + "-1);a" + jx + "=ceil(-a" + jx + "/d)}else{a" + jx + "=ceil(a" + jx + "/d)}b" + jx + "*=d}");
      vx.push("return new " + Hx + "(this.data," + Bx.map((function(xx) {
        return "a" + xx
      })).join(",") + "," + Bx.map((function(xx) {
        return "b" + xx
      })).join(",") + ",c)}");
      var Yx = new Array(Ex),
        Sx = new Array(Ex);
      for (jx = 0; jx < Ex; ++jx) Yx[jx] = "a[i" + jx + "]", Sx[jx] = "b[i" + jx + "]";
      vx.push("proto.transpose=function " + Hx + "_transpose(" + fx + "){" + fx.map((function(xx, Ex) {
        return xx + "=(" + xx + "===undefined?" + Ex + ":" + xx + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + Hx + "(this.data," + Yx.join(",") + "," + Sx.join(",") + ",this.offset)}"), vx.push("proto.pick=function " + Hx + "_pick(" + fx + "){var a=[],b=[],c=this.offset");
      for (jx = 0; jx < Ex; ++jx) vx.push("if(typeof i" + jx + "==='number'&&i" + jx + ">=0){c=(c+this.stride[" + jx + "]*i" + jx + ")|0}else{a.push(this.shape[" + jx + "]);b.push(this.stride[" + jx + "])}");
      return vx.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), vx.push("return function construct_" + Hx + "(data,shape,stride,offset){return new " + Hx + "(data," + Bx.map((function(xx) {
        return "shape[" + xx + "]"
      })).join(",") + "," + Bx.map((function(xx) {
        return "stride[" + xx + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", vx.join("\n"))(cx[xx], ox)
    }
    var cx = {
      float32: [],
      float64: [],
      int8: [],
      int16: [],
      int32: [],
      uint8: [],
      uint16: [],
      uint32: [],
      array: [],
      uint8_clamped: [],
      bigint64: [],
      biguint64: [],
      buffer: [],
      generic: []
    };
    xx.exports = function(xx, Ex, Hx, Kx) {
      if (void 0 === xx) return (0, cx.array[0])([]);
      "number" === typeof xx && (xx = [xx]), void 0 === Ex && (Ex = [xx.length]);
      var Bx = Ex.length;
      if (void 0 === Hx) {
        Hx = new Array(Bx);
        for (var ox = Bx - 1, Tx = 1; ox >= 0; --ox) Hx[ox] = Tx, Tx *= Ex[ox]
      }
      if (void 0 === Kx) {
        Kx = 0;
        for (ox = 0; ox < Bx; ++ox) Hx[ox] < 0 && (Kx -= (Ex[ox] - 1) * Hx[ox])
      }
      for (var px = function(xx) {
          if (rx(xx)) return "buffer";
          if (vx) switch (Object.prototype.toString.call(xx)) {
            case "[object Float64Array]":
              return "float64";
            case "[object Float32Array]":
              return "float32";
            case "[object Int8Array]":
              return "int8";
            case "[object Int16Array]":
              return "int16";
            case "[object Int32Array]":
              return "int32";
            case "[object Uint8Array]":
              return "uint8";
            case "[object Uint16Array]":
              return "uint16";
            case "[object Uint32Array]":
              return "uint32";
            case "[object Uint8ClampedArray]":
              return "uint8_clamped";
            case "[object BigInt64Array]":
              return "bigint64";
            case "[object BigUint64Array]":
              return "biguint64"
          }
          return Array.isArray(xx) ? "array" : "generic"
        }(xx), hx = cx[px]; hx.length <= Bx + 1;) hx.push(fx(px, hx.length - 1));
      return (0, hx[Bx + 1])(xx, Ex, Hx, Kx)
    }
  },
  43512: xx => {
    function Ex(xx, Ex, Hx) {
      for (var Kx = xx.length, rx = -1 / 0, vx = 1 / 0, Bx = 0; Bx < Kx; Bx++) {
        var ox = (Hx[0][Bx] - xx[Bx]) / Ex[Bx],
          fx = (Hx[1][Bx] - xx[Bx]) / Ex[Bx];
        if (ox > fx) {
          var cx = ox;
          ox = fx, fx = cx
        }
        if (fx < rx || ox > vx) return 1 / 0;
        ox > rx && (rx = ox), fx < vx && (vx = fx)
      }
      return rx > vx ? 1 / 0 : rx
    }
    xx.exports = function(xx, Hx, Kx, rx) {
      var vx = Ex(Hx, Kx, rx);
      if (vx === 1 / 0) xx = null;
      else {
        xx = xx || [];
        for (var Bx = 0; Bx < Hx.length; Bx++) xx[Bx] = Hx[Bx] + Kx[Bx] * vx
      }
      return xx
    }, xx.exports.distance = Ex
  },
  41321: (xx, Ex, Hx) => {
    var Kx = Hx(41323);

    function rx(xx) {
      for (var Ex, Hx, rx = 0, vx = xx.length, Bx = 0; Bx < xx.length;) {
        for (Ex = xx[Bx], Hx = 0; Bx < vx && xx[Bx] === Ex;) ++Bx, ++Hx;
        rx += Kx.log2(Hx) / 7 | 0, rx += Kx.log2(Ex >>> 0) / 7 | 0, rx += 2
      }
      return rx
    }
    Ex.size = rx, Ex.encode = function(xx, Ex) {
      Ex || (Ex = new Uint8Array(rx(xx)));
      for (var Hx, Kx, vx = 0, Bx = Ex.length, ox = 0; ox < xx.length;) {
        for (Hx = xx[ox], Kx = 0; ox < xx.length && xx[ox] === Hx;) ++ox, ++Kx;
        for (; vx < Bx && Kx >= 128;) Ex[vx++] = 128 + (127 & Kx), Kx >>>= 7;
        if (vx >= Bx) throw new Error("RLE buffer overflow");
        for (Ex[vx++] = Kx, Hx >>>= 0; vx < Bx && Hx >= 128;) Ex[vx++] = 128 + (127 & Hx), Hx >>>= 7;
        if (vx >= Bx) throw new Error("RLE buffer overflow");
        Ex[vx++] = Hx
      }
      return Ex
    }, Ex.decode = function(xx, Ex) {
      for (var Hx, Kx, rx, vx, Bx = Ex.length, ox = xx.length, fx = 0, cx = 0; cx < ox;) {
        for (Hx = 0, Kx = 0; cx < ox && xx[cx] >= 128;) Hx += (127 & xx[cx++]) << Kx, Kx += 7;
        if (Hx += xx[cx++] << Kx, cx >= ox) throw new Error("RLE buffer underrun");
        if (fx + Hx > Bx) throw new Error("Chunk buffer overflow");
        for (rx = 0, Kx = 0; cx < ox && xx[cx] >= 128;) rx += (127 & xx[cx++]) << Kx, Kx += 7;
        if (cx >= ox) throw new Error("RLE buffer underrun");
        for (rx += xx[cx++] << Kx, vx = 0; vx < Hx; ++vx) Ex[fx++] = rx
      }
      return Ex
    }
  },
  41323: (xx, Ex) => {
    function Hx(xx) {
      var Ex = 32;
      return (xx &= -xx) && Ex--, 65535 & xx && (Ex -= 16), 16711935 & xx && (Ex -= 8), 252645135 & xx && (Ex -= 4), 858993459 & xx && (Ex -= 2), 1431655765 & xx && (Ex -= 1), Ex
    }
    Ex.INT_BITS = 32, Ex.INT_MAX = 2147483647, Ex.INT_MIN = -1 << 31, Ex.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, Ex.abs = function(xx) {
      var Ex = xx >> 31;
      return (xx ^ Ex) - Ex
    }, Ex.min = function(xx, Ex) {
      return Ex ^ (xx ^ Ex) & -(xx < Ex)
    }, Ex.max = function(xx, Ex) {
      return xx ^ (xx ^ Ex) & -(xx < Ex)
    }, Ex.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, Ex.log2 = function(xx) {
      var Ex, Hx;
      return Ex = (xx > 65535) << 4, Ex |= Hx = ((xx >>>= Ex) > 255) << 3, Ex |= Hx = ((xx >>>= Hx) > 15) << 2, (Ex |= Hx = ((xx >>>= Hx) > 3) << 1) | (xx >>>= Hx) >> 1
    }, Ex.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, Ex.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, Ex.countTrailingZeros = Hx, Ex.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, Ex.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, Ex.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var Kx = new Array(256);
    ! function(xx) {
      for (var Ex = 0; Ex < 256; ++Ex) {
        var Hx = Ex,
          Kx = Ex,
          rx = 7;
        for (Hx >>>= 1; Hx; Hx >>>= 1) Kx <<= 1, Kx |= 1 & Hx, --rx;
        xx[Ex] = Kx << rx & 255
      }
    }(Kx), Ex.reverse = function(xx) {
      return Kx[255 & xx] << 24 | Kx[xx >>> 8 & 255] << 16 | Kx[xx >>> 16 & 255] << 8 | Kx[xx >>> 24 & 255]
    }, Ex.interleave2 = function(xx, Ex) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (Ex = 1431655765 & ((Ex = 858993459 & ((Ex = 252645135 & ((Ex = 16711935 & ((Ex &= 65535) | Ex << 8)) | Ex << 4)) | Ex << 2)) | Ex << 1)) << 1
    }, Ex.deinterleave2 = function(xx, Ex) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> Ex & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, Ex.interleave3 = function(xx, Ex, Hx) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (Ex = 1227133513 & ((Ex = 3272356035 & ((Ex = 251719695 & ((Ex = 4278190335 & ((Ex &= 1023) | Ex << 16)) | Ex << 8)) | Ex << 4)) | Ex << 2)) << 1) | (Hx = 1227133513 & ((Hx = 3272356035 & ((Hx = 251719695 & ((Hx = 4278190335 & ((Hx &= 1023) | Hx << 16)) | Hx << 8)) | Hx << 4)) | Hx << 2)) << 2
    }, Ex.deinterleave3 = function(xx, Ex) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> Ex & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, Ex.nextCombination = function(xx) {
      var Ex = xx | xx - 1;
      return Ex + 1 | (~Ex & -~Ex) - 1 >>> Hx(xx) + 1
    }
  },
  42642: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => jx,
      e: () => hx,
      h: () => Px,
      k: () => fx,
      o: () => px,
      p: () => Tx,
      r: () => cx
    });
    var Kx = Hx(41527),
      rx = Hx(41593),
      vx = Hx(41544);
    class Bx {
      constructor(xx, Ex, Hx) {
        this.name = xx, this.from = Ex, this.to = Hx
      }
      clone() {
        return new Bx(this.name, this.from, this.to)
      }
    }
    var ox = Hx(41579);
    const fx = Object.freeze(new Kx.d(0, 0, 0, 0)),
      cx = Object.freeze(Kx.m.Zero()),
      Tx = Object.freeze(Kx.j.Zero()),
      px = Object.freeze(ox.d.Zero()),
      hx = Object.freeze(rx.e.Black()),
      Px = Object.freeze(new rx.h(0, 0, 0, 0)),
      Zx = {
        key: 0,
        repeatCount: 0,
        Ir: 2
      };
    class jx {
      static _PrepareAnimation(xx, Ex, Hx, vx, Bx, fx, cx, Tx) {
        let px;
        if (!isNaN(parseFloat(Bx)) && isFinite(Bx) ? px = jx.ANIMATIONTYPE_FLOAT : Bx instanceof Kx.d ? px = jx.ANIMATIONTYPE_QUATERNION : Bx instanceof Kx.m ? px = jx.ANIMATIONTYPE_VECTOR3 : Bx instanceof Kx.j ? px = jx.ANIMATIONTYPE_VECTOR2 : Bx instanceof rx.e ? px = jx.ANIMATIONTYPE_COLOR3 : Bx instanceof rx.h ? px = jx.ANIMATIONTYPE_COLOR4 : Bx instanceof ox.d && (px = jx.ANIMATIONTYPE_SIZE), void 0 == px) return null;
        const hx = new jx(xx, Ex, Hx, px, cx),
          Px = [{
            frame: 0,
            value: Bx
          }, {
            frame: vx,
            value: fx
          }];
        return hx.setKeys(Px), void 0 !== Tx && hx.setEasingFunction(Tx), hx
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const xx of this._runtimeAnimations)
          if (!xx.isStopped()) return !0;
        return !1
      }
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.name = xx, this.targetProperty = Ex, this.framePerSecond = Hx, this.dataType = Kx, this.Ir = rx, this.enableBlending = vx, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Ex.split("."), this.dataType = Kx, this.Ir = void 0 === rx ? jx.ANIMATIONLOOPMODE_CYCLE : rx, this.uniqueId = jx._UniqueIdGenerator++
      }
      toString(xx) {
        let Ex = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Ex += ", datatype: " + ["Float", "bD", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Ex += ", nKeys: " + (this._keys ? this._keys.length : "none"), Ex += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), xx) {
          Ex += ", Ranges: {";
          let xx = !0;
          for (const Hx in this._ranges) xx || (Ex += ", "), xx = !1, Ex += Hx;
          Ex += "}"
        }
        return Ex
      }
      addEvent(xx) {
        this._events.push(xx), this._events.sort(((xx, Ex) => xx.frame - Ex.frame))
      }
      removeEvents(xx) {
        for (let Ex = 0; Ex < this._events.length; Ex++) this._events[Ex].frame === xx && (this._events.splice(Ex, 1), Ex--)
      }
      getEvents() {
        return this._events
      }
      createRange(xx, Ex, Hx) {
        this._ranges[xx] || (this._ranges[xx] = new Bx(xx, Ex, Hx))
      }
      deleteRange(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Hx = this._ranges[xx];
        if (Hx) {
          if (Ex) {
            const xx = Hx.from,
              Ex = Hx.to;
            for (let Hx = this._keys.length - 1; Hx >= 0; Hx--) this._keys[Hx].frame >= xx && this._keys[Hx].frame <= Ex && this._keys.splice(Hx, 1)
          }
          this._ranges[xx] = null
        }
      }
      getRange(xx) {
        return this._ranges[xx]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let xx = 0;
        for (let Ex = 0, Hx = this._keys.length; Ex < Hx; Ex++) xx < this._keys[Ex].frame && (xx = this._keys[Ex].frame);
        return xx
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(xx) {
        this._easingFunction = xx
      }
      floatInterpolateFunction(xx, Ex, Hx) {
        return (0, vx.j)(xx, Ex, Hx)
      }
      floatInterpolateFunctionWithTangents(xx, Ex, Hx, Kx, rx) {
        return (0, vx.d)(xx, Ex, Hx, Kx, rx)
      }
      quaternionInterpolateFunction(xx, Ex, Hx) {
        return Kx.d.Slerp(xx, Ex, Hx)
      }
      quaternionInterpolateFunctionWithTangents(xx, Ex, Hx, rx, vx) {
        return Kx.d.Hermite(xx, Ex, Hx, rx, vx).normalize()
      }
      vector3InterpolateFunction(xx, Ex, Hx) {
        return Kx.m.Lerp(xx, Ex, Hx)
      }
      vector3InterpolateFunctionWithTangents(xx, Ex, Hx, rx, vx) {
        return Kx.m.Hermite(xx, Ex, Hx, rx, vx)
      }
      vector2InterpolateFunction(xx, Ex, Hx) {
        return Kx.j.Lerp(xx, Ex, Hx)
      }
      vector2InterpolateFunctionWithTangents(xx, Ex, Hx, rx, vx) {
        return Kx.j.Hermite(xx, Ex, Hx, rx, vx)
      }
      sizeInterpolateFunction(xx, Ex, Hx) {
        return ox.d.Lerp(xx, Ex, Hx)
      }
      color3InterpolateFunction(xx, Ex, Hx) {
        return rx.e.Lerp(xx, Ex, Hx)
      }
      color3InterpolateFunctionWithTangents(xx, Ex, Hx, Kx, vx) {
        return rx.e.Hermite(xx, Ex, Hx, Kx, vx)
      }
      color4InterpolateFunction(xx, Ex, Hx) {
        return rx.h.Lerp(xx, Ex, Hx)
      }
      color4InterpolateFunctionWithTangents(xx, Ex, Hx, Kx, vx) {
        return rx.h.Hermite(xx, Ex, Hx, Kx, vx)
      }
      _getKeyValue(xx) {
        return "function" === typeof xx ? xx() : xx
      }
      evaluate(xx) {
        return Zx.key = 0, this._interpolate(xx, Zx)
      }
      _interpolate(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Ex.Ir === jx.ANIMATIONLOOPMODE_CONSTANT && Ex.repeatCount > 0) return Ex.highLimitValue.clone ? Ex.highLimitValue.clone() : Ex.highLimitValue;
        const Kx = this._keys;
        let rx;
        if (this._coreAnimation) rx = this._coreAnimation._key;
        else {
          const vx = Kx.length;
          for (rx = Ex.key; rx >= 0 && xx < Kx[rx].frame;) --rx;
          for (; rx + 1 <= vx - 1 && xx >= Kx[rx + 1].frame;) ++rx;
          if (Ex.key = rx, rx < 0) return Hx ? void 0 : this._getKeyValue(Kx[0].value);
          if (rx + 1 > vx - 1) return Hx ? void 0 : this._getKeyValue(Kx[vx - 1].value);
          this._key = rx
        }
        const vx = Kx[rx],
          Bx = Kx[rx + 1];
        if (Hx && (xx === vx.frame || xx === Bx.frame)) return;
        const ox = this._getKeyValue(vx.value),
          Zx = this._getKeyValue(Bx.value);
        if (1 === vx.interpolation) return Bx.frame > xx ? ox : Zx;
        const Yx = void 0 !== vx.outTangent && void 0 !== Bx.inTangent,
          Sx = Bx.frame - vx.frame;
        let dx = (xx - vx.frame) / Sx;
        const Gx = vx.easingFunction || this.getEasingFunction();
        switch (Gx && (dx = Gx.ease(dx)), this.dataType) {
          case jx.ANIMATIONTYPE_FLOAT: {
            const xx = Yx ? this.floatInterpolateFunctionWithTangents(ox, vx.outTangent * Sx, Zx, Bx.inTangent * Sx, dx) : this.floatInterpolateFunction(ox, Zx, dx);
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Ex.offsetValue ?? 0) * Ex.repeatCount + xx
            }
            break
          }
          case jx.ANIMATIONTYPE_QUATERNION: {
            const xx = Yx ? this.quaternionInterpolateFunctionWithTangents(ox, vx.outTangent.scale(Sx), Zx, Bx.inTangent.scale(Sx), dx) : this.quaternionInterpolateFunction(ox, Zx, dx);
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.addInPlace((Ex.offsetValue || fx).scale(Ex.repeatCount))
            }
            return xx
          }
          case jx.ANIMATIONTYPE_VECTOR3: {
            const xx = Yx ? this.vector3InterpolateFunctionWithTangents(ox, vx.outTangent.scale(Sx), Zx, Bx.inTangent.scale(Sx), dx) : this.vector3InterpolateFunction(ox, Zx, dx);
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Ex.offsetValue || cx).scale(Ex.repeatCount))
            }
            break
          }
          case jx.ANIMATIONTYPE_VECTOR2: {
            const xx = Yx ? this.vector2InterpolateFunctionWithTangents(ox, vx.outTangent.scale(Sx), Zx, Bx.inTangent.scale(Sx), dx) : this.vector2InterpolateFunction(ox, Zx, dx);
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Ex.offsetValue || Tx).scale(Ex.repeatCount))
            }
            break
          }
          case jx.ANIMATIONTYPE_SIZE:
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(ox, Zx, dx);
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(ox, Zx, dx).add((Ex.offsetValue || px).scale(Ex.repeatCount))
            }
            break;
          case jx.ANIMATIONTYPE_COLOR3: {
            const xx = Yx ? this.color3InterpolateFunctionWithTangents(ox, vx.outTangent.scale(Sx), Zx, Bx.inTangent.scale(Sx), dx) : this.color3InterpolateFunction(ox, Zx, dx);
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Ex.offsetValue || hx).scale(Ex.repeatCount))
            }
            break
          }
          case jx.ANIMATIONTYPE_COLOR4: {
            const xx = Yx ? this.color4InterpolateFunctionWithTangents(ox, vx.outTangent.scale(Sx), Zx, Bx.inTangent.scale(Sx), dx) : this.color4InterpolateFunction(ox, Zx, dx);
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Ex.offsetValue || Px).scale(Ex.repeatCount))
            }
            break
          }
          case jx.ANIMATIONTYPE_MATRIX:
            switch (Ex.Ir) {
              case jx.ANIMATIONLOOPMODE_CYCLE:
              case jx.ANIMATIONLOOPMODE_CONSTANT:
              case jx.ANIMATIONLOOPMODE_YOYO:
                return jx.AllowMatricesInterpolation ? this.matrixInterpolateFunction(ox, Zx, dx, Ex.workValue) : ox;
              case jx.ANIMATIONLOOPMODE_RELATIVE:
              case jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ox
            }
        }
        return 0
      }
      matrixInterpolateFunction(xx, Ex, Hx, rx) {
        return jx.AllowMatrixDecomposeForInterpolation ? rx ? (Kx.c.DecomposeLerpToRef(xx, Ex, Hx, rx), rx) : Kx.c.DecomposeLerp(xx, Ex, Hx) : rx ? (Kx.c.LerpToRef(xx, Ex, Hx, rx), rx) : Kx.c.Lerp(xx, Ex, Hx)
      }
      clone() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ex = new jx(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Ir);
        if (Ex.enableBlending = this.enableBlending, Ex.blendingSpeed = this.blendingSpeed, this._keys && Ex.setKeys(this._keys, !1, xx), this._ranges) {
          Ex._ranges = {};
          for (const xx in this._ranges) {
            const Hx = this._ranges[xx];
            Hx && (Ex._ranges[xx] = Hx.clone())
          }
        }
        return Ex
      }
      setKeys(xx) {
        let Ex = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = xx;
        else if (this._keys = xx.slice(0), Ex)
          for (let Hx = 0; Hx < this._keys.length; Hx++) {
            const xx = this._keys[Hx];
            this._keys[Hx] = {
              frame: xx.frame,
              value: xx.value.clone ? xx.value.clone() : xx.value,
              inTangent: xx.inTangent && xx.inTangent.clone ? xx.inTangent.clone() : xx.inTangent,
              outTangent: xx.outTangent && xx.outTangent.clone ? xx.outTangent.clone() : xx.outTangent,
              interpolation: xx.interpolation,
              lockedTangent: xx.lockedTangent,
              easingFunction: xx.easingFunction
            }
          }
      }
      createKeyForFrame(xx) {
        Zx.key = 0;
        const Ex = this._interpolate(xx, Zx, !0);
        if (!Ex) return this._keys[Zx.key].frame === xx ? Zx.key : Zx.key + 1;
        const Hx = {
          frame: xx,
          value: Ex.clone ? Ex.clone() : Ex
        };
        return this._keys.splice(Zx.key + 1, 0, Hx), Zx.key + 1
      }
      serialize() {
        const xx = {};
        xx.name = this.name, xx.property = this.targetProperty, xx.framePerSecond = this.framePerSecond, xx.dataType = this.dataType, xx.loopBehavior = this.Ir, xx.enableBlending = this.enableBlending, xx.blendingSpeed = this.blendingSpeed;
        const Ex = this.dataType;
        xx.keys = [];
        const Hx = this.getKeys();
        for (let Kx = 0; Kx < Hx.length; Kx++) {
          const rx = Hx[Kx],
            vx = {};
          switch (vx.frame = rx.frame, Ex) {
            case jx.ANIMATIONTYPE_FLOAT:
              vx.values = [rx.value], void 0 !== rx.inTangent && vx.values.push(rx.inTangent), void 0 !== rx.outTangent && (void 0 === rx.inTangent && vx.values.push(void 0), vx.values.push(rx.outTangent)), void 0 !== rx.interpolation && (void 0 === rx.inTangent && vx.values.push(void 0), void 0 === rx.outTangent && vx.values.push(void 0), vx.values.push(rx.interpolation));
              break;
            case jx.ANIMATIONTYPE_QUATERNION:
            case jx.ANIMATIONTYPE_MATRIX:
            case jx.ANIMATIONTYPE_VECTOR3:
            case jx.ANIMATIONTYPE_COLOR3:
            case jx.ANIMATIONTYPE_COLOR4:
              vx.values = rx.value.THx(), void 0 != rx.inTangent && vx.values.push(rx.inTangent.THx()), void 0 != rx.outTangent && (void 0 === rx.inTangent && vx.values.push(void 0), vx.values.push(rx.outTangent.THx())), void 0 !== rx.interpolation && (void 0 === rx.inTangent && vx.values.push(void 0), void 0 === rx.outTangent && vx.values.push(void 0), vx.values.push(rx.interpolation))
          }
          xx.keys.push(vx)
        }
        xx.Ph = [];
        for (const Kx in this._ranges) {
          const Ex = this._ranges[Kx];
          if (!Ex) continue;
          const Hx = {};
          Hx.name = Kx, Hx.from = Ex.from, Hx.to = Ex.to, xx.Ph.push(Hx)
        }
        return xx
      }
      static _UniversalLerp(xx, Ex, Hx) {
        const Kx = xx.constructor;
        return Kx.Lerp ? Kx.Lerp(xx, Ex, Hx) : Kx.Slerp ? Kx.Slerp(xx, Ex, Hx) : xx.toFixed ? xx * (1 - Hx) + Hx * Ex : Ex
      }
    }
    jx._UniqueIdGenerator = 0, jx.AllowMatricesInterpolation = !1, jx.AllowMatrixDecomposeForInterpolation = !0, jx.InheritOriginalValueFromActiveAnimations = !1, jx.SnippetUrl = "https://snippet.babylonjs.com", jx.ANIMATIONTYPE_FLOAT = 0, jx.ANIMATIONTYPE_VECTOR3 = 1, jx.ANIMATIONTYPE_QUATERNION = 2, jx.ANIMATIONTYPE_MATRIX = 3, jx.ANIMATIONTYPE_COLOR3 = 4, jx.ANIMATIONTYPE_COLOR4 = 7, jx.ANIMATIONTYPE_VECTOR2 = 5, jx.ANIMATIONTYPE_SIZE = 6, jx.ANIMATIONLOOPMODE_RELATIVE = 0, jx.ANIMATIONLOOPMODE_CYCLE = 1, jx.ANIMATIONLOOPMODE_CONSTANT = 2, jx.ANIMATIONLOOPMODE_YOYO = 4, jx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  43594: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx.d,
      e: () => Kx.m
    });
    var Kx = Hx(41691);
    (0, Kx.g)()
  },
  42637: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Mx
    });
    var Kx, rx = Hx(41556),
      vx = Hx(41563),
      Bx = Hx(41363),
      ox = Hx(41527),
      fx = Hx(41544),
      cx = Hx(41790),
      Tx = Hx(41949),
      px = Hx(41728),
      hx = Hx(41456),
      Px = Hx(41529);
    class Zx {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(xx) {
        this._zoomStopsAnimation = xx
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(xx) {
        this._idleRotationSpeed = xx
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(xx) {
        this._idleRotationWaitTime = xx
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(xx) {
        this._idleRotationSpinupTime = xx
      }
      get idleRotationSpinupTime() {
        return this._idleRotationSpinupTime
      }
      get rotationInProgress() {
        return Math.abs(this._cameraRotationSpeed) > 0
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(xx) {
        this._attachedCamera = xx;
        const Ex = this._attachedCamera.r_();
        this._onPrePointerObservableObserver = Ex.onPrePointerObservable.add((xx => {
          xx.type !== px.c.POINTERDOWN ? xx.type === px.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const xx = hx.d.Now;
          let Ex = 0;
          null != this._lastFrameTime && (Ex = xx - this._lastFrameTime), this._lastFrameTime = xx, this._applyUserInteraction();
          const Hx = xx - this._lastInteractionTime - this._idleRotationWaitTime,
            Kx = Math.max(Math.min(Hx / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Kx, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Ex / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const xx = this._attachedCamera.r_();
        this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(xx) {
        this._lastInteractionTime = xx ?? hx.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Px.e
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let xx = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (xx = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? xx : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = hx.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(xx) {
      xx[xx.CW = 0] = "CW", xx[xx.CCW = 1] = "CCW"
    }(Kx || (Kx = {}));
    class jx {
      constructor() {
        this._easingMode = jx.EASINGMODE_EASEIN
      }
      setEasingMode(xx) {
        const Ex = Math.min(Math.max(xx, 0), 2);
        this._easingMode = Ex
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(xx) {
        throw new Error("You must implement this method")
      }
      ease(xx) {
        switch (this._easingMode) {
          case jx.EASINGMODE_EASEIN:
            return this.easeInCore(xx);
          case jx.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - xx)
        }
        return xx >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - xx))) + .5 : .5 * this.easeInCore(2 * xx)
      }
    }
    jx.EASINGMODE_EASEIN = 0, jx.EASINGMODE_EASEOUT = 1, jx.EASINGMODE_EASEINOUT = 2;
    var Yx = Hx(42642);
    class Sx {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(xx) {
        if (this._autoTransitionRange === xx) return;
        this._autoTransitionRange = xx;
        const Ex = this._attachedCamera;
        Ex && (xx ? this._onMeshTargetChangedObserver = Ex.onMeshTargetChangedObservable.add((xx => {
          if (xx && (xx.computeWorldMatrix(!0), xx.v_)) {
            const Ex = xx.v_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Ex, this.upperRadiusTransitionRange = .05 * Ex
          }
        })) : this._onMeshTargetChangedObserver && Ex.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(xx) {
        this._attachedCamera = xx, this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(xx) {
        return !!this._attachedCamera && (this._attachedCamera.radius === xx && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(xx) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (Sx.EasingFunction.setEasingMode(Sx.EasingMode), this._radiusBounceTransition = Yx.c.CreateAnimation("radius", Yx.c.ANIMATIONTYPE_FLOAT, 60, Sx.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Ex = Yx.c.TransitionTo("radius", this._attachedCamera.radius + xx, this._attachedCamera, this._attachedCamera.r_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Ex && this._animatables.push(Ex)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Sx.EasingFunction = new class extends jx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = xx
      }
      easeInCore(xx) {
        const Ex = Math.max(0, this.amplitude);
        return Math.pow(xx, 3) - xx * Ex * Math.sin(3.141592653589793 * xx)
      }
    }(.3), Sx.EasingMode = jx.EASINGMODE_EASEOUT;
    class dx {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Bx.b, this._mode = dx.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(xx) {
        this._mode = xx
      }
      get mode() {
        return this._mode
      }
      set radiusScale(xx) {
        this._radiusScale = xx
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(xx) {
        this._positionScale = xx
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(xx) {
        this._defaultElevation = xx
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(xx) {
        this._elevationReturnTime = xx
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(xx) {
        this._elevationReturnWaitTime = xx
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(xx) {
        this._zoomStopsAnimation = xx
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(xx) {
        this._framingTime = xx
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(xx) {
        this._attachedCamera = xx;
        const Ex = this._attachedCamera.r_();
        dx.EasingFunction.setEasingMode(dx.EasingMode), this._onPrePointerObservableObserver = Ex.onPrePointerObservable.add((xx => {
          xx.type !== px.c.POINTERDOWN ? xx.type === px.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = xx.onMeshTargetChangedObservable.add((xx => {
          xx && xx.v_ && this.zoomOnMesh(xx, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const xx = this._attachedCamera.r_();
        this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        xx.computeWorldMatrix(!0);
        const Kx = xx.v_().boundingBox;
        this.zoomOnBoundingInfo(Kx.minimumWorld, Kx.maximumWorld, Ex, Hx)
      }
      zoomOnMeshHierarchy(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        xx.computeWorldMatrix(!0);
        const Kx = xx.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Kx.min, Kx.max, Ex, Hx)
      }
      zoomOnMeshesHierarchy(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Kx = new ox.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          rx = new ox.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let vx = 0; vx < xx.length; vx++) {
          const Ex = xx[vx].getHierarchyBoundingVectors(!0);
          ox.m.CheckExtends(Ex.min, Kx, rx), ox.m.CheckExtends(Ex.max, Kx, rx)
        }
        this.zoomOnBoundingInfo(Kx, rx, Ex, Hx)
      }
      zoomOnBoundingInfo(xx, Ex) {
        let Hx, Kx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const vx = xx.y,
          Bx = vx + (Ex.y - vx) * this._positionScale,
          fx = Ex.subtract(xx).scale(.5);
        if (!isFinite(Bx)) return !1;
        if (Kx) Hx = new ox.m(0, Bx, 0);
        else {
          const Ex = xx.add(fx);
          Hx = new ox.m(Ex.x, Bx, Ex.z)
        }
        this._vectorTransition || (this._vectorTransition = Yx.c.CreateAnimation("target", Yx.c.ANIMATIONTYPE_VECTOR3, 60, dx.EasingFunction)), this._betaIsAnimating = !0;
        let cx = Yx.c.TransitionTo("target", Hx, this._attachedCamera, this._attachedCamera.r_(), 60, this._vectorTransition, this._framingTime);
        cx && this._animatables.push(cx);
        let Tx = 0;
        if (this._mode === dx.FitFrustumSidesMode) {
          const Hx = this._calculateLowerRadiusFromModelBoundingSphere(xx, Ex);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = fx.length() + this._attachedCamera.minZ), Tx = Hx
        } else this._mode === dx.IgnoreBoundsSizeMode && (Tx = this._calculateLowerRadiusFromModelBoundingSphere(xx, Ex), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const Hx = Ex.subtract(xx).length();
          this._attachedCamera.panningSensibility = 5e3 / Hx, this._attachedCamera.wheelPrecision = 100 / Tx
        }
        return this._radiusTransition || (this._radiusTransition = Yx.c.CreateAnimation("radius", Yx.c.ANIMATIONTYPE_FLOAT, 60, dx.EasingFunction)), cx = Yx.c.TransitionTo("radius", Tx, this._attachedCamera, this._attachedCamera.r_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), rx && rx(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), cx && this._animatables.push(cx), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(xx, Ex) {
        const Hx = this._attachedCamera;
        if (!Hx) return 0;
        let Kx = Hx._calculateLowerRadiusFromModelBoundingSphere(xx, Ex, this._radiusScale);
        return Hx.lowerRadiusLimit && this._mode === dx.IgnoreBoundsSizeMode && (Kx = Kx < Hx.lowerRadiusLimit ? Hx.lowerRadiusLimit : Kx), Hx.upperRadiusLimit && (Kx = Kx > Hx.upperRadiusLimit ? Hx.upperRadiusLimit : Kx), Kx
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const xx = hx.d.Now - this._lastInteractionTime,
          Ex = .5 * Math.PI - this._defaultElevation,
          Hx = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > Hx && xx >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Yx.c.CreateAnimation("beta", Yx.c.ANIMATIONTYPE_FLOAT, 60, dx.EasingFunction));
          const xx = Yx.c.TransitionTo("beta", Ex, this._attachedCamera, this._attachedCamera.r_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          xx && this._animatables.push(xx)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = hx.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    dx.EasingFunction = new class extends jx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = xx
      }
      easeInCore(xx) {
        return this.exponent <= 0 ? xx : (Math.exp(this.exponent * xx) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, dx.EasingMode = jx.EASINGMODE_EASEINOUT, dx.IgnoreBoundsSizeMode = 0, dx.FitFrustumSidesMode = 1;
    var Gx = Hx(41782),
      ux = Hx(41774),
      ax = Hx(41814),
      Rx = Hx(41636);
    let tx = (() => {
        var xx;
        let Ex, Hx = [],
          Kx = [];
        return xx = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, rx.j)(this, Hx, [0, 1, 2]), this._pointerInput = (0, rx.j)(this, Kx)
          }
          attachControl(xx) {
            xx = Rx.e.BackCompatCameraNoPreventDefault(arguments);
            const Ex = this.camera.bS(),
              Hx = Ex.getInputElement();
            let Kx = 0,
              rx = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = vx => {
              const Bx = vx.event,
                ox = "touch" === Bx.pointerType;
              if (vx.type !== px.c.POINTERMOVE && -1 === this.buttons.indexOf(Bx.button)) return;
              const fx = Bx.target;
              if (this._altKey = Bx.altKey, this._ctrlKey = Bx.ctrlKey, this._metaKey = Bx.metaKey, this._shiftKey = Bx.shiftKey, this._buttonsPressed = Bx.buttons, Ex.isPointerLock) {
                const xx = Bx.movementX,
                  Ex = Bx.movementY;
                this.onTouch(null, xx, Ex), this._pointA = null, this._pointB = null
              } else {
                if (vx.type !== px.c.POINTERDOWN && vx.type !== px.c.POINTERDOUBLETAP && ox && this._pointA?.pointerId !== Bx.pointerId && this._pointB?.pointerId !== Bx.pointerId) return;
                if (vx.type !== px.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !ox)
                  if (vx.type === px.c.POINTERDOUBLETAP) this.onDoubleTap(Bx.pointerType, Bx);
                  else if (vx.type !== px.c.POINTERUP || this._currentMousePointerIdDown !== Bx.pointerId && !ox) {
                  if (vx.type === px.c.POINTERMOVE)
                    if (xx || Bx.preventDefault(), this._pointA && null === this._pointB) {
                      const xx = Bx.clientX - this._pointA.x,
                        Ex = Bx.clientY - this._pointA.y;
                      this._pointA.x = Bx.clientX, this._pointA.y = Bx.clientY, this.onTouch(this._pointA, xx, Ex)
                    } else if (this._pointA && this._pointB) {
                    const xx = this._pointA.pointerId === Bx.pointerId ? this._pointA : this._pointB;
                    xx.x = Bx.clientX, xx.y = Bx.clientY;
                    const Ex = this._pointA.x - this._pointB.x,
                      Hx = this._pointA.y - this._pointB.y,
                      ox = Ex * Ex + Hx * Hx,
                      fx = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Bx.pointerId,
                        type: vx.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Kx, ox, rx, fx), rx = fx, Kx = ox
                  }
                } else {
                  try {
                    fx?.releasePointerCapture(Bx.pointerId)
                  } catch (cx) {}
                  ox || (this._pointB = null), Ex._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Bx.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Bx.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Kx || rx) && (this.onMultiTouch(this._pointA, this._pointB, Kx, 0, rx, null), Kx = 0, rx = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Bx), xx || Bx.preventDefault()
                } else {
                  try {
                    fx?.setPointerCapture(Bx.pointerId)
                  } catch (cx) {}
                  if (null === this._pointA) this._pointA = {
                    x: Bx.clientX,
                    y: Bx.clientY,
                    pointerId: Bx.pointerId,
                    type: Bx.pointerType,
                    button: Bx.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Bx.clientX,
                      y: Bx.clientY,
                      pointerId: Bx.pointerId,
                      type: Bx.pointerType,
                      button: Bx.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || ox || (this._currentMousePointerIdDown = Bx.pointerId), this.onButtonDown(Bx), xx || (Bx.preventDefault(), Hx && Hx.focus())
                }
              }
            }, this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._pointerInput, px.c.POINTERDOWN | px.c.POINTERUP | px.c.POINTERMOVE | px.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Kx = 0, rx = null, this.onLostFocus()
            }, this._contextMenuBind = xx => this.onContextMenu(xx), Hx && Hx.addEventListener("contextmenu", this._contextMenuBind, !1);
            const vx = this.camera.r_().bS().getHostWindow();
            vx && Rx.e.RegisterTopRootEvents(vx, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const xx = this.camera.r_().bS().getHostWindow();
              xx && Rx.e.UnregisterTopRootEvents(xx, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const xx = this.camera.r_().bS().getInputElement();
                xx && xx.removeEventListener("contextmenu", this._contextMenuBind)
              }
              this._onLostFocus = null
            }
            this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
          }
          getClassName() {
            return "BaseCameraPointersInput"
          }
          getSimpleName() {
            return "pointers"
          }
          onDoubleTap(xx, Ex) {}
          onTouch(xx, Ex, Hx) {}
          onMultiTouch(xx, Ex, Hx, Kx, rx, vx) {}
          onContextMenu(xx) {
            xx.preventDefault()
          }
          onButtonDown(xx) {}
          onButtonUp(xx) {}
          onLostFocus() {}
        }, (() => {
          const Bx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ex = [(0, vx.H)()], (0, rx.g)(null, null, Ex, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: xx => "buttons" in xx,
              get: xx => xx.buttons,
              set: (xx, Ex) => {
                xx.buttons = Ex
              }
            },
            metadata: Bx
          }, Hx, Kx), Bx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bx
          })
        })(), xx
      })(),
      Ax = (() => {
        var xx;
        let Ex, Hx, Kx, Bx = tx,
          ox = [],
          fx = [],
          cx = [],
          Tx = [],
          px = [],
          hx = [];
        return xx = class extends Bx {
          constructor() {
            super(...arguments), this.pinchZoom = (0, rx.j)(this, ox, !0), this.multiTouchPanning = ((0, rx.j)(this, fx), (0, rx.j)(this, cx, !0)), this.multiTouchPanAndZoom = ((0, rx.j)(this, Tx), (0, rx.j)(this, px, !0)), this._isPinching = ((0, rx.j)(this, hx), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(xx, Ex) {}
          _computeMultiTouchPanning(xx, Ex) {}
          onMultiTouch(xx, Ex, Hx, Kx, rx, vx) {
            0 === Hx && null === rx || 0 === Kx && null === vx || (this.multiTouchPanAndZoom ? (this._computePinchZoom(Hx, Kx), this._computeMultiTouchPanning(rx, vx)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(Hx, Kx), this._isPinching = !0) : this._computeMultiTouchPanning(rx, vx)) : this.multiTouchPanning ? this._computeMultiTouchPanning(rx, vx) : this.pinchZoom && this._computePinchZoom(Hx, Kx))
          }
          onButtonUp(xx) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Px = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bx[Symbol.metadata] ?? null) : void 0;
          Ex = [(0, vx.H)()], Hx = [(0, vx.H)()], Kx = [(0, vx.H)()], (0, rx.g)(null, null, Ex, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchZoom" in xx,
              get: xx => xx.pinchZoom,
              set: (xx, Ex) => {
                xx.pinchZoom = Ex
              }
            },
            metadata: Px
          }, ox, fx), (0, rx.g)(null, null, Hx, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: xx => "multiTouchPanning" in xx,
              get: xx => xx.multiTouchPanning,
              set: (xx, Ex) => {
                xx.multiTouchPanning = Ex
              }
            },
            metadata: Px
          }, cx, Tx), (0, rx.g)(null, null, Kx, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "multiTouchPanAndZoom" in xx,
              get: xx => xx.multiTouchPanAndZoom,
              set: (xx, Ex) => {
                xx.multiTouchPanAndZoom = Ex
              }
            },
            metadata: Px
          }, px, hx), Px && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Px
          })
        })(), xx
      })(),
      bx = (() => {
        var xx;
        let Ex, Hx, Kx, Bx, ox, fx, cx, Tx = Ax,
          px = [],
          hx = [],
          Px = [],
          Zx = [],
          jx = [],
          Yx = [],
          Sx = [],
          dx = [],
          Gx = [],
          ux = [],
          ax = [],
          Rx = [],
          tx = [],
          bx = [];
        return xx = class extends Tx {
          constructor() {
            super(...arguments), this.buttons = (0, rx.j)(this, px, [0, 1, 2]), this.angularSensibilityX = ((0, rx.j)(this, hx), (0, rx.j)(this, Px, 1e3)), this.angularSensibilityY = ((0, rx.j)(this, Zx), (0, rx.j)(this, jx, 1e3)), this.pinchPrecision = ((0, rx.j)(this, Yx), (0, rx.j)(this, Sx, 12)), this.pinchDeltaPercentage = ((0, rx.j)(this, dx), (0, rx.j)(this, Gx, 0)), this.useNaturalPinchZoom = ((0, rx.j)(this, ux), (0, rx.j)(this, ax, !1)), this.panningSensibility = ((0, rx.j)(this, Rx), (0, rx.j)(this, tx, 1e3)), this.pinchInwards = ((0, rx.j)(this, bx), !0), this._activeEntry = null, this._pointerLockConditions = {
              button: 0,
              modifiers: {}
            }, this._pointerModifiers = {
              ctrl: !1,
              alt: !1,
              shift: !1
            }, this._pointerConditions = {
              modifiers: this._pointerModifiers
            }
          }
          getClassName() {
            return "ArcRotateCameraPointersInput"
          }
          _computeMultiTouchPanning(xx, Ex) {
            if (xx && Ex) {
              const Hx = Ex.x - xx.x,
                Kx = Ex.y - xx.y,
                rx = this.camera.movement.input.getEntry("pointer", "pan"),
                vx = rx?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== vx && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Hx * vx, this.camera.movement.panAccumulatedPixels.y += Kx * vx)
            }
          }
          _computePinchZoom(Ex, Hx) {
            const Kx = this.camera.radius || xx.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Kx * Math.sqrt(Ex) / Math.sqrt(Hx);
            else if (this.pinchDeltaPercentage) {
              const xx = .001 * (Hx - Ex) * Kx * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += xx
            } else {
              const xx = (Hx - Ex) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += xx
            }
          }
          onTouch(xx, Ex, Hx) {
            const Kx = this._activeEntry ?? (this.camera.bS().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Kx)
              if ("pan" === Kx.interaction) {
                const xx = Kx.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== xx && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Ex * xx, this.camera.movement.panAccumulatedPixels.y += Hx * xx)
              } else if ("rotate" === Kx.interaction) {
              const xx = Kx.iL ?? Kx.sensitivity ?? 1 / this.angularSensibilityX,
                rx = Kx.sL ?? Kx.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Ex * xx, this.camera.movement.rotationAccumulatedPixels.y += -Hx * rx
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(xx, Ex, Hx, Kx, rx, vx) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Kx) - Math.sqrt(Hx)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(xx, Ex, Hx, Kx, rx, vx)
          }
          onButtonDown(xx) {
            this._pointerConditions.button = xx.button, this._pointerModifiers.ctrl = xx.ctrlKey, this._pointerModifiers.alt = xx.altKey, this._pointerModifiers.shift = xx.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(xx)
          }
          onButtonUp(xx) {
            this._activeEntry = null, super.onButtonUp(xx)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Ax = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tx[Symbol.metadata] ?? null) : void 0;
          Ex = [(0, vx.H)()], Hx = [(0, vx.H)()], Kx = [(0, vx.H)()], Bx = [(0, vx.H)()], ox = [(0, vx.H)()], fx = [(0, vx.H)()], cx = [(0, vx.H)()], (0, rx.g)(null, null, Ex, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: xx => "buttons" in xx,
              get: xx => xx.buttons,
              set: (xx, Ex) => {
                xx.buttons = Ex
              }
            },
            metadata: Ax
          }, px, hx), (0, rx.g)(null, null, Hx, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: xx => "angularSensibilityX" in xx,
              get: xx => xx.angularSensibilityX,
              set: (xx, Ex) => {
                xx.angularSensibilityX = Ex
              }
            },
            metadata: Ax
          }, Px, Zx), (0, rx.g)(null, null, Kx, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: xx => "angularSensibilityY" in xx,
              get: xx => xx.angularSensibilityY,
              set: (xx, Ex) => {
                xx.angularSensibilityY = Ex
              }
            },
            metadata: Ax
          }, jx, Yx), (0, rx.g)(null, null, Bx, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchPrecision" in xx,
              get: xx => xx.pinchPrecision,
              set: (xx, Ex) => {
                xx.pinchPrecision = Ex
              }
            },
            metadata: Ax
          }, Sx, dx), (0, rx.g)(null, null, ox, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchDeltaPercentage" in xx,
              get: xx => xx.pinchDeltaPercentage,
              set: (xx, Ex) => {
                xx.pinchDeltaPercentage = Ex
              }
            },
            metadata: Ax
          }, Gx, ux), (0, rx.g)(null, null, fx, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: xx => "useNaturalPinchZoom" in xx,
              get: xx => xx.useNaturalPinchZoom,
              set: (xx, Ex) => {
                xx.useNaturalPinchZoom = Ex
              }
            },
            metadata: Ax
          }, ax, Rx), (0, rx.g)(null, null, cx, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningSensibility" in xx,
              get: xx => xx.panningSensibility,
              set: (xx, Ex) => {
                xx.panningSensibility = Ex
              }
            },
            metadata: Ax
          }, tx, bx), Ax && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ax
          })
        })(), xx.MinimumRadiusForPinch = .001, xx
      })();
    ax.c.ArcRotateCameraPointersInput = bx;
    var Qx = Hx(41736);
    let nx = (() => {
      var xx;
      let Ex, Hx, Kx, Bx, fx, cx, Tx, px, hx, Px, Zx, jx = [],
        Yx = [],
        Sx = [],
        dx = [],
        Gx = [],
        ux = [],
        ax = [],
        tx = [],
        Ax = [],
        bx = [],
        nx = [],
        wx = [],
        Dx = [],
        Fx = [],
        Xx = [],
        qx = [],
        gx = [],
        Vx = [],
        Ix = [],
        lx = [],
        yx = [];
      return xx = class {
        constructor() {
          this.camera = (0, rx.j)(this, jx), this.keysUp = (0, rx.j)(this, Yx, [38]), this.keysDown = ((0, rx.j)(this, Sx), (0, rx.j)(this, dx, [40])), this.keysLeft = ((0, rx.j)(this, Gx), (0, rx.j)(this, ux, [37])), this.keysRight = ((0, rx.j)(this, ax), (0, rx.j)(this, tx, [39])), this.keysReset = ((0, rx.j)(this, Ax), (0, rx.j)(this, bx, [220])), this.keysZoomIn = ((0, rx.j)(this, nx), (0, rx.j)(this, wx, [187, 107])), this.keysZoomOut = ((0, rx.j)(this, Dx), (0, rx.j)(this, Fx, [189, 109])), this.panningSensibility = ((0, rx.j)(this, Xx), (0, rx.j)(this, qx, 50)), this.zoomingSensibility = ((0, rx.j)(this, gx), (0, rx.j)(this, Vx, 25)), this.angularSpeed = ((0, rx.j)(this, Ix), (0, rx.j)(this, lx, .01)), this._useAltToZoom = ((0, rx.j)(this, yx), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new ox.j, this._panDirection = new ox.j
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(xx) {
          this._useAltToZoom = xx, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const xx = this.camera.movement.input,
            Ex = xx.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Ex ? xx.inputMap.splice(xx.inputMap.indexOf(Ex), 1) : this._useAltToZoom && !Ex && xx.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(xx) {
          xx = Rx.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.r_(), this._engine = this._scene.bS(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Ex => {
            const Hx = Ex.event;
            if (!Hx.metaKey)
              if (Ex.type === Qx.b.KEYDOWN) {
                if (this._ctrlPressed = Hx.ctrlKey, this._altPressed = Hx.altKey, -1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysReset.indexOf(Hx.keyCode) || -1 !== this.keysZoomIn.indexOf(Hx.keyCode) || -1 !== this.keysZoomOut.indexOf(Hx.keyCode)) {
                  -1 === this._keys.indexOf(Hx.keyCode) && this._keys.push(Hx.keyCode), Hx.preventDefault && (xx || Hx.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysReset.indexOf(Hx.keyCode) || -1 !== this.keysZoomIn.indexOf(Hx.keyCode) || -1 !== this.keysZoomOut.indexOf(Hx.keyCode)) {
              const Ex = this._keys.indexOf(Hx.keyCode);
              Ex >= 0 && this._keys.splice(Ex, 1), Hx.preventDefault && (xx || Hx.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const xx = this.camera,
              Ex = xx.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const Hx = this._rotateDirection.set(0, 0),
              Kx = this._panDirection.set(0, 0);
            let rx = 0,
              vx = 0;
            for (let Bx = 0; Bx < this._keys.length; Bx++) {
              const ox = this._keys[Bx];
              if (this._keyboardConditions.key = ox, -1 === this.keysReset.indexOf(ox)) {
                const xx = Ex.resolveInteraction("keyboard", this._keyboardConditions);
                if (xx)
                  if ("pan" === xx.interaction) vx = Math.max(vx, xx.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(ox) ? Kx.x -= 1 : -1 !== this.keysRight.indexOf(ox) ? Kx.x += 1 : -1 !== this.keysUp.indexOf(ox) ? Kx.y += 1 : -1 !== this.keysDown.indexOf(ox) && (Kx.y -= 1);
                  else if ("zoom" === xx.interaction) {
                  const Hx = xx.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(ox) || -1 !== this.keysZoomIn.indexOf(ox) ? Ex.handlers.zoom(Hx) : -1 === this.keysDown.indexOf(ox) && -1 === this.keysZoomOut.indexOf(ox) || Ex.handlers.zoom(-Hx)
                } else "rotate" === xx.interaction && (rx = Math.max(rx, xx.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(ox) ? Hx.x -= 1 : -1 !== this.keysRight.indexOf(ox) ? Hx.x += 1 : -1 !== this.keysUp.indexOf(ox) ? Hx.y -= 1 : -1 !== this.keysDown.indexOf(ox) && (Hx.y += 1))
              } - 1 !== this.keysReset.indexOf(ox) && xx.useInputToRestoreState && xx.restoreState()
            }
            0 === Hx.x && 0 === Hx.y || (Hx.normalize().scaleInPlace(rx), Ex.handlers.rotate(Hx.x, Hx.y)), 0 === Kx.x && 0 === Kx.y || (Kx.normalize().scaleInPlace(vx), Ex.handlers.pan(Kx.x, Kx.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const ox = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ex = [(0, vx.H)()], Hx = [(0, vx.H)()], Kx = [(0, vx.H)()], Bx = [(0, vx.H)()], fx = [(0, vx.H)()], cx = [(0, vx.H)()], Tx = [(0, vx.H)()], px = [(0, vx.H)()], hx = [(0, vx.H)()], Px = [(0, vx.H)()], Zx = [(0, vx.H)()], (0, rx.g)(xx, null, Zx, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: xx => "useAltToZoom" in xx,
            get: xx => xx.useAltToZoom
          },
          metadata: ox
        }, null, jx), (0, rx.g)(null, null, Ex, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysUp" in xx,
            get: xx => xx.keysUp,
            set: (xx, Ex) => {
              xx.keysUp = Ex
            }
          },
          metadata: ox
        }, Yx, Sx), (0, rx.g)(null, null, Hx, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysDown" in xx,
            get: xx => xx.keysDown,
            set: (xx, Ex) => {
              xx.keysDown = Ex
            }
          },
          metadata: ox
        }, dx, Gx), (0, rx.g)(null, null, Kx, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysLeft" in xx,
            get: xx => xx.keysLeft,
            set: (xx, Ex) => {
              xx.keysLeft = Ex
            }
          },
          metadata: ox
        }, ux, ax), (0, rx.g)(null, null, Bx, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysRight" in xx,
            get: xx => xx.keysRight,
            set: (xx, Ex) => {
              xx.keysRight = Ex
            }
          },
          metadata: ox
        }, tx, Ax), (0, rx.g)(null, null, fx, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysReset" in xx,
            get: xx => xx.keysReset,
            set: (xx, Ex) => {
              xx.keysReset = Ex
            }
          },
          metadata: ox
        }, bx, nx), (0, rx.g)(null, null, cx, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysZoomIn" in xx,
            get: xx => xx.keysZoomIn,
            set: (xx, Ex) => {
              xx.keysZoomIn = Ex
            }
          },
          metadata: ox
        }, wx, Dx), (0, rx.g)(null, null, Tx, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: xx => "keysZoomOut" in xx,
            get: xx => xx.keysZoomOut,
            set: (xx, Ex) => {
              xx.keysZoomOut = Ex
            }
          },
          metadata: ox
        }, Fx, Xx), (0, rx.g)(null, null, px, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "panningSensibility" in xx,
            get: xx => xx.panningSensibility,
            set: (xx, Ex) => {
              xx.panningSensibility = Ex
            }
          },
          metadata: ox
        }, qx, gx), (0, rx.g)(null, null, hx, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: xx => "zoomingSensibility" in xx,
            get: xx => xx.zoomingSensibility,
            set: (xx, Ex) => {
              xx.zoomingSensibility = Ex
            }
          },
          metadata: ox
        }, Vx, Ix), (0, rx.g)(null, null, Px, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: xx => "angularSpeed" in xx,
            get: xx => xx.angularSpeed,
            set: (xx, Ex) => {
              xx.angularSpeed = Ex
            }
          },
          metadata: ox
        }, lx, yx), ox && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ox
        })
      })(), xx
    })();
    ax.c.ArcRotateCameraKeyboardMoveInput = nx;
    var wx = Hx(41760),
      Dx = Hx(41741);
    let Fx = (() => {
      var xx;
      let Ex, Hx, Kx, Bx = [],
        cx = [],
        Tx = [],
        hx = [],
        Zx = [],
        jx = [];
      return xx = class {
        constructor() {
          this.wheelPrecision = (0, rx.j)(this, Bx, 3), this.zoomToMouseLocation = ((0, rx.j)(this, cx), (0, rx.j)(this, Tx, !1)), this.wheelDeltaPercentage = ((0, rx.j)(this, hx), (0, rx.j)(this, Zx, 0)), this.customComputeDeltaFromMouseWheel = ((0, rx.j)(this, jx), null), this._viewOffset = new ox.m(0, 0, 0), this._globalOffset = new ox.m(0, 0, 0), this._inertialPanning = ox.m.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(xx, Ex) {
          let Hx;
          const Kx = .01 * xx * this.wheelDeltaPercentage * Ex;
          return Hx = xx > 0 ? Kx / (1 + this.wheelDeltaPercentage) : Kx * (1 + this.wheelDeltaPercentage), Hx
        }
        attachControl(xx) {
          xx = Rx.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = Ex => {
            if (Ex.type !== px.c.POINTERWHEEL) return;
            const Hx = Ex.event;
            let Kx;
            const rx = Hx.deltaMode === Dx.c.DOM_DELTA_LINE ? 40 : 1,
              vx = -Hx.deltaY * rx;
            if (this.customComputeDeltaFromMouseWheel) Kx = this.customComputeDeltaFromMouseWheel(vx, this, Hx);
            else if (this.wheelDeltaPercentage) {
              if (Kx = this._computeDeltaFromMouseWheelLegacyEvent(vx, this.camera.radius), Kx > 0) {
                const xx = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Ex = this.camera.radius,
                  Hx = xx + Kx;
                for (let Kx = 0; Kx < 20 && !(Ex <= Hx) && !(Math.abs(Hx * this.camera.inertia) < .001); Kx++) Ex -= Hx, Hx *= this.camera.inertia;
                Ex = (0, fx.b)(Ex, 0, Number.MAX_VALUE), Kx = this._computeDeltaFromMouseWheelLegacyEvent(vx, Ex)
              }
            } else {
              const xx = this.camera.movement.input.getEntry("wheel", "zoom");
              Kx = vx * (xx?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Kx && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Kx)) : this.camera.movement.zoomAccumulatedPixels += Kx), Hx.preventDefault && (xx || Hx.preventDefault())
          }, this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._wheel, px.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.mC(0)
        }
        detachControl() {
          this._observer && (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const xx = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(xx.inertialAlphaOffset) + Math.abs(xx.inertialBetaOffset) + Math.abs(xx.inertialRadiusOffset)) {
            this._updateHitPlane(), xx.target.addInPlace(this._inertialPanning), xx.radius -= this._zoomToMouseRadiusOffset;
            const Ex = xx.movement.getFrameIndependentDecay(xx.inertia);
            this._inertialPanning.scaleInPlace(Ex), this._zoomToMouseRadiusOffset *= Ex, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Px.e && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const xx = this.camera,
            Ex = xx.target.subtract(xx.position);
          this._hitPlane = wx.b.FromPositionAndNormal(xx.target, Ex)
        }
        _getPosition() {
          const xx = this.camera,
            Ex = xx.r_(),
            Hx = Ex.createPickingRay(Ex.pointerX, Ex.pointerY, ox.c.Identity(), xx, !1);
          0 === xx.targetScreenOffset.x && 0 === xx.targetScreenOffset.y || (this._viewOffset.set(xx.targetScreenOffset.x, xx.targetScreenOffset.y, 0), xx.getViewMatrix().invertToRef(xx._cameraTransformMatrix), this._globalOffset = ox.m.TransformNormal(this._viewOffset, xx._cameraTransformMatrix), Hx.origin.addInPlace(this._globalOffset));
          let Kx = 0;
          return this._hitPlane && (Kx = Hx.intersectsPlane(this._hitPlane) ?? 0), Hx.origin.addInPlace(Hx.direction.scaleInPlace(Kx))
        }
        _zoomToMouse(xx) {
          const Ex = this.camera,
            Hx = 1 - Ex.inertia,
            Kx = Ex.movement.getFrameIndependentInputScale(Ex.inertia);
          if (Ex.lowerRadiusLimit) {
            const rx = Ex.lowerRadiusLimit ?? 0;
            Ex.radius - (this._zoomToMouseRadiusOffset + xx * Kx) / Hx < rx && (xx = ((Ex.radius - rx) * Hx - this._zoomToMouseRadiusOffset) / Kx)
          }
          if (Ex.upperRadiusLimit) {
            const rx = Ex.upperRadiusLimit ?? 0;
            Ex.radius - (this._zoomToMouseRadiusOffset + xx * Kx) / Hx > rx && (xx = ((Ex.radius - rx) * Hx - this._zoomToMouseRadiusOffset) / Kx)
          }
          const rx = xx / Hx / Ex.radius,
            vx = this._getPosition(),
            Bx = ox.h.bD[6];
          vx.subtractToRef(Ex.target, Bx), Bx.scaleInPlace(rx), Bx.scaleInPlace(Hx), Bx.scaleInPlace(Kx), this._inertialPanning.addInPlace(Bx), this._zoomToMouseRadiusOffset += xx * Kx
        }
        _zeroIfClose(xx) {
          Math.abs(xx.x) < Px.e && (xx.x = 0), Math.abs(xx.y) < Px.e && (xx.y = 0), Math.abs(xx.z) < Px.e && (xx.z = 0)
        }
      }, (() => {
        const ox = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ex = [(0, vx.H)()], Hx = [(0, vx.H)()], Kx = [(0, vx.H)()], (0, rx.g)(null, null, Ex, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelPrecision" in xx,
            get: xx => xx.wheelPrecision,
            set: (xx, Ex) => {
              xx.wheelPrecision = Ex
            }
          },
          metadata: ox
        }, Bx, cx), (0, rx.g)(null, null, Hx, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: xx => "zoomToMouseLocation" in xx,
            get: xx => xx.zoomToMouseLocation,
            set: (xx, Ex) => {
              xx.zoomToMouseLocation = Ex
            }
          },
          metadata: ox
        }, Tx, hx), (0, rx.g)(null, null, Kx, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: xx => "wheelDeltaPercentage" in xx,
            get: xx => xx.wheelDeltaPercentage,
            set: (xx, Ex) => {
              xx.wheelDeltaPercentage = Ex
            }
          },
          metadata: ox
        }, Zx, jx), ox && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ox
        })
      })(), xx
    })();
    ax.c.ArcRotateCameraMouseWheelInput = Fx;
    var Xx, qx, gx = Hx(41432);
    class Vx extends ax.d {
      constructor(xx) {
        super(xx)
      }
      addMouseWheel() {
        return this.add(new Fx), this
      }
      addPointers() {
        return this.add(new bx), this
      }
      addKeyboard() {
        return this.add(new nx), this
      }
    }(Xx = Vx.prototype).addVRDeviceOrientation ?? (Xx.addVRDeviceOrientation = (0, gx.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (qx = Vx.prototype).addGamepad ?? (qx.addGamepad = (0, gx.h)("ArcRotateCameraInputsManager", "addGamepad"));
    var Ix = Hx(41552),
      lx = Hx(41806),
      yx = Hx(41810);
    class Ux extends lx.d {
      constructor(xx, Ex, Hx) {
        super(xx, Ex, Hx), this.input = new yx.d({
          pan: (xx, Ex) => {
            this.panAccumulatedPixels.x += xx, this.panAccumulatedPixels.y += Ex
          },
          rotate: (xx, Ex) => {
            this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += Ex
          },
          zoom: xx => {
            this.zoomAccumulatedPixels += xx
          }
        }, (() => this._createDefaultInputMap()))
      }
      _createDefaultInputMap() {
        return [{
          source: "pointer",
          button: 0,
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "pointer",
          button: 0,
          interaction: "rotate"
        }, {
          source: "pointer",
          button: 2,
          interaction: "pan"
        }, {
          source: "wheel",
          interaction: "zoom"
        }, {
          source: "keyboard",
          key: [187, 107, 189, 109],
          interaction: "zoom"
        }, {
          source: "keyboard",
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "keyboard",
          modifiers: {
            alt: !0
          },
          interaction: "zoom"
        }, {
          source: "keyboard",
          interaction: "rotate"
        }]
      }
    }

    function kx(xx, Ex) {
      return isNaN(xx) ? Ex : xx
    }
    let Mx = (() => {
        var xx;
        let Ex, Hx, Kx, cx, px, hx, jx, Yx, ax, tx, Ax, bx, Qx, nx, wx, Dx, Fx, Xx, qx, gx, Ix, lx, yx, Mx, Jx, ex, mx, Lx, Ox = ux.c,
          Wx = [],
          ix = [],
          zx = [],
          Nx = [],
          Cx = [],
          sx = [],
          xE = [],
          EE = [],
          HE = [],
          KE = [],
          rE = [],
          vE = [],
          BE = [],
          oE = [],
          fE = [],
          cE = [],
          TE = [],
          pE = [],
          hE = [],
          PE = [],
          ZE = [],
          jE = [],
          YE = [],
          SE = [],
          dE = [],
          GE = [],
          uE = [],
          aE = [],
          RE = [],
          tE = [],
          AE = [],
          bE = [],
          QE = [],
          nE = [],
          wE = [],
          DE = [],
          FE = [],
          XE = [],
          qE = [],
          gE = [],
          VE = [],
          IE = [],
          lE = [],
          yE = [],
          UE = [],
          kE = [],
          ME = [];
        return xx = class extends Ox {
          get target() {
            return this.Np
          }
          set target(xx) {
            this.setTarget(xx)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(xx) {
            xx && this.setTarget(xx)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(xx) {
            this.setPosition(xx)
          }
          set upVector(xx) {
            this._upToYMatrix || (this._yToUpMatrix = new ox.c, this._upToYMatrix = new ox.c, this._upVector = ox.m.Zero()), xx.normalize(), this._upVector.bC(xx), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            ox.c.RotationAlignToRef(ox.m.UpReadOnly, this._upVector, this._yToUpMatrix), ox.c.RotationAlignToRef(this._upVector, ox.m.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const xx = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(xx) < this._rotationEpsilon ? 0 : xx
          }
          set inertialAlphaOffset(xx) {
            this._inertialAlphaOffset = xx, 0 === xx && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const xx = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(xx) < this._rotationEpsilon ? 0 : xx
          }
          set inertialBetaOffset(xx) {
            this._inertialBetaOffset = xx, 0 === xx && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const xx = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(xx) < this._rotationEpsilon ? 0 : xx
          }
          set inertialRadiusOffset(xx) {
            this._inertialRadiusOffset = xx, 0 === xx && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(xx) {
            this._panningInertia = xx, this.movement && (this.movement.panInertia = xx)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(xx) {
            this._inertia = xx, this.movement && (this.movement.rotationInertia = xx, this.movement.zoomInertia = xx)
          }
          get angularSensibilityX() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.angularSensibilityX : 0
          }
          set angularSensibilityX(xx) {
            const Ex = this.inputs.attached.pointers;
            Ex && (Ex.angularSensibilityX = xx)
          }
          get angularSensibilityY() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.angularSensibilityY : 0
          }
          set angularSensibilityY(xx) {
            const Ex = this.inputs.attached.pointers;
            Ex && (Ex.angularSensibilityY = xx)
          }
          get pinchPrecision() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.pinchPrecision : 0
          }
          set pinchPrecision(xx) {
            const Ex = this.inputs.attached.pointers;
            Ex && (Ex.pinchPrecision = xx)
          }
          get pinchDeltaPercentage() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(xx) {
            const Ex = this.inputs.attached.pointers;
            Ex && (Ex.pinchDeltaPercentage = xx)
          }
          get useNaturalPinchZoom() {
            const xx = this.inputs.attached.pointers;
            return !!xx && xx.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(xx) {
            const Ex = this.inputs.attached.pointers;
            Ex && (Ex.useNaturalPinchZoom = xx)
          }
          get panningSensibility() {
            const xx = this.inputs.attached.pointers;
            return xx ? xx.panningSensibility : 0
          }
          set panningSensibility(xx) {
            const Ex = this.inputs.attached.pointers;
            Ex && (Ex.panningSensibility = xx)
          }
          get keysUp() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysUp : []
          }
          set keysUp(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysUp = xx)
          }
          get keysDown() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysDown : []
          }
          set keysDown(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysDown = xx)
          }
          get keysLeft() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysLeft : []
          }
          set keysLeft(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysLeft = xx)
          }
          get keysRight() {
            const xx = this.inputs.attached.keyboard;
            return xx ? xx.keysRight : []
          }
          set keysRight(xx) {
            const Ex = this.inputs.attached.keyboard;
            Ex && (Ex.keysRight = xx)
          }
          get wheelPrecision() {
            const xx = this.inputs.attached.mousewheel;
            return xx ? xx.wheelPrecision : 0
          }
          set wheelPrecision(xx) {
            const Ex = this.inputs.attached.mousewheel;
            Ex && (Ex.wheelPrecision = xx)
          }
          get zoomToMouseLocation() {
            const xx = this.inputs.attached.mousewheel;
            return !!xx && xx.zoomToMouseLocation
          }
          set zoomToMouseLocation(xx) {
            const Ex = this.inputs.attached.mousewheel;
            Ex && (Ex.zoomToMouseLocation = xx)
          }
          get wheelDeltaPercentage() {
            const xx = this.inputs.attached.mousewheel;
            return xx ? xx.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(xx) {
            const Ex = this.inputs.attached.mousewheel;
            Ex && (Ex.wheelDeltaPercentage = xx)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(xx) {
            this._useCtrlForPanningInternal = xx;
            const Ex = this.movement.input,
              Hx = Ex.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !xx && Hx ? Ex.inputMap.splice(Ex.inputMap.indexOf(Hx), 1) : xx && !Hx && Ex.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Kx = Ex.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !xx && Kx ? Ex.inputMap.splice(Ex.inputMap.indexOf(Kx), 1) : xx && !Kx && Ex.addEntry({
              source: "pointer",
              button: 0,
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            })
          }
          get _panningMouseButton() {
            return this._panningMouseButtonInternal
          }
          set _panningMouseButton(xx) {
            this._panningMouseButtonInternal = xx;
            const Ex = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Ex && (Ex.button = xx)
          }
          get isInterpolating() {
            return this._isInterpolating
          }
          get bouncingBehavior() {
            return this._bouncingBehavior
          }
          get useBouncingBehavior() {
            return null != this._bouncingBehavior
          }
          set useBouncingBehavior(xx) {
            xx !== this.useBouncingBehavior && (xx ? (this._bouncingBehavior = new Sx, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(xx) {
            xx !== this.useFramingBehavior && (xx ? (this._framingBehavior = new dx, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(xx) {
            xx !== this.useAutoRotationBehavior && (xx ? (this._autoRotationBehavior = new Zx, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(xx, Ex, Hx, Kx, vx, fx) {
            var cx;
            let Tx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(xx, ox.m.Zero(), fx, Tx), cx = this, this.alpha = ((0, rx.j)(this, Wx), (0, rx.j)(this, ix, void 0)), this.beta = ((0, rx.j)(this, zx), (0, rx.j)(this, Nx, void 0)), this.radius = ((0, rx.j)(this, Cx), (0, rx.j)(this, sx, void 0)), this.overrideCloneAlphaBetaRadius = ((0, rx.j)(this, xE), (0, rx.j)(this, EE, void 0)), this.Np = ((0, rx.j)(this, HE), (0, rx.j)(this, KE, void 0)), this._targetHost = ((0, rx.j)(this, rE), (0, rx.j)(this, vE, void 0)), this._upToYMatrix = (0, rx.j)(this, BE), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, rx.j)(this, oE, null), this.upperAlphaLimit = ((0, rx.j)(this, fE), (0, rx.j)(this, cE, null)), this.lowerBetaLimit = ((0, rx.j)(this, TE), (0, rx.j)(this, pE, .01)), this.upperBetaLimit = ((0, rx.j)(this, hE), (0, rx.j)(this, PE, Math.PI - .01)), this.lowerRadiusLimit = ((0, rx.j)(this, ZE), (0, rx.j)(this, jE, null)), this.upperRadiusLimit = ((0, rx.j)(this, YE), (0, rx.j)(this, SE, null)), this.lowerTargetYLimit = ((0, rx.j)(this, dE), (0, rx.j)(this, GE, -1 / 0)), this.inertialPanningX = ((0, rx.j)(this, uE), (0, rx.j)(this, aE, 0)), this.inertialPanningY = ((0, rx.j)(this, RE), (0, rx.j)(this, tE, 0)), this.pinchToPanMaxDistance = ((0, rx.j)(this, AE), (0, rx.j)(this, bE, 20)), this.panningDistanceLimit = ((0, rx.j)(this, QE), (0, rx.j)(this, nE, null)), this.panningOriginTarget = ((0, rx.j)(this, wE), (0, rx.j)(this, DE, ox.m.Zero())), this._panningInertia = ((0, rx.j)(this, FE), .9), this._inertia = .9, this.zoomOnFactor = (0, rx.j)(this, XE, 1), this.targetScreenOffset = ((0, rx.j)(this, qE), (0, rx.j)(this, gE, ox.j.Zero())), this.allowUpsideDown = ((0, rx.j)(this, VE), (0, rx.j)(this, IE, !0)), this.useInputToRestoreState = ((0, rx.j)(this, lE), (0, rx.j)(this, yE, !0)), this.restoreStateInterpolationFactor = ((0, rx.j)(this, UE), (0, rx.j)(this, kE, 0)), this._currentInterpolationFactor = ((0, rx.j)(this, ME), 0), this._viewMatrix = new ox.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new ox.m(1, 1, 0), this._transformedDirection = new ox.m, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Bx.b, this.checkCollisions = !1, this.collisionRadius = new ox.m(.5, .5, .5), this._previousPosition = ox.m.Zero(), this._collisionVelocity = ox.m.Zero(), this._newPosition = ox.m.Zero(), this._computationVector = ox.m.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new ox.m(NaN, NaN, NaN), this._goalTargetScreenOffset = new ox.j(NaN, NaN), this._onCollisionPositionChange = function(xx, Ex) {
              let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Hx ? (cx.setPosition(Ex), cx.RZ && cx.RZ(Hx)) : cx._previousPosition.bC(cx._position);
              const Kx = Math.cos(cx.alpha),
                rx = Math.sin(cx.alpha),
                vx = Math.cos(cx.beta);
              let Bx = Math.sin(cx.beta);
              0 === Bx && (Bx = 1e-4);
              const ox = cx._getTargetPosition();
              cx._computationVector.jHx(cx.radius * Kx * Bx, cx.radius * vx, cx.radius * rx * Bx), ox.addToRef(cx._computationVector, cx._newPosition), cx._position.bC(cx._newPosition);
              let fx = cx.upVector;
              cx.allowUpsideDown && cx.beta < 0 && (fx = fx.clone(), fx = fx.SP()), cx._computeViewMatrix(cx._position, ox, fx), cx._viewMatrix.addAtIndex(12, cx.targetScreenOffset.x), cx._viewMatrix.addAtIndex(13, cx.targetScreenOffset.y), cx._collisionTriggered = !1
            }, this.Np = ox.m.Zero(), vx && this.setTarget(vx), this.alpha = Ex, this.beta = Hx, this.radius = Kx, this.getViewMatrix(), this.inputs = new Vx(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Ux(this.r_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Np = new ox.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = ox.j.Zero()
          }
          _updateCache(xx) {
            xx || super._updateCache(), this._cache.Np.bC(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.bC(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const xx = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? xx.addToRef(this._targetBoundingCenter, this.Np) : this.Np.bC(xx)
            }
            const xx = this._getLockedTargetPosition();
            return xx || this.Np
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Px.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              vx = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != vx ? this._currentInterpolationFactor = vx : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = kx(xx, this._goalAlpha), this._goalBeta = kx(Ex, this._goalBeta), this._goalRadius = kx(Hx, this._goalRadius), this._goalTarget.set(kx(Kx.x, this._goalTarget.x), kx(Kx.y, this._goalTarget.y), kx(Kx.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(kx(rx.x, this._goalTargetScreenOffset.x), kx(rx.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, fx.b)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, fx.b)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, fx.b)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, fx.b)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Np.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(xx, Ex) {
            let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const rx = arguments;
            Ex = Rx.e.BackCompatCameraNoPreventDefault(rx), this._useCtrlForPanning = Hx, this._panningMouseButton = Kx, "boolean" === typeof rx[0] && (rx.length > 1 && (this._useCtrlForPanning = rx[1]), rx.length > 2 && (this._panningMouseButton = rx[2])), this.inputs.attachElement(Ex), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(xx, Ex, Hx) {
            const Kx = this.invertRotation ? -1 : 1;
            let rx = xx * this._calculateHandednessMultiplier();
            this.beta < 0 && (rx *= -1), this.alpha += rx * Kx, this.beta += Ex * Kx, this.radius -= Hx
          }
          _applyPanDelta(xx, Ex) {
            const Hx = ox.h.bD[0].jHx(xx, Ex, Ex);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Hx.multiplyInPlace(this.panningAxis), ox.m.TransformNormalToRef(Hx, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const xx = this.upVector,
                Ex = ox.m.CrossToRef(this._transformedDirection, xx, this._transformedDirection);
              ox.m.CrossToRef(xx, Ex, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Np);
                ox.m.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Np.bC(this._transformedDirection)
              } else {
                if (this.parent) {
                  const xx = ox.h.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(xx), xx.transposeToRef(xx), ox.m.TransformCoordinatesToRef(this._transformedDirection, xx, this._transformedDirection)
                }
                this.Np.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let xx = !1;
            this.movement.computeCurrentFrameDeltas();
            const Ex = this.movement.rotationDeltaCurrentFrame,
              Hx = this.movement.zoomDeltaCurrentFrame,
              Kx = this.movement.panDeltaCurrentFrame;
            if (0 === Ex.x && 0 === Ex.y && 0 === Hx && 0 === Kx.x && 0 === Kx.y || (xx = !0, 0 === Ex.x && 0 === Ex.y && 0 === Hx || this._applyRotationAndZoomDelta(Ex.x, Ex.y, Hx), 0 === Kx.x && 0 === Kx.y || this._applyPanDelta(Kx.x, Kx.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), xx = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Ex = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Ex && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Ex && (this.inertialPanningY = 0), xx = !0
            }
            if (xx) this.stopInterpolation();
            else if (this._isInterpolating) {
              let xx = !1;
              const Ex = this._scene.bS().getDeltaTime() / 1e3,
                Hx = 1 - Math.pow(2, -Ex / this._currentInterpolationFactor),
                Kx = kx(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Ex = ox.h.bD[0].set(kx(this._goalTarget.x, this.Np.x), kx(this._goalTarget.y, this.Np.y), kx(this._goalTarget.z, this.Np.z));
                ox.m.LerpToRef(this.target, Ex, Hx, this.Np), 10 * ox.m.Distance(this.target, Ex) / Kx < Px.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.bC(Ex), this.setTarget(this.target, !1, !0, !0)) : xx = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Ex = ox.d.RotationAlphaBetaGammaToRef(kx(this._goalAlpha, this.alpha), kx(this._goalBeta, this.beta), 0, ox.h.Quaternion[0]),
                  Kx = ox.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, ox.h.Quaternion[1]),
                  rx = ox.d.SlerpToRef(Kx, Ex, Hx, ox.h.Quaternion[2]);
                rx.normalize();
                const vx = rx.toAlphaBetaGammaToRef(ox.h.bD[0]);
                if (this.alpha = vx.x, this.beta = vx.y, rx.isApprox(Ex, Px.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const xx = Ex.toAlphaBetaGammaToRef(ox.h.bD[0]);
                  this.alpha = xx.x, this.beta = xx.y
                } else xx = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Kx - this.radius) * Hx, Math.abs(Kx / this.radius - 1) < Px.e ? (this._goalRadius = NaN, this.radius = Kx) : xx = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Ex = ox.h.Vector2[0].set(kx(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), kx(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                ox.j.LerpToRef(this.targetScreenOffset, Ex, Hx, this.targetScreenOffset), ox.j.Distance(this.targetScreenOffset, Ex) < Px.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.bC(Ex)) : xx = !0
              }
              this._isInterpolating = xx
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || ox.m.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const xx = this.alpha;
            var Ex, Hx;
            this.alpha = function(xx) {
              let Ex = Math.PI / 2;
              return 0 === xx.x && 0 === xx.z || (Ex = Math.acos(xx.x / Math.sqrt(Math.pow(xx.x, 2) + Math.pow(xx.z, 2)))), xx.z < 0 && (Ex = 2 * Math.PI - Ex), Ex
            }(this._computationVector), this.beta = (Ex = this._computationVector.y, Hx = this.radius, Math.acos(Ex / Hx));
            const Kx = Math.round((xx - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Kx * Math.PI, this._checkLimits()
          }
          setPosition(xx) {
            this._position.equals(xx) || (this._position.bC(xx), this.rebuildAnglesAndRadius())
          }
          setTarget(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Kx = this.overrideCloneAlphaBetaRadius ?? Kx, xx.computeWorldMatrix) Ex && xx.v_ ? this._targetBoundingCenter = xx.v_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, xx.computeWorldMatrix(), this._targetHost = xx, this.Np = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Ex = xx,
                Kx = this._getTargetPosition();
              if (Kx && !Hx && Kx.equals(Ex)) return;
              this._targetHost = null, this.Np = Ex, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Kx || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const xx = Math.cos(this.alpha),
              Ex = Math.sin(this.alpha),
              Hx = Math.cos(this.beta);
            let Kx = Math.sin(this.beta);
            0 === Kx && (Kx = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const rx = this._getTargetPosition();
            if (this._computationVector.jHx(this.radius * xx * Kx, this.radius * Hx, this.radius * Ex * Kx), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || ox.m.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), rx.addToRef(this._computationVector, this._newPosition), this.r_().collisionsEnabled && this.checkCollisions) {
              const xx = this.r_().collisionCoordinator;
              this._collider || (this._collider = xx.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, xx.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.bC(this._newPosition);
              let xx = this.upVector;
              this.allowUpsideDown && Kx < 0 && (xx = xx.SP()), this._computeViewMatrix(this._position, rx, xx), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.bC(rx), this._viewMatrix
          }
          zoomOn(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            xx = xx || this.r_().meshes;
            const Hx = Tx.e.MinMax(xx);
            let Kx = this._calculateLowerRadiusFromModelBoundingSphere(Hx.min, Hx.max);
            if (Kx = Math.max(Math.min(Kx, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Kx * this.zoomOnFactor, this.mode === Gx.e.ORTHOGRAPHIC_CAMERA) {
              const xx = this.r_().bS().getAspectRatio(this),
                Ex = Kx * this.zoomOnFactor / 2;
              this.orthoLeft = -Ex * xx, this.orthoRight = Ex * xx, this.orthoBottom = -Ex, this.orthoTop = Ex
            }
            this.focusOn({
              min: Hx.min,
              max: Hx.max,
              distance: Kx
            }, Ex)
          }
          focusOn(xx) {
            let Ex, Hx, Kx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === xx.min) {
              const Kx = xx || this.r_().meshes;
              Ex = Tx.e.MinMax(Kx), Hx = ox.m.Distance(Ex.min, Ex.max)
            } else {
              Ex = xx, Hx = xx.distance
            }
            this.Np = Tx.e.Center(Ex), Kx || (this.maxZ = 2 * Hx)
          }
          createRigCamera(Ex, Hx) {
            let Kx = 0;
            switch (this.cameraRigMode) {
              case Gx.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Gx.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Gx.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Gx.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Gx.e.RIG_MODE_VR:
                Kx = this._cameraRigParams.stereoHalfAngle * (0 === Hx ? 1 : -1);
                break;
              case Gx.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Kx = this._cameraRigParams.stereoHalfAngle * (0 === Hx ? -1 : 1)
            }
            const rx = new xx(Ex, this.alpha + Kx, this.beta, this.radius, this.Np, this.r_());
            return rx._cameraRigParams = {}, rx.isRigCamera = !0, rx.rigParent = this, rx.upVector = this.upVector, rx.mode = this.mode, rx.orthoLeft = this.orthoLeft, rx.orthoRight = this.orthoRight, rx.orthoBottom = this.orthoBottom, rx.orthoTop = this.orthoTop, rx
          }
          _updateRigCameras() {
            const xx = this._rigCameras[0],
              Ex = this._rigCameras[1];
            switch (xx.beta = Ex.beta = this.beta, this.cameraRigMode) {
              case Gx.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Gx.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Gx.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Gx.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Gx.e.RIG_MODE_VR:
                xx.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Ex.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case Gx.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                xx.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Ex.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Kx = ox.m.Distance(xx, Ex),
              rx = this.r_().bS().getAspectRatio(this),
              vx = Math.tan(this.fov / 2),
              Bx = vx * rx,
              fx = .5 * Kx * Hx,
              cx = fx * Math.sqrt(1 + 1 / (Bx * Bx)),
              Tx = fx * Math.sqrt(1 + 1 / (vx * vx));
            return Math.max(cx, Tx)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Bx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ox[Symbol.metadata] ?? null) : void 0;
          Ex = [(0, vx.H)()], Hx = [(0, vx.H)()], Kx = [(0, vx.H)()], cx = [(0, vx.H)()], px = [(0, vx.G)("target")], hx = [(0, vx.u)("targetHost")], jx = [(0, vx.H)()], Yx = [(0, vx.H)()], ax = [(0, vx.H)()], tx = [(0, vx.H)()], Ax = [(0, vx.H)()], bx = [(0, vx.H)()], Qx = [(0, vx.H)()], nx = [(0, vx.H)()], wx = [(0, vx.H)()], Dx = [(0, vx.H)()], Fx = [(0, vx.H)()], Xx = [(0, vx.H)()], qx = [(0, vx.H)()], gx = [(0, vx.H)()], Ix = [(0, vx.G)()], lx = [(0, vx.H)()], yx = [(0, vx.H)()], Mx = [(0, vx.H)()], Jx = [(0, vx.C)()], ex = [(0, vx.H)()], mx = [(0, vx.H)()], Lx = [(0, vx.H)()], (0, rx.g)(xx, null, jx, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialAlphaOffset" in xx,
              get: xx => xx.inertialAlphaOffset
            },
            metadata: Bx
          }, null, Wx), (0, rx.g)(xx, null, Yx, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialBetaOffset" in xx,
              get: xx => xx.inertialBetaOffset
            },
            metadata: Bx
          }, null, Wx), (0, rx.g)(xx, null, ax, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialRadiusOffset" in xx,
              get: xx => xx.inertialRadiusOffset
            },
            metadata: Bx
          }, null, Wx), (0, rx.g)(xx, null, lx, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningInertia" in xx,
              get: xx => xx.panningInertia
            },
            metadata: Bx
          }, null, Wx), (0, rx.g)(xx, null, yx, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: xx => "zoomToMouseLocation" in xx,
              get: xx => xx.zoomToMouseLocation
            },
            metadata: Bx
          }, null, Wx), (0, rx.g)(null, null, Ex, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: xx => "alpha" in xx,
              get: xx => xx.alpha,
              set: (xx, Ex) => {
                xx.alpha = Ex
              }
            },
            metadata: Bx
          }, ix, zx), (0, rx.g)(null, null, Hx, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: xx => "beta" in xx,
              get: xx => xx.beta,
              set: (xx, Ex) => {
                xx.beta = Ex
              }
            },
            metadata: Bx
          }, Nx, Cx), (0, rx.g)(null, null, Kx, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: xx => "radius" in xx,
              get: xx => xx.radius,
              set: (xx, Ex) => {
                xx.radius = Ex
              }
            },
            metadata: Bx
          }, sx, xE), (0, rx.g)(null, null, cx, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: xx => "overrideCloneAlphaBetaRadius" in xx,
              get: xx => xx.overrideCloneAlphaBetaRadius,
              set: (xx, Ex) => {
                xx.overrideCloneAlphaBetaRadius = Ex
              }
            },
            metadata: Bx
          }, EE, HE), (0, rx.g)(null, null, px, {
            kind: "field",
            name: "Np",
            static: !1,
            private: !1,
            access: {
              has: xx => "Np" in xx,
              get: xx => xx.Np,
              set: (xx, Ex) => {
                xx.Np = Ex
              }
            },
            metadata: Bx
          }, KE, rE), (0, rx.g)(null, null, hx, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: xx => "_targetHost" in xx,
              get: xx => xx._targetHost,
              set: (xx, Ex) => {
                xx._targetHost = Ex
              }
            },
            metadata: Bx
          }, vE, BE), (0, rx.g)(null, null, tx, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerAlphaLimit" in xx,
              get: xx => xx.lowerAlphaLimit,
              set: (xx, Ex) => {
                xx.lowerAlphaLimit = Ex
              }
            },
            metadata: Bx
          }, oE, fE), (0, rx.g)(null, null, Ax, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperAlphaLimit" in xx,
              get: xx => xx.upperAlphaLimit,
              set: (xx, Ex) => {
                xx.upperAlphaLimit = Ex
              }
            },
            metadata: Bx
          }, cE, TE), (0, rx.g)(null, null, bx, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerBetaLimit" in xx,
              get: xx => xx.lowerBetaLimit,
              set: (xx, Ex) => {
                xx.lowerBetaLimit = Ex
              }
            },
            metadata: Bx
          }, pE, hE), (0, rx.g)(null, null, Qx, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperBetaLimit" in xx,
              get: xx => xx.upperBetaLimit,
              set: (xx, Ex) => {
                xx.upperBetaLimit = Ex
              }
            },
            metadata: Bx
          }, PE, ZE), (0, rx.g)(null, null, nx, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerRadiusLimit" in xx,
              get: xx => xx.lowerRadiusLimit,
              set: (xx, Ex) => {
                xx.lowerRadiusLimit = Ex
              }
            },
            metadata: Bx
          }, jE, YE), (0, rx.g)(null, null, wx, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "upperRadiusLimit" in xx,
              get: xx => xx.upperRadiusLimit,
              set: (xx, Ex) => {
                xx.upperRadiusLimit = Ex
              }
            },
            metadata: Bx
          }, SE, dE), (0, rx.g)(null, null, Dx, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "lowerTargetYLimit" in xx,
              get: xx => xx.lowerTargetYLimit,
              set: (xx, Ex) => {
                xx.lowerTargetYLimit = Ex
              }
            },
            metadata: Bx
          }, GE, uE), (0, rx.g)(null, null, Fx, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialPanningX" in xx,
              get: xx => xx.inertialPanningX,
              set: (xx, Ex) => {
                xx.inertialPanningX = Ex
              }
            },
            metadata: Bx
          }, aE, RE), (0, rx.g)(null, null, Xx, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: xx => "inertialPanningY" in xx,
              get: xx => xx.inertialPanningY,
              set: (xx, Ex) => {
                xx.inertialPanningY = Ex
              }
            },
            metadata: Bx
          }, tE, AE), (0, rx.g)(null, null, qx, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: xx => "pinchToPanMaxDistance" in xx,
              get: xx => xx.pinchToPanMaxDistance,
              set: (xx, Ex) => {
                xx.pinchToPanMaxDistance = Ex
              }
            },
            metadata: Bx
          }, bE, QE), (0, rx.g)(null, null, gx, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningDistanceLimit" in xx,
              get: xx => xx.panningDistanceLimit,
              set: (xx, Ex) => {
                xx.panningDistanceLimit = Ex
              }
            },
            metadata: Bx
          }, nE, wE), (0, rx.g)(null, null, Ix, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: xx => "panningOriginTarget" in xx,
              get: xx => xx.panningOriginTarget,
              set: (xx, Ex) => {
                xx.panningOriginTarget = Ex
              }
            },
            metadata: Bx
          }, DE, FE), (0, rx.g)(null, null, Mx, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: xx => "zoomOnFactor" in xx,
              get: xx => xx.zoomOnFactor,
              set: (xx, Ex) => {
                xx.zoomOnFactor = Ex
              }
            },
            metadata: Bx
          }, XE, qE), (0, rx.g)(null, null, Jx, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: xx => "targetScreenOffset" in xx,
              get: xx => xx.targetScreenOffset,
              set: (xx, Ex) => {
                xx.targetScreenOffset = Ex
              }
            },
            metadata: Bx
          }, gE, VE), (0, rx.g)(null, null, ex, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: xx => "allowUpsideDown" in xx,
              get: xx => xx.allowUpsideDown,
              set: (xx, Ex) => {
                xx.allowUpsideDown = Ex
              }
            },
            metadata: Bx
          }, IE, lE), (0, rx.g)(null, null, mx, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: xx => "useInputToRestoreState" in xx,
              get: xx => xx.useInputToRestoreState,
              set: (xx, Ex) => {
                xx.useInputToRestoreState = Ex
              }
            },
            metadata: Bx
          }, yE, UE), (0, rx.g)(null, null, Lx, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: xx => "restoreStateInterpolationFactor" in xx,
              get: xx => xx.restoreStateInterpolationFactor,
              set: (xx, Ex) => {
                xx.restoreStateInterpolationFactor = Ex
              }
            },
            metadata: Bx
          }, kE, ME), Bx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Bx
          })
        })(), xx
      })(),
      Jx = !1;
    Jx || (Jx = !0, cx.b.AddNodeConstructor("ArcRotateCamera", ((xx, Ex) => () => new Mx(xx, 0, 0, 1, ox.m.Zero(), Ex))), (0, Ix.f)("BABYLON.ArcRotateCamera", Mx))
  },
  43567: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Gx
    });
    var Kx = Hx(41556),
      rx = Hx(41563),
      vx = Hx(41442),
      Bx = Hx(41527),
      ox = Hx(41554),
      fx = Hx(43572),
      cx = Hx(41552),
      Tx = Hx(41363),
      px = Hx(41586),
      hx = Hx(41354),
      Px = Hx(41392),
      Zx = Hx(41595),
      jx = Hx(41574),
      Yx = Hx(41622);
    var Sx = Hx(41448);
    let dx = !1;
    let Gx = (() => {
        var xx;
        let Ex, Hx, cx, Gx, ux, ax, Rx, tx, Ax, bx = ox.b,
          Qx = [],
          nx = [],
          wx = [],
          Dx = [],
          Fx = [],
          Xx = [],
          qx = [],
          gx = [],
          Vx = [],
          Ix = [],
          lx = [],
          yx = [],
          Ux = [],
          kx = [],
          Mx = [];
        return xx = class extends bx {
          set boundingBoxSize(xx) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(xx)) return;
            this._boundingBoxSize = xx;
            const Ex = this.r_();
            Ex && Ex.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(xx) {
            this._rotationY = xx, this.setReflectionTextureMatrix(Bx.c.RotationY(this._rotationY))
          }
          get rotationY() {
            return this._rotationY
          }
          get noMipmap() {
            return this._noMipmap
          }
          get forcedExtension() {
            return this._forcedExtension
          }
          constructor(xx, Ex) {
            let Hx, rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              vx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              px = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Gx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              ux = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              ax = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Rx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              tx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Ax = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              bx = arguments.length > 13 ? arguments[13] : void 0,
              Jx = arguments.length > 14 ? arguments[14] : void 0;
            super(Ex), this._delayedOnLoad = (0, Kx.j)(this, Qx), this.onLoadObservable = new Tx.b, this.url = (0, Kx.j)(this, nx, void 0), this.boundingBoxPosition = ((0, Kx.j)(this, wx), (0, Kx.j)(this, Dx, Bx.m.Zero())), this._boundingBoxSize = (0, Kx.j)(this, Fx), this._rotationY = 0, this._files = (0, Kx.j)(this, Xx, null), this._forcedExtension = ((0, Kx.j)(this, qx), (0, Kx.j)(this, gx, null)), this._extensions = ((0, Kx.j)(this, Vx), (0, Kx.j)(this, Ix, null)), this._textureMatrix = ((0, Kx.j)(this, lx), (0, Kx.j)(this, yx, void 0)), this._textureMatrixRefraction = ((0, Kx.j)(this, Ux), (0, Kx.j)(this, kx, new Bx.c)), this._format = (0, Kx.j)(this, Mx), this._buffer = null, dx || (dx = !0, Sx.d.prototype._partialLoadFile = function(xx, Ex, Hx, Kx) {
              let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(xx, (xx => {
                Hx[Ex] = xx, Hx._internalCount++, 6 === Hx._internalCount && Kx(Hx)
              }), void 0, void 0, !0, ((xx, Ex) => {
                rx && xx && rx(xx.status + " " + xx.statusText, Ex)
              }))
            }, Sx.d.prototype._cascadeLoadFiles = function(xx, Ex, Hx) {
              let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const rx = [];
              rx._internalCount = 0;
              for (let vx = 0; vx < 6; vx++) this._partialLoadFile(Hx[vx], vx, rx, Ex, Kx)
            }, Sx.d.prototype._cascadeLoadImgs = function(xx, Ex, Hx, Kx) {
              let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                vx = arguments.length > 5 ? arguments[5] : void 0;
              const Bx = [];
              Bx._internalCount = 0;
              for (let ox = 0; ox < 6; ox++) this._partialLoadImg(Kx[ox], ox, Bx, xx, Ex, Hx, rx, vx)
            }, Sx.d.prototype._partialLoadImg = function(xx, Ex, Hx, Kx, rx, vx) {
              let Bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                ox = arguments.length > 7 ? arguments[7] : void 0;
              const fx = (0, jx.c)();
              (0, Zx.m)(xx, (xx => {
                Hx[Ex] = xx, Hx._internalCount++, Kx && Kx.removePendingData(fx), 6 === Hx._internalCount && vx && vx(rx, Hx)
              }), ((xx, Ex) => {
                Kx && Kx.removePendingData(fx), Bx && Bx(xx, Ex)
              }), Kx ? Kx.offlineProvider : null, ox), Kx && Kx.addPendingData(fx)
            }, Sx.d.prototype.createCubeTextureBase = function(xx, Ex, Hx, Kx) {
              let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Bx = arguments.length > 6 ? arguments[6] : void 0,
                ox = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                cx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Tx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                px = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Zx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                jx = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Sx = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                dx = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Gx = px || new hx.e(this, 7);
              Gx.isCube = !0, Gx.url = xx, Gx.generateMipMaps = !Kx, Gx._lodGenerationScale = cx, Gx._lodGenerationOffset = Tx, Gx._useSRGBBuffer = !!Sx && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Kx), Gx !== px && (Gx.label = xx.substring(0, 60)), this._doNotHandleContextLost || (Gx._extension = ox, Gx._files = Hx, Gx._buffer = dx);
              const ux = xx;
              this._transformTextureUrl && !px && (xx = this._transformTextureUrl(xx));
              const ax = ox ?? function(xx) {
                  const Ex = xx.split("?")[0],
                    Hx = Ex.lastIndexOf(".");
                  return Hx > -1 ? Ex.substring(Hx).toLowerCase() : ""
                }(xx),
                Rx = (0, Yx.c)(ax),
                tx = (xx, Ex) => {
                  Gx.dispose(), vx ? vx(xx, Ex) : xx && Px.d.Warn(xx)
                },
                Ax = (vx, px) => {
                  xx === ux ? vx && tx(vx.status + " " + vx.statusText, px) : (Px.d.Warn(`Failed to load ${xx}, falling back to the ${ux}`), this.createCubeTextureBase(ux, Ex, Hx, !!Kx, rx, tx, Bx, ox, fx, cx, Tx, Gx, Zx, jx, Sx, dx))
                };
              if (Rx) Rx.then((Kx => {
                const vx = xx => {
                  Zx && Zx(Gx, xx), Kx.loadCubeData(xx, Gx, fx, rx, ((xx, Ex) => {
                    tx(xx, Ex)
                  }))
                };
                dx ? vx(dx) : Hx && 6 === Hx.length ? Kx.supportCascades ? this._cascadeLoadFiles(Ex, (xx => vx(xx.map((xx => new Uint8Array(xx))))), Hx, tx) : tx("Textures type does not support cascades.") : this._loadFile(xx, (xx => vx(new Uint8Array(xx))), void 0, Ex ? Ex.offlineProvider || null : void 0, !0, Ax)
              }));
              else {
                if (!Hx || 0 === Hx.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Ex, Gx, ((xx, Ex) => {
                  jx && jx(xx, Ex)
                }), Hx, tx)
              }
              return this._internalTexturesCache.push(Gx), Gx
            }), this.name = xx, this.url = xx, this._noMipmap = vx, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Bx.c.Identity(), this.coordinatesMode = fx.f.CUBIC_MODE;
            let ex = null;
            null === rx || Array.isArray(rx) ? (this._noMipmap = vx, this._format = Gx, this._createPolynomials = Rx, Hx = rx, this._loaderOptions = bx, this._useSRGBBuffer = Jx, this._lodScale = tx, this._lodOffset = Ax) : (Hx = rx.extensions ?? null, this._noMipmap = rx.noMipmap ?? !1, ox = rx.files ?? null, ex = rx.buffer ?? null, this._format = rx.format ?? 5, ux = rx.prefiltered ?? !1, ax = rx.forcedExtension ?? null, this._createPolynomials = rx.createPolynomials ?? !1, this._lodScale = rx.lodScale ?? .8, this._lodOffset = rx.lodOffset ?? 0, this._loaderOptions = rx.loaderOptions, this._useSRGBBuffer = rx.useSRGBBuffer, this._sphericalPolynomialTargetSize = rx.sphericalPolynomialTargetSize ?? 0, cx = rx.onLoad ?? null, px = rx.onError ?? null), (xx || ox) && this.updateURL(xx, ax, cx, ux, px, Hx, this.r_()?.useDelayedTextureLoading, ox, ex)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              ox = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = xx), this.url = xx, Ex && (this._forcedExtension = Ex);
            const cx = xx.lastIndexOf("."),
              Tx = Ex || (cx > -1 ? xx.substring(cx).toLowerCase() : ""),
              px = 0 === Tx.indexOf(".dds"),
              hx = 0 === Tx.indexOf(".env"),
              Px = 0 === Tx.indexOf(".basis");
            if (hx ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Kx, Kx && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), ox) this._files = ox;
            else if (Px || hx || px || vx || (vx = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, vx) {
              for (let Ex = 0; Ex < vx.length; Ex++) this._files.push(xx + vx[Ex]);
              this._extensions = vx
            }
            this._buffer = fx, Bx ? (this.delayLoadState = 4, this._delayedOnLoad = Hx, this._delayedOnError = rx) : this._loadTexture(Hx, rx)
          }
          delayLoad(xx) {
            4 === this.delayLoadState && (xx && (this._forcedExtension = xx), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(xx) {
            if (xx.updateFlag === this._textureMatrix.updateFlag) return;
            if (xx.isIdentity() !== this._textureMatrix.isIdentity() && this.r_()?.markAllMaterialsAsDirty(1, (xx => -1 !== xx.getActiveTextures().indexOf(this))), this._textureMatrix = xx, !this.r_()?.useRightHandedSystem) return;
            const Ex = Bx.h.bD[0],
              Hx = Bx.h.Quaternion[0],
              Kx = Bx.h.bD[1];
            this._textureMatrix.decompose(Ex, Hx, Kx), Hx.z *= -1, Hx.w *= -1, Bx.c.ComposeToRef(Ex, Hx, Kx, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.r_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const Hx = this.r_(),
              Kx = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const rx = () => {
                this.onLoadObservable.notifyObservers(this), Kx && (Kx.dispose(), this.r_()?.markAllMaterialsAsDirty(1)), xx && xx()
              },
              Bx = (xx, Hx) => {
                this._loadingError = !0, this._errorObject = {
                  message: xx,
                  exception: Hx
                }, Ex && Ex(xx, Hx), fx.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? vx.c.SetImmediate((() => rx())) : this._texture.onLoadedObservable.add((() => rx())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Hx, this._lodScale, this._lodOffset, xx, Bx, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, Hx, this._files, this._noMipmap, xx, Bx, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Ex = 0;
            const Hx = this.irradianceTexture,
              Kx = px.b.Clone((() => {
                const Hx = new xx(this.url, this.r_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Ex = Hx.uniqueId, Hx
              }), this);
            return Kx.uniqueId = Ex, Hx && !this.irradianceTexture && (this.irradianceTexture = Hx), Kx
          }
        }, (() => {
          const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(bx[Symbol.metadata] ?? null) : void 0;
          Ex = [(0, rx.H)()], Hx = [(0, rx.G)()], cx = [(0, rx.G)()], Gx = [(0, rx.H)("rotationY")], ux = [(0, rx.H)("files")], ax = [(0, rx.H)("forcedExtension")], Rx = [(0, rx.H)("extensions")], tx = [(0, rx.q)("textureMatrix")], Ax = [(0, rx.q)("textureMatrixRefraction")], (0, Kx.g)(xx, null, cx, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: xx => "boundingBoxSize" in xx,
              get: xx => xx.boundingBoxSize
            },
            metadata: vx
          }, null, Qx), (0, Kx.g)(xx, null, Gx, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: xx => "rotationY" in xx,
              set: (xx, Ex) => {
                xx.rotationY = Ex
              }
            },
            metadata: vx
          }, null, Qx), (0, Kx.g)(null, null, Ex, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: xx => "url" in xx,
              get: xx => xx.url,
              set: (xx, Ex) => {
                xx.url = Ex
              }
            },
            metadata: vx
          }, nx, wx), (0, Kx.g)(null, null, Hx, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: xx => "boundingBoxPosition" in xx,
              get: xx => xx.boundingBoxPosition,
              set: (xx, Ex) => {
                xx.boundingBoxPosition = Ex
              }
            },
            metadata: vx
          }, Dx, Fx), (0, Kx.g)(null, null, ux, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: xx => "_files" in xx,
              get: xx => xx._files,
              set: (xx, Ex) => {
                xx._files = Ex
              }
            },
            metadata: vx
          }, Xx, qx), (0, Kx.g)(null, null, ax, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: xx => "_forcedExtension" in xx,
              get: xx => xx._forcedExtension,
              set: (xx, Ex) => {
                xx._forcedExtension = Ex
              }
            },
            metadata: vx
          }, gx, Vx), (0, Kx.g)(null, null, Rx, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: xx => "_extensions" in xx,
              get: xx => xx._extensions,
              set: (xx, Ex) => {
                xx._extensions = Ex
              }
            },
            metadata: vx
          }, Ix, lx), (0, Kx.g)(null, null, tx, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: xx => "_textureMatrix" in xx,
              get: xx => xx._textureMatrix,
              set: (xx, Ex) => {
                xx._textureMatrix = Ex
              }
            },
            metadata: vx
          }, yx, Ux), (0, Kx.g)(null, null, Ax, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: xx => "_textureMatrixRefraction" in xx,
              get: xx => xx._textureMatrixRefraction,
              set: (xx, Ex) => {
                xx._textureMatrixRefraction = Ex
              }
            },
            metadata: vx
          }, kx, Mx), vx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vx
          })
        })(), xx
      })(),
      ux = !1;

    function ax(xx, Ex, Hx) {
      let Kx = "";
      for (const rx of xx) Kx += rx;
      return new Gx(Kx, Ex, null, Hx, xx)
    }

    function Rx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const rx = Ex.useDelayedTextureLoading;
      Ex.useDelayedTextureLoading = !1;
      const vx = new Gx(xx, Ex, null, !1, null, null, null, void 0, !0, Hx, Kx);
      return Ex.useDelayedTextureLoading = rx, vx
    }

    function tx(xx, Ex, Hx) {
      const Kx = px.b.Parse((() => {
        let Kx = !1;
        return xx.prefiltered && (Kx = xx.prefiltered), new Gx(Hx + (xx.url ?? xx.name), Ex, xx.extensions, !1, xx.files || null, null, null, void 0, Kx, xx.forcedExtension)
      }), xx, Ex);
      if (xx.boundingBoxPosition && (Kx.boundingBoxPosition = Bx.m.FromArray(xx.boundingBoxPosition)), xx.boundingBoxSize && (Kx.boundingBoxSize = Bx.m.FromArray(xx.boundingBoxSize)), xx.animations)
        for (let rx = 0; rx < xx.animations.length; rx++) {
          const Ex = xx.animations[rx],
            Hx = (0, cx.d)("BABYLON.Animation");
          Hx && Kx.animations.push(Hx.Parse(Ex))
        }
      return Kx
    }
    ux || (ux = !0, Gx.CreateFromImages = ax, Gx.CreateFromPrefilteredData = Rx, Gx.Parse = tx, fx.f._CubeTextureParser = tx, (0, cx.f)("BABYLON.CubeTexture", Gx))
  },
  43612: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx
    });
    var Kx = Hx(41392),
      rx = Hx(43572),
      vx = Hx(41470),
      Bx = Hx(41376),
      ox = Hx(41354);
    let fx = !1;
    class cx extends rx.f {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          cx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Tx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          px = arguments.length > 6 ? arguments[6] : void 0;
        const hx = !Hx || Hx._isScene;
        super(null, hx ? Hx : Hx?.xx, hx ? !Kx : Hx, px, cx, void 0, void 0, void 0, void 0, Tx), fx || (fx = !0, Bx.ThinEngine.prototype.createDynamicTexture = function(xx, Ex, Hx, Kx) {
          const rx = new ox.e(this, 4);
          return rx.baseWidth = xx, rx.baseHeight = Ex, Hx && (xx = this.needPOTTextures ? (0, vx.f)(xx, this._caps.maxTextureSize) : xx, Ex = this.needPOTTextures ? (0, vx.f)(Ex, this._caps.maxTextureSize) : Ex), rx.width = xx, rx.height = Ex, rx.isReady = !1, rx.generateMipMaps = Hx, rx.samplingMode = Kx, this.updateTextureSamplingMode(Kx, rx), this._internalTexturesCache.push(rx), rx
        }, Bx.ThinEngine.prototype.updateDynamicTexture = function(xx, Ex, Hx) {
          let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            rx = arguments.length > 4 ? arguments[4] : void 0,
            vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!xx) return;
          const Bx = this._gl,
            ox = Bx.TEXTURE_2D,
            fx = this._bindTextureDirectly(ox, xx, !0, vx);
          this._unpackFlipY(void 0 === Hx ? xx.invertY : Hx), Kx && Bx.pixelStorei(Bx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const cx = this._getWebGLTextureType(xx.type),
            Tx = this._getInternalFormat(rx || xx.format),
            px = this._getRGBABufferInternalSizedFormat(xx.type, Tx);
          Bx.texImage2D(ox, 0, px, Tx, cx, Ex), xx.generateMipMaps && Bx.generateMipmap(ox), fx || this._bindTextureDirectly(ox, null), Kx && Bx.pixelStorei(Bx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), rx && (xx.format = rx), xx._dynamicTextureSource = Ex, xx._premulAlpha = Kx, xx.invertY = Hx || !1, xx.isReady = !0
        }), this.name = xx, this.wrapU = rx.f.CLAMP_ADDRESSMODE, this.wrapV = rx.f.CLAMP_ADDRESSMODE, this._generateMipMaps = Kx;
        const Px = this._getEngine();
        if (!Px) return;
        if (Ex.getContext) this._canvas = Ex, this._ownCanvas = !1, this._texture = Px.createDynamicTexture(this._canvas.width, this._canvas.height, Kx, cx);
        else {
          this._canvas = Px.createCanvas(1, 1), this._ownCanvas = !0;
          const xx = Ex;
          xx.width || 0 === xx.width ? this._texture = Px.createDynamicTexture(xx.width, xx.height, Kx, cx) : this._texture = Px.createDynamicTexture(Ex, Ex, Kx, cx)
        }
        const Zx = this.getSize();
        this._canvas.width !== Zx.width && (this._canvas.width = Zx.width), this._canvas.height !== Zx.height && (this._canvas.height = Zx.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(xx) {
        this._canvas.width = xx.width, this._canvas.height = xx.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(xx.width, xx.height, this._generateMipMaps, this.samplingMode)
      }
      scale(xx) {
        const Ex = this.getSize();
        Ex.width *= xx, Ex.height *= xx, this._recreate(Ex)
      }
      scaleTo(xx, Ex) {
        const Hx = this.getSize();
        Hx.width = xx, Hx.height = Ex, this._recreate(Hx)
      }
      getContext() {
        return this._context
      }
      clear(xx) {
        const Ex = this.getSize();
        xx && (this._context.fillStyle = xx), this._context.clearRect(0, 0, Ex.width, Ex.height)
      }
      update(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === xx || xx, Ex, this._format || void 0, void 0, Hx)
      }
      drawText(xx, Ex, Hx, Kx, rx, vx, Bx) {
        let ox = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const fx = this.getSize();
        if (vx && (this._context.fillStyle = vx, this._context.fillRect(0, 0, fx.width, fx.height)), this._context.font = Kx, null === Ex || void 0 === Ex) {
          const Hx = this._context.measureText(xx);
          Ex = (fx.width - Hx.width) / 2
        }
        if (null === Hx || void 0 === Hx) {
          const xx = parseInt(Kx.replace(/\D/g, ""));
          Hx = fx.height / 2 + xx / 3.65
        }
        this._context.fillStyle = rx || "", this._context.fillText(xx, Ex, Hx), ox && this.update(Bx)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const xx = this.r_();
        if (!xx) return this;
        const Ex = this.getSize(),
          Hx = new cx(this.name, Ex, xx, this._generateMipMaps);
        return Hx.hasAlpha = this.hasAlpha, Hx.level = this.level, Hx.wrapU = this.wrapU, Hx.wrapV = this.wrapV, Hx
      }
      serialize() {
        const xx = this.r_();
        xx && !xx.isReady() && Kx.d.Warn("The scene must be ready before serializing the dynamic texture");
        const Ex = super.serialize();
        return cx._IsCanvasElement(this._canvas) && (Ex.base64String = this._canvas.toDataURL()), Ex.invertY = this._invertY, Ex.samplingMode = this.samplingMode, Ex
      }
      static _IsCanvasElement(xx) {
        return void 0 !== xx.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43588: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    var Kx = Hx(43572);
    class rx extends Kx.f {
      get depth() {
        return this._depth
      }
      constructor(xx, Ex, Hx, rx, vx, Bx) {
        let ox = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          cx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Kx.f.TRILINEAR_SAMPLINGMODE,
          Tx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          px = arguments.length > 10 ? arguments[10] : void 0,
          hx = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Bx, !ox, fx), this.format = vx, this._texture = Bx.bS().createRawTexture2DArray(xx, Ex, Hx, rx, vx, ox, fx, cx, null, Tx, px ?? 0, hx), this._depth = rx, this.is2DArray = !0
      }
      update(xx) {
        this.updateMipLevel(xx, 0)
      }
      updateMipLevel(xx, Ex) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, xx, this._texture.format, this._texture.invertY, null, this._texture.type, Ex)
      }
      static CreateRGBATexture(xx, Ex, Hx, Kx, vx) {
        return new rx(xx, Ex, Hx, Kx, 5, vx, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43578: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx.f
    });
    var Kx = Hx(43572);
    (0, Kx.d)()
  },
  43581: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx.e
    });
    var Kx = Hx(41917);
    (0, Kx.g)()
  },
  43548: (xx, Ex, Hx) => {
    (0, Hx(41984).e)()
  },
  43603: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx.e
    });
    var Kx = Hx(41949);
    (0, Kx.g)()
  },
  42647: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx.e
    });
    var Kx = Hx(41973);
    (0, Kx.c)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);