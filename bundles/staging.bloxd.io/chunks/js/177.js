export const id = 177;
export const ids = [177, 265];
export const modules = {
  37938: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      CAPPED_COUNTS_VISIT_CAP: () => vY,
      reportCappedWasmFailure: () => VY,
      reportUncappedWasmFailure: () => BY,
      reportWasmCrash: () => HY,
      reportWasmFailure: () => qY
    });
    var lY = bY(2345);

    function HY(YY) {
      (0, lY.reportClientError)("wasm_load", YY.message, YY.code)
    }
    const vY = lY.MAX_ERRORS_PER_VISIT - 4;

    function qY(YY, QY, bY, HY) {
      (0, lY.reportClientError)(YY, QY, bY, !1, lY.MAX_ERRORS_PER_VISIT, {
        context: HY
      })
    }

    function BY(YY, QY, bY, HY) {
      (0, lY.reportClientError)(YY, QY, bY, !1, 1 / 0, {
        context: HY
      })
    }

    function VY(YY, QY, bY, HY) {
      (0, lY.reportClientError)(YY, QY, bY, !1, vY, {
        context: HY
      })
    }
  },
  40793: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      WasmTextureWorker: () => PY
    });
    var lY = bY(722),
      HY = bY(5838),
      vY = bY(40798),
      qY = bY.n(vY);

    function BY() {
      return qY()('(()=>{var YY={d:(QY,bY)=>{for(var lY in bY)YY.o(bY,lY)&&!YY.o(QY,lY)&&Object.defineProperty(QY,lY,{enumerable:!0,get:bY[lY]})},o:(YY,QY)=>Object.prototype.hasOwnProperty.call(YY,QY),r:YY=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(YY,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(YY,"__esModule",{value:!0})}},QY={};YY.r(QY),YY.d(QY,{HQ:()=>bY,PQ:()=>lY,default:()=>dY,initSync:()=>wY,XQ:()=>HY});class bY{__destroy_into_raw(){const YY=this.__wbg_ptr;return this.__wbg_ptr=0,qY.unregister(this),YY}free(){const YY=this.__destroy_into_raw();jY.A0du(YY,0)}ll(YY){const QY=function(YY,QY){const bY=QY(1*YY.length,1)>>>0;return oY().set(YY,bY/1),cY=YY.length,bY}(YY,jY.CBrO),bY=cY;return jY.oQ96(this.__wbg_ptr,QY,bY)>>>0}LH(){const YY=jY.ZCgO(this.__wbg_ptr);var QY=BY(YY[0],YY[1]).slice();return jY.mKoy(YY[0],4*YY[1],4),QY}MH(){let YY,QY;try{const bY=jY.NKPS(this.__wbg_ptr);return YY=bY[0],QY=bY[1],pY(bY[0],bY[1])}finally{jY.mKoy(YY,QY,1)}}pq(){return jY.V0kG(this.__wbg_ptr)>>>0}MB(){return jY.mUoS(this.__wbg_ptr)>>>0}UV(){let YY,QY;try{const bY=jY.MBLZ(this.__wbg_ptr);return YY=bY[0],QY=bY[1],pY(bY[0],bY[1])}finally{jY.mKoy(YY,QY,1)}}sy(){const YY=jY.Lyv4(this.__wbg_ptr);var QY=BY(YY[0],YY[1]).slice();return jY.mKoy(YY[0],4*YY[1],4),QY}op(){const YY=jY.np67(this.__wbg_ptr);var QY,bY,lY=(QY=YY[0],bY=YY[1],QY>>>=0,yY().subarray(QY/8,QY/8+bY)).slice();return jY.mKoy(YY[0],8*YY[1],8),lY}jZ(){return jY.jQ8C(this.__wbg_ptr)>>>0}dZ(YY){const QY=jY.CjAD(this.__wbg_ptr,YY);if(QY[1])throw DY(QY[0])}gZ(){jY.bJlO(this.__wbg_ptr)}iZ(){jY.gOKK(this.__wbg_ptr)}wZ(){const YY=jY.PImt(this.__wbg_ptr);if(YY[1])throw DY(YY[0])}OZ(){return jY.RZx5(this.__wbg_ptr)>>>0}zZ(){const YY=jY.esnm(this.__wbg_ptr);if(YY[1])throw DY(YY[0])}WZ(YY,QY){const bY=jY.KFqy(this.__wbg_ptr,YY,QY);if(bY[1])throw DY(bY[0])}tZ(YY){let QY,bY;try{const vY=jY.sn0n(this.__wbg_ptr,YY);var lY=vY[0],HY=vY[1];if(vY[3])throw lY=0,HY=0,DY(vY[2]);return QY=lY,bY=HY,pY(lY,HY)}finally{jY.mKoy(QY,bY,1)}}EZ(YY){return jY.Nfxh(this.__wbg_ptr,YY)>>>0}UZ(YY){return jY.Prp3(this.__wbg_ptr,YY)>>>0}cZ(){const YY=jY.IDvd(this.__wbg_ptr);var QY=BY(YY[0],YY[1]).slice();return jY.mKoy(YY[0],4*YY[1],4),QY}NZ(){return 0!==jY.hxyw(this.__wbg_ptr)}constructor(YY,QY,bY,lY,HY,vY){const BY=eY(YY,jY.CBrO,jY.sme6),VY=cY,pY=KY(QY,jY.CBrO),ZY=cY,fY=function(YY,QY){const bY=QY(8*YY.length,8)>>>0;return yY().set(YY,bY/8),cY=YY.length,bY}(bY,jY.CBrO),CY=cY,oY=KY(lY,jY.CBrO),FY=cY,xY=KY(HY,jY.CBrO),GY=cY,AY=jY.iPZd(BY,VY,pY,ZY,fY,CY,oY,FY,xY,GY,vY);if(AY[2])throw DY(AY[1]);return this.__wbg_ptr=AY[0],qY.register(this,this.__wbg_ptr,this),this}IZ(){let YY,QY;try{const bY=jY.lG5b(this.__wbg_ptr);return YY=bY[0],QY=bY[1],pY(bY[0],bY[1])}finally{jY.mKoy(YY,QY,1)}}sZ(YY,QY){const bY=eY(YY,jY.CBrO,jY.sme6),lY=cY,HY=KY(QY,jY.CBrO),vY=cY,qY=jY.eLr5(this.__wbg_ptr,bY,lY,HY,vY);if(qY[1])throw DY(qY[0])}nZ(){return jY.TTQR(this.__wbg_ptr)>>>0}MZ(){return jY.TPGi(this.__wbg_ptr)>>>0}uZ(){return jY.SSZa(this.__wbg_ptr)>>>0}hZ(){return jY.TRV4(this.__wbg_ptr)>>>0}warnings(){let YY,QY;try{const bY=jY.BMkg(this.__wbg_ptr);return YY=bY[0],QY=bY[1],pY(bY[0],bY[1])}finally{jY.mKoy(YY,QY,1)}}}function lY(YY,QY){const bY=eY(YY,jY.CBrO,jY.sme6),lY=cY,HY=jY.ow2y(bY,lY,QY);if(HY[1])throw DY(HY[0])}function HY(){jY.Rz7N()}function vY(){return{__proto__:null,RtTa:{__proto__:null,rwUl:function(YY,QY){return function(YY){xY===FY.length&&FY.push(FY.length+1);const QY=xY;return xY=FY[QY],FY[QY]=YY,QY}(Error(pY(YY,QY)))},G9y0:function(YY,QY){throw new Error(pY(YY,QY))},gnMe:function(YY,QY){console.error(pY(YY,QY))}}}}Symbol.dispose&&(bY.prototype[Symbol.dispose]=bY.prototype.free);const qY="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((YY=>jY.A0du(YY,1)));function BY(YY,QY){return YY>>>=0,fY().subarray(YY/4,YY/4+QY)}let VY=null;function yY(){return null!==VY&&0!==VY.byteLength||(VY=new Float64Array(jY.memory.buffer)),VY}function pY(YY,QY){return function(YY,QY){LY+=QY,LY>=AY&&(GY=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),GY.decode(),LY=QY);return GY.decode(oY().subarray(YY,YY+QY))}(YY>>>0,QY)}let ZY=null;function fY(){return null!==ZY&&0!==ZY.byteLength||(ZY=new Uint32Array(jY.memory.buffer)),ZY}let CY=null;function oY(){return null!==CY&&0!==CY.byteLength||(CY=new Uint8Array(jY.memory.buffer)),CY}let FY=new Array(1024).fill(void 0);FY.push(void 0,null,!0,!1);let xY=FY.length;function KY(YY,QY){const bY=QY(4*YY.length,4)>>>0;return fY().set(YY,bY/4),cY=YY.length,bY}function eY(YY,QY,bY){if(void 0===bY){const bY=mY.encode(YY),lY=QY(bY.length,1)>>>0;return oY().subarray(lY,lY+bY.length).set(bY),cY=bY.length,lY}let lY=YY.length,HY=QY(lY,1)>>>0;const vY=oY();let qY=0;for(;qY<lY;qY++){const QY=YY.charCodeAt(qY);if(QY>127)break;vY[HY+qY]=QY}if(qY!==lY){0!==qY&&(YY=YY.slice(qY)),HY=bY(HY,lY,lY=qY+3*YY.length,1)>>>0;const QY=oY().subarray(HY+qY,HY+lY);qY+=mY.encodeInto(YY,QY).written,HY=bY(HY,lY,qY,1)>>>0}return cY=qY,HY}function DY(YY){const QY=function(YY){return FY[YY]}(YY);return function(YY){YY<1028||(FY[YY]=xY,xY=YY)}(YY),QY}let GY=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});GY.decode();const AY=2146435072;let LY=0;const mY=new TextEncoder;"encodeInto"in mY||(mY.encodeInto=function(YY,QY){const bY=mY.encode(YY);return QY.set(bY),{read:YY.length,written:bY.length}});let PY,rY,jY,cY=0;function hY(YY,QY){return rY=YY,jY=YY.exports,PY=QY,VY=null,ZY=null,CY=null,jY.wg1m(),jY}function wY(YY){if(void 0!==jY)return jY;void 0!==YY&&(Object.getPrototypeOf(YY)===Object.prototype?({module:YY}=YY):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const QY=vY();YY instanceof WebAssembly.Module||(YY=new WebAssembly.Module(YY));return hY(new WebAssembly.Instance(YY,QY),YY)}async function dY(YY){if(void 0!==jY)return jY;void 0!==YY&&(Object.getPrototypeOf(YY)===Object.prototype?({module_or_path:YY}=YY):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const QY=vY();("string"===typeof YY||"function"===typeof Request&&YY instanceof Request||"function"===typeof URL&&YY instanceof URL)&&(YY=fetch(YY));const{instance:bY,module:lY}=await async function(YY,QY){if("function"===typeof Response&&YY instanceof Response){if(!YY.ok)throw new Error(`failed to fetch Wasm: ${YY.status} ${YY.statusText} fetching \'${YY.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(YY,QY)}catch(bY){if(!function(YY){switch(YY){case"basic":case"cors":case"default":return!0}return!1}(YY.type)||"application/wasm"===YY.headers.get("Content-Type"))throw bY;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",bY)}const lY=await YY.arrayBuffer();return await WebAssembly.instantiate(lY,QY)}{const bY=await WebAssembly.instantiate(YY,QY);return bY instanceof WebAssembly.Instance?{instance:bY,module:YY}:bY}}(await YY,QY);return hY(bY,lY)}let gY=null,zY=null;function iY(YY){if(null!==zY)throw zY;if(null===gY)try{const{memory:bY}=wY({module:YY});gY={wasm:QY,memory:bY}}catch(bY){throw zY=function(YY,QY){return new Error(`${YY}: ${QY instanceof Error?`${QY.name}: ${QY.message}`:String(QY)}`,{cause:QY})}("instantiate",bY),zY}return gY}function uY(YY){return YY instanceof Error?YY.message:String(YY)}const OY=0,WY=1,tY=2,EY=3,UY=4;Error;function NY(YY){return`the texture module didn\'t load (${uY(YY)})`}function IY(YY){return""===YY?[]:YY.split("\\0")}const sY=self;let nY=null,MY=null,aY=OY,XY=0;function TY(YY){const QY=performance.now();var bY,lY;(YY!==aY||QY-XY>=1e3)&&(aY=YY,XY=QY,sY.postMessage({type:"progress",stage:YY,wasmBytes:null!==(bY=null===(lY=MY)||void 0===lY?void 0:lY.buffer.byteLength)&&void 0!==bY?bY:0}))}const{FileReaderSync:RY}=self;function SY(YY){return(new RY).readAsDataURL(new Blob([YY],{type:"image/png"}))}function JY(YY,QY){sY.postMessage({type:"sheet",sheet:YY,pixels:QY},[QY.buffer])}function kY(YY){let QY;TY(WY);try{QY=iY(YY.module)}catch(qY){return void sY.postMessage({type:"failed",reason:NY(qY),moduleLoad:!0})}MY=QY.memory,TY(tY);const{assets:bY,layerCap:lY,warnings:HY,generator:vY}=function(YY,QY,bY,lY,HY,vY,qY){var BY;const{wasm:VY,memory:yY}=YY,{strings:pY,blocks:ZY,numbers:fY,index:CY,armour:oY}=QY,FY=new VY.HQ(pY,ZY,fY,CY,oY,bY),xY=lY.sources.map((YY=>(null===vY||void 0===vY||vY(tY),FY.ll(YY)))),KY=new Uint32Array(2*lY.sourceOfName.length);for(const[cY,hY]of lY.sourceOfName.entries())KY[2*cY]=cY,KY[2*cY+1]=xY[hY];FY.sZ(lY.names,KY),null===vY||void 0===vY||vY(EY),FY.WZ(HY,null!==(BY=null===qY||void 0===qY?void 0:qY.layers)&&void 0!==BY?BY:0),null===vY||void 0===vY||vY(UY);const eY={};for(const[cY,hY]of IY(FY.IZ()).entries())null===vY||void 0===vY||vY(UY),eY[hY]=FY.tZ(cY);const DY={},GY=FY.LH(),AY=new Map;for(const[cY,hY]of IY(FY.MH()).entries()){const YY=GY[cY];AY.has(YY)||(null===vY||void 0===vY||vY(UY),AY.set(YY,FY.tZ(YY))),DY[hY]=AY.get(YY)}FY.gZ();const LY=Array.from(FY.cZ()),mY=[],PY=[],rY=(YY,QY)=>new Uint8ClampedArray(yY.buffer,YY,QY).slice();if(qY){for(let YY=0;YY<LY.length;YY++)null===vY||void 0===vY||vY(UY),FY.dZ(YY),FY.wZ(),mY.push(qY.dataUrl(new Uint8Array(yY.buffer,FY.uZ(),FY.MZ()))),qY.onSheet(YY,rY(FY.hZ(),FY.nZ()));FY.iZ()}const jY=FY.OZ();for(let cY=jY;cY<jY+FY.MB();cY++)null===vY||void 0===vY||vY(UY),mY.push(FY.tZ(cY)),PY.push(rY(FY.UZ(cY),FY.EZ(cY)));return{assets:{rotatedBlockTextures:eY,animatedBlockTextures:DY,blockAtlasArr:mY,blockAtlasPixels:PY,armourAtlas:FY.tZ(FY.pq()),imagesPerAtlas:LY,blockAtlasWidth:FY.jZ()},layerCap:FY.NZ()?HY:0,warnings:FY.warnings(),generator:FY}}(QY,YY.inputs,YY.isDefaultPack,{sources:YY.sources,names:YY.names,sourceOfName:YY.sourceOfName},YY.maxLayerWidth,TY,YY.sheetLayers>0?{layers:YY.sheetLayers,onSheet:JY,dataUrl:SY}:void 0);nY=vY,sY.postMessage({type:"required",assets:bY,layerCap:lY,warnings:HY},bY.blockAtlasPixels.map((YY=>YY.buffer)))}self.onmessageerror=()=>{sY.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=YY=>{let{data:QY}=YY;try{"required"===QY.type?kY(QY):function(){if(!nY)throw new Error("No required assets to follow");const{colours:YY,warnings:QY}=function(YY){return YY.zZ(),{colours:{blocks:YY.UV(),counts:YY.sy(),values:YY.op()},warnings:YY.warnings()}}(nY);sY.postMessage({type:"optional",...YY,warnings:QY},[YY.counts.buffer,YY.values.buffer])}()}catch(bY){const YY=uY(bY),QY=bY instanceof WebAssembly.RuntimeError?`wasm trapped (${YY})`:YY;sY.postMessage({type:"failed",reason:QY,stack:bY instanceof Error?bY.stack:void 0})}}})();', "Worker", void 0, bY.p + "generation.worker.993bd891.worker.js")
    }
    var VY = bY(3230),
      yY = bY(40813),
      pY = bY(9438);
    let ZY = null;

    function fY() {
      return ZY ??= (async () => (0, yY.e)((() => (0, VY.B)(new URL(new URL(new bY.U(bY(40821)).href, globalThis.location?.href).href), (0, pY.c)("bloxd_wasm_textures", "optional")))))().catch((YY => {
        throw function(YY, QY) {
          return new Error(`${YY}: ${QY instanceof Error?`${QY.name}: ${QY.message}`:String(QY)}`, {
            cause: QY
          })
        }((0, VY.I)(YY), YY)
      })), ZY
    }
    var CY = bY(3224),
      oY = (bY(37938), bY(5873), bY(5866));
    bY(2345), bY(40804), bY(40810);
    bY(1021);

    function FY() {
      return "undefined" === typeof WebAssembly
    }
    var xY = bY(5887),
      KY = bY(5879),
      eY = bY(5843);

    function DY(YY) {
      return "" === YY ? [] : YY.split("\0")
    }

    function GY(YY) {
      if ("" !== YY)
        for (const QY of YY.split("\n")) console.error(QY)
    }

    function AY(YY, QY) {
      return async function(YY, QY) {
        const bY = Object.keys(YY),
          lY = [],
          HY = new Map,
          vY = new Uint32Array(bY.length);
        for (const [qY, BY] of bY.entries()) {
          const {
            url: QY
          } = YY[BY];
          HY.has(QY) || (HY.set(QY, lY.length), lY.push(QY)), vY[qY] = HY.get(QY)
        }
        return {
          sources: await QY(lY),
          names: bY.join("\0"),
          sourceOfName: vY
        }
      }(YY, (async YY => {
        const bY = await async function(YY, QY) {
          const bY = new AbortController,
            lY = () => {
              bY.abort()
            };
          QY.addEventListener("abort", lY);
          try {
            const QY = await Promise.all(YY.map((async YY => {
              try {
                const QY = await fetch(YY, {
                  signal: bY.signal
                });
                if (!QY.ok) throw new Error(`HTTP ${QY.status}`);
                return [YY, await QY.blob()]
              } catch (QY) {
                throw bY.abort(), new xY.m(xY.j.Fetch, `fetching ${YY} failed: ${(0,KY.g)(QY)}`)
              }
            })));
            return new Map(QY)
          } finally {
            QY.removeEventListener("abort", lY)
          }
        }(YY.filter((YY => !YY.startsWith("data:"))), QY);
        return Promise.all(YY.map((YY => {
          var QY;
          return (0, eY.e)(null !== (QY = bY.get(YY)) && void 0 !== QY ? QY : YY)
        })))
      }))
    }

    function LY(YY, QY) {
      const bY = xY.m.from(YY, QY ? xY.j.Optional : xY.j.Error);
      return bY.code !== xY.j.Fetch && bY.code !== xY.j.Error && (0, oY.e)(bY.message), bY
    }

    function mY(YY) {
      return YY.message ? new Error(`the texture worker failed: ${YY.message}`) : new xY.m(xY.j.Load, "the texture worker failed to start")
    }
    class PY {
      constructor(YY) {
        this.worker = YY, this.failure = void 0, this.abandonStep = null, YY.addEventListener("error", (YY => {
          YY.preventDefault(), this.failure ??= mY(YY)
        }))
      }
      static async generateRequired(YY, QY, bY, vY) {
        let qY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xY.e,
          VY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const yY = function() {
          if (FY()) return "this browser has no WebAssembly";
          const YY = (0, CY.m)();
          return "compile" === YY || "instantiate" === YY ? `the core wasm didn't load here (${(0,CY.f)()})` : null
        }();
        if (null !== yY) throw LY(new xY.m(xY.j.Load, yY), !1);
        let pY;
        const ZY = new AbortController;
        try {
          pY = new PY(function() {
            try {
              return new BY
            } catch (YY) {
              throw new xY.m(xY.j.Load, `the texture worker failed to start: ${(0,KY.g)(YY)}`)
            }
          }());
          const yY = fY().catch((YY => {
              throw new xY.m(xY.j.Load, function(YY) {
                return `the texture module didn't load (${(0,KY.g)(YY)})`
              }(YY))
            })),
            CY = (async () => {
              const vY = function(YY, QY, bY) {
                const lY = [],
                  HY = new Map,
                  vY = YY => {
                    let QY = HY.get(YY);
                    return void 0 === QY && (QY = lY.length, lY.push(YY), HY.set(YY, QY)), QY
                  },
                  qY = [],
                  BY = [],
                  VY = new Map,
                  yY = (YY, QY) => {
                    const bY = "object" === typeof YY && null !== YY && "animTextures" in YY ? YY.animTextures : void 0;
                    if (!Array.isArray(bY) || !bY.every((YY => "string" === typeof YY))) throw new Error(`Block ${QY} has textureInfo the encoding doesn't cover`);
                    qY.push(bY.length, ...bY.map(vY))
                  };
                let pY = 0;
                for (const CY in YY) {
                  const QY = YY[CY];
                  qY.push(vY(CY));
                  const bY = (QY.transTex ? 1 : 0) | (QY.aZ ? 2 : 0) | (QY.particlesIgnoreBlack ? 4 : 0),
                    lY = "string" === typeof QY.itemTexture ? vY(QY.itemTexture) : 4294967295,
                    HY = `${bY},${lY}`,
                    ZY = QY.textureInfo,
                    fY = VY.get(ZY);
                  if ((null === fY || void 0 === fY ? void 0 : fY.fields) !== HY)
                    if (VY.set(ZY, {
                        entry: pY++,
                        fields: HY
                      }), qY.push(1, bY, lY), "string" === typeof ZY) qY.push(1, vY(ZY));
                    else if (Array.isArray(ZY)) {
                    qY.push(3, ZY.length);
                    for (const YY of ZY) "string" === typeof YY ? qY.push(0, vY(YY)) : "number" === typeof YY ? (qY.push(2, BY.length), BY.push(YY)) : (qY.push(1), yY(YY, CY))
                  } else ZY ? (qY.push(2), yY(ZY, CY)) : qY.push(0);
                  else qY.push(0, fY.entry), pY++
                }
                const ZY = [];
                for (const CY in QY) ZY.push(vY(CY), QY[CY]);
                const fY = new Uint32Array(bY.map(vY));
                return {
                  strings: lY.join("\0"),
                  blocks: new Uint32Array(qY),
                  numbers: new Float64Array(BY),
                  index: new Uint32Array(ZY),
                  armour: fY
                }
              }(YY, QY, lY.c.map(HY.e));
              return {
                inputs: vY,
                sources: await AY(bY, ZY.signal)
              }
            })(),
            [oY, {
              inputs: FY,
              sources: eY
            }] = await Promise.all([yY, CY]),
            DY = [FY.blocks.buffer, FY.numbers.buffer, FY.index.buffer, FY.armour.buffer, eY.sourceOfName.buffer];
          for (const YY of eY.sources) DY.push(YY.buffer);
          const LY = [],
            {
              assets: mY,
              layerCap: rY,
              warnings: jY
            } = await pY.request({
              type: "required",
              module: oY,
              inputs: FY,
              isDefaultPack: vY,
              maxLayerWidth: qY,
              sheetLayers: VY,
              ...eY
            }, DY, ((YY, QY) => {
              LY[YY] = QY
            }));
          return VY > 0 && (mY.blockAtlasPixels = function(YY, QY) {
            const bY = [];
            for (let lY = 0; lY < QY; lY++) {
              const HY = YY[lY];
              if (void 0 === HY) throw new Error(`the texture worker's sheet ${lY} of ${QY} didn't arrive`);
              bY.push(HY)
            }
            return bY
          }(LY, mY.imagesPerAtlas.length)), GY(jY), {
            assets: mY,
            layerCap: rY,
            worker: pY
          }
        } catch (eY) {
          var oY;
          throw ZY.abort(), null === (oY = pY) || void 0 === oY || oY.terminate(), LY(eY, !1)
        }
      }
      async generateOptional() {
        let YY;
        try {
          YY = await this.request({
            type: "optional"
          }, [])
        } catch (QY) {
          throw LY(QY, !0)
        } finally {
          this.terminate()
        }
        return GY(YY.warnings),
          function(YY) {
            let {
              blocks: QY,
              counts: bY,
              values: lY
            } = YY;
            const HY = {};
            let vY = 0;
            for (const [qY, BY] of DY(QY).entries()) {
              const YY = [];
              for (let QY = 0; QY < bY[qY]; QY++, vY += 3) YY.push([lY[vY], lY[vY + 1], lY[vY + 2]]);
              HY[BY] = YY
            }
            return HY
          }(YY)
      }
      terminate() {
        var YY;
        this.worker.terminate(), null === (YY = this.abandonStep) || void 0 === YY || YY.call(this)
      }
      request(YY, QY, bY) {
        return new Promise(((lY, HY) => {
          if (void 0 !== this.failure) return void HY(this.failure);
          let vY = xY.n.None,
            qY = 0,
            BY = null;
          const VY = () => {
            var YY;
            null === (YY = BY) || void 0 === YY || YY.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            VY(), HY(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = QY => {
            let {
              data: yY
            } = QY;
            var pY;
            if ("progress" === yY.type) return vY = yY.stage, qY = yY.wasmBytes, void(null === (pY = BY) || void 0 === pY || pY.restart(vY === xY.n.Generating ? xY.f : xY.g));
            "sheet" === yY.type && bY ? bY(yY.sheet, yY.pixels) : (VY(), "failed" === yY.type ? HY(yY.moduleLoad ? new xY.m(xY.j.Load, yY.reason) : function(YY, QY) {
              let {
                reason: bY,
                stack: lY
              } = YY;
              const HY = new Error(rY(bY, QY));
              void 0 !== lY && (HY.stack = lY);
              return HY
            }(yY, qY)) : yY.type !== YY.type ? HY(new Error(`the texture worker answered ${yY.type} to ${YY.type}`)) : lY(yY))
          }, this.worker.onerror = YY => {
            VY(), HY(mY(YY))
          }, this.worker.onmessageerror = () => {
            VY(), HY(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(YY, QY), BY = (0, xY.r)((() => {
              VY();
              const QY = new xY.m("required" === YY.type ? `${xY.j.Stalled}${vY}` : xY.j.Optional, rY("the texture worker stopped responding", qY));
              HY(QY)
            }))
          } catch (yY) {
            VY(), HY(yY)
          }
        }))
      }
    }

    function rY(YY, QY) {
      return QY > 0 ? `${YY}, its module's memory ${Math.round(QY/2**20)} MiB` : YY
    }
  },
  40804: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      e: () => HY,
      f: () => vY
    });
    const lY = 1024,
      HY = 1024 * lY;

    function vY(YY) {
      return (YY / HY).toFixed(1)
    }
  },
  40810: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      f: () => vY,
      j: () => yY
    });
    var lY = bY(4);
    const HY = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function vY(YY) {
      if (YY instanceof WebAssembly.RuntimeError) return !0;
      const QY = YY instanceof Error ? YY.stack : void 0;
      return "string" === typeof QY && HY.test(QY)
    }
    const qY = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function BY(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(YY instanceof Error) || !qY.test(YY.message)) return {};
      if (!("detached" in bY)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, lY.T)(null === (QY = (0, lY.L)(bY, "detached")) || void 0 === QY ? void 0 : QY.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const VY = 500;

    function yY(YY) {
      let QY = "[object Object]";
      try {
        QY = String(YY)
      } catch {}
      if ("[object Object]" !== QY) return QY;
      try {
        var bY, lY;
        return null !== (bY = null === (lY = JSON.stringify(YY)) || void 0 === lY ? void 0 : lY.slice(0, VY)) && void 0 !== bY ? bY : QY
      } catch {
        return QY
      }
    }
  },
  40798: YY => {
    YY.exports = function(YY, QY, bY, lY) {
      var HY = self || window;
      try {
        try {
          var vY;
          try {
            vY = new HY.Blob([YY])
          } catch (yY) {
            (vY = new(HY.BlobBuilder || HY.WebKitBlobBuilder || HY.MozBlobBuilder || HY.MSBlobBuilder)).append(YY), vY = vY.getBlob()
          }
          var qY = HY.URL || HY.webkitURL,
            BY = qY.createObjectURL(vY),
            VY = new HY[QY](BY, bY);
          return qY.revokeObjectURL(BY), VY
        } catch (yY) {
          return new HY[QY]("data:application/javascript,".concat(encodeURIComponent(YY)), bY)
        }
      } catch (yY) {
        if (!lY) throw Error("Inline worker is not supported");
        return new HY[QY](lY, bY)
      }
    }
  },
  40821: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bloxd_wasm_textures_bg.021a33c406d00670b3ff.wasm"
  },
  40813: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      f: () => yY,
      i: () => pY,
      k: () => vY
    });
    var lY = bY(3242);
    let HY = null;

    function vY() {
      if (null === HY) {
        const YY = (0, lY.h)((YY => {
          YY()
        }));
        HY = {
          core: YY,
          optional: YY
        }
      }
    }

    function qY(YY) {
      return (0, lY.h)((QY => {
        const bY = () => {
          QY()
        };
        (0, lY.t)(YY, bY, bY)
      }))
    }

    function BY(YY, QY) {
      return (0, lY.h)(((bY, HY) => {
        const vY = () => {
          let YY;
          try {
            YY = QY()
          } catch (vY) {
            return void HY(vY)
          }(0, lY.t)(YY, bY, HY)
        };
        (0, lY.t)(YY, vY, vY)
      }))
    }

    function VY(YY) {
      if (null === HY) return YY();
      const QY = BY(HY.core, YY);
      return HY.core = qY(QY), QY
    }

    function yY(YY) {
      if (null === HY) return YY();
      const QY = HY.optional,
        bY = BY((0, lY.h)((YY => {
          const bY = () => {
              YY()
            },
            vY = () => {
              (0, lY.t)((0, lY.h)((YY => {
                const QY = () => {
                  const bY = HY?.core;
                  if (void 0 === bY) return void YY();
                  const vY = () => {
                    HY?.core === bY ? YY() : QY()
                  };
                  (0, lY.t)(bY, vY, vY)
                };
                QY()
              })), bY, bY)
            };
          (0, lY.t)(QY, vY, vY)
        })), YY);
      return HY.optional = qY(bY), bY
    }

    function pY() {
      return null !== HY
    }
  },
  9438: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(3230);
    const HY = {
      bloxd_wasm: () => "7f3573e9f7afb2acc6caf120b21c301267375724720917da1b7d4b5d4a507a3c",
      bloxd_wasm_client: () => "b1922ffd6621a4bdfc5eba8176433a765fd6a90e0c07f00b5903cbfb80a43d92",
      bloxd_wasm_workers: () => "09ce7ac5f10604816afc4d1c358e313dc81cc176bea6b865bd32d2f5e6919482",
      bloxd_wasm_models: () => "f6fdaacc81b87fcad534b8ad013367032a7ab86194ccbe669c3a9b5bdff185c0",
      bloxd_wasm_webgpu: () => "ad528ce1cc5e237aa43b21e66ed3cc1c26e70c2652a358ce0f4f09b3c03e5844",
      bloxd_wasm_webgl: () => "5d7fb9495aa4c42817a1f5df99d92aa647bff4db45f9b4c4164509f4d5b57581",
      bloxd_wasm_webgl1: () => "9897639cdbff287b19f3d7158671449eda890a2a49f13d5d451035707a3c8673",
      bloxd_wasm_replay: () => "c110ba8ebef9c6e368bf946fd3b7972f562da29c4bd2e9e930434cde319a9837",
      bloxd_wasm_recorder: () => "e5c9f1ee3f6ed8b915104df993984debe2790995d152e3edbf2787257da970d9",
      bloxd_wasm_anim: () => "4100e1505bc1179a4f171de0a8090658374565b9556afc282f0edfcb6e80649e",
      bloxd_wasm_textures: () => "aeb95a1281ad2e0a85565344bd0b5321c2fb4d9e9564df7be27b8e6c495e7bd9",
      bloxd_wasm_shader_pack: () => "3229dd24b229d54bc5e00b51770ceec933bc2c2591f16cfc04138bdfbad33aff"
    };
    var vY = bY(7289);

    function qY(YY, QY) {
      const bY = Object.prototype.hasOwnProperty.call(HY, YY) ? HY[YY]() : void 0;
      if (void 0 !== bY) return {
        sha256: bY,
        onMismatch: () => {
          (0, vY.m)(YY, QY)
        },
        onReloaded: () => {
          (0, vY.m)(YY, "reload")
        }
      };
      throw new lY.k(`${YY} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);