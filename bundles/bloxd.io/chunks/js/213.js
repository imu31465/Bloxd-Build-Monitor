export const id = 213;
export const ids = [213];
export const modules = {
  10418: (XX, RX) => {
    RX.discordURLBuilder = function(XX) {
      var RX;
      const CX = (null === (RX = null === window || void 0 === window ? void 0 : window.location) || void 0 === RX ? void 0 : RX.hostname) || "localhost",
        fX = XX.hostname.split("."),
        aX = !XX.hostname.includes("trycloudflare.com") && !XX.hostname.includes("discordsays.com") && fX.length > 2 ? `/${fX[0]}` : "";
      return XX.pathname.startsWith("/.proxy") ? `${XX.protocol}//${CX}${aX}${XX.pathname}${XX.search}` : `${XX.protocol}//${CX}/.proxy/colyseus${aX}${XX.pathname}${XX.search}`
    }
  },
  10413: (XX, RX, CX) => {
    var fX, aX, nX, AX, oX = CX(10321),
      iX = CX(10416),
      LX = CX(10376);
    fX = new WeakMap, aX = new WeakMap, nX = new WeakMap, AX = new WeakMap, RX.Auth = class {
      constructor(XX) {
        this.http = XX, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, fX.set(this, !1), aX.set(this, void 0), nX.set(this, void 0), AX.set(this, LX.createNanoEvents()), iX.getItem(this.settings.key, (XX => this.token = XX))
      }
      set token(XX) {
        this.http.authToken = XX
      }
      get token() {
        return this.http.authToken
      }
      onChange(XX) {
        const RX = oX.__classPrivateFieldGet(this, AX, "f").on("change", XX);
        return oX.__classPrivateFieldGet(this, fX, "f") || oX.__classPrivateFieldSet(this, aX, new Promise(((XX, RX) => {
          this.getUserData().then((XX => {
            this.emitChange(Object.assign(Object.assign({}, XX), {
              token: this.token
            }))
          })).catch((XX => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            XX()
          }))
        })), "f"), oX.__classPrivateFieldSet(this, fX, !0, "f"), RX
      }
      getUserData() {
        return oX.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(XX, RX, CX) {
        return oX.__awaiter(this, void 0, void 0, (function*() {
          const fX = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: XX,
              password: RX,
              options: CX
            }
          })).data;
          return this.emitChange(fX), fX
        }))
      }
      signInWithEmailAndPassword(XX, RX) {
        return oX.__awaiter(this, void 0, void 0, (function*() {
          const CX = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: XX,
              password: RX
            }
          })).data;
          return this.emitChange(CX), CX
        }))
      }
      signInAnonymously(XX) {
        return oX.__awaiter(this, void 0, void 0, (function*() {
          const RX = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: XX
            }
          })).data;
          return this.emitChange(RX), RX
        }))
      }
      sendPasswordResetEmail(XX) {
        return oX.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: XX
            }
          })).data
        }))
      }
      signInWithProvider(XX) {
        return oX.__awaiter(this, arguments, void 0, (function*(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((CX, fX) => {
            const aX = RX.width || 480,
              AX = RX.height || 768,
              iX = this.token ? `?token=${this.token}` : "",
              LX = `Login with ${XX[0].toUpperCase()+XX.substring(1)}`,
              cX = this.http.client.getHttpEndpoint(`${RX.prefix||`${this.settings.path}/provider`}/${XX}${iX}`),
              dX = screen.width / 2 - aX / 2,
              hX = screen.height / 2 - AX / 2;
            oX.__classPrivateFieldSet(this, nX, window.open(cX, LX, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + aX + ", height=" + AX + ", top=" + hX + ", left=" + dX), "f");
            const PX = XX => {
                void 0 === XX.data.user && void 0 === XX.data.token || (clearInterval(GX), oX.__classPrivateFieldGet(this, nX, "f").close(), oX.__classPrivateFieldSet(this, nX, void 0, "f"), window.removeEventListener("message", PX), void 0 !== XX.data.error ? fX(XX.data.error) : (CX(XX.data), this.emitChange(XX.data)))
              },
              GX = setInterval((() => {
                oX.__classPrivateFieldGet(this, nX, "f") && !oX.__classPrivateFieldGet(this, nX, "f").closed || (oX.__classPrivateFieldSet(this, nX, void 0, "f"), fX("MX"), window.removeEventListener("message", PX))
              }), 200);
            window.addEventListener("message", PX)
          }))
        }))
      }
      signOut() {
        return oX.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(XX) {
        void 0 !== XX.token && (this.token = XX.token, null === XX.token ? iX.removeItem(this.settings.key) : iX.setItem(this.settings.key, XX.token)), oX.__classPrivateFieldGet(this, AX, "f").emit("change", XX)
      }
    }
  },
  10319: (XX, RX, CX) => {
    var fX, aX = CX(10321),
      nX = CX(10324),
      AX = CX(10333),
      oX = CX(10404),
      iX = CX(10413),
      LX = CX(10418);
    class cX extends Error {
      constructor(XX, RX) {
        super(XX), this.code = RX, this.name = "MatchMakeError", Object.setPrototypeOf(this, cX.prototype)
      }
    }
    const dX = "undefined" !== typeof window && "undefined" !== typeof(null === (fX = null === window || void 0 === window ? void 0 : window.location) || void 0 === fX ? void 0 : fX.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class hX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dX,
          RX = arguments.length > 1 ? arguments[1] : void 0;
        var CX, fX;
        if ("string" === typeof XX) {
          const RX = XX.startsWith("/") ? new URL(XX, dX) : new URL(XX),
            CX = "https:" === RX.protocol || "wss:" === RX.protocol,
            fX = Number(RX.port || (CX ? 443 : 80));
          this.settings = {
            hostname: RX.hostname,
            pathname: RX.pathname,
            port: fX,
            secure: CX,
            searchParams: RX.searchParams.toString() || void 0
          }
        } else void 0 === XX.port && (XX.port = XX.secure ? 443 : 80), void 0 === XX.pathname && (XX.pathname = ""), this.settings = XX;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new oX.HTTP(this, (null === RX || void 0 === RX ? void 0 : RX.headers) || {}), this.auth = new iX.Auth(this.http), this.urlBuilder = null === RX || void 0 === RX ? void 0 : RX.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (fX = null === (CX = null === window || void 0 === window ? void 0 : window.location) || void 0 === CX ? void 0 : CX.hostname) || void 0 === fX ? void 0 : fX.includes("discordsays.com")) && (this.urlBuilder = LX.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(XX) {
        return aX.__awaiter(this, arguments, void 0, (function*(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            CX = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", XX, RX, CX)
        }))
      }
      create(XX) {
        return aX.__awaiter(this, arguments, void 0, (function*(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            CX = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", XX, RX, CX)
        }))
      }
      join(XX) {
        return aX.__awaiter(this, arguments, void 0, (function*(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            CX = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", XX, RX, CX)
        }))
      }
      joinById(XX) {
        return aX.__awaiter(this, arguments, void 0, (function*(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            CX = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", XX, RX, CX)
        }))
      }
      reconnect(XX, RX) {
        return aX.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof XX && "string" === typeof RX) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [CX, fX] = XX.split(":");
          if (!CX || !fX) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", CX, {
            reconnectionToken: fX
          }, RX)
        }))
      }
      consumeSeatReservation(XX, RX, CX) {
        return aX.__awaiter(this, void 0, void 0, (function*() {
          const fX = this.createRoom(XX.room.name, RX);
          fX.roomId = XX.room.roomId, fX.sessionId = XX.sessionId;
          const AX = {
            sessionId: fX.sessionId
          };
          XX.reconnectionToken && (AX.reconnectionToken = XX.reconnectionToken);
          const oX = CX || fX;
          return fX.connect(this.buildEndpoint(XX.room, AX, XX.protocol), XX.devMode && (() => aX.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${fX.roomId}'...`);
            let CX = 0;
            const nX = () => aX.__awaiter(this, void 0, void 0, (function*() {
              CX++;
              try {
                yield this.consumeSeatReservation(XX, RX, oX), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${fX.roomId}'`)
              } catch (aX) {
                CX < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${CX} out of 8)`), setTimeout(nX, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(nX, 2e3)
          }))), oX, XX, this.http.headers), new Promise(((XX, RX) => {
            const CX = (XX, CX) => RX(new nX.ServerError(XX, CX));
            oX.onError.once(CX), oX.onJoin.once((() => {
              oX.onError.remove(CX), setTimeout((() => {
                try {
                  const XX = [85, 117, 234, 34, 168, 75, 206, 104, 132, 71, 112, 106, 82, 168, 228, 182, 49, 12, 225, 52];
                  XX && oX.xZ(128, new Uint8Array(XX))
                } catch {}
              }), 3e3), XX(oX)
            }))
          }))
        }))
      }
      createMatchMakeRequest(XX, RX) {
        return aX.__awaiter(this, arguments, void 0, (function*(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            fX = arguments.length > 3 ? arguments[3] : void 0,
            aX = arguments.length > 4 ? arguments[4] : void 0;
          const nX = (yield this.http.post(`matchmake/${XX}/${RX}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(CX)
          })).data;
          if (nX.error) throw new cX(nX.error, nX.code);
          return "reconnect" === XX && (nX.reconnectionToken = CX.reconnectionToken), yield this.consumeSeatReservation(nX, fX, aX)
        }))
      }
      createRoom(XX, RX) {
        return new AX.Bh(XX, RX)
      }
      buildEndpoint(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          fX = this.settings.searchParams || "";
        this.http.authToken && (RX._authToken = this.http.authToken);
        for (const AX in RX) RX.hasOwnProperty(AX) && (fX += (fX ? "&" : "") + `${AX}=${RX[AX]}`);
        "h3" === CX && (CX = "http");
        let aX = this.settings.secure ? `${CX}s://` : `${CX}://`;
        XX.publicAddress ? aX += `${XX.publicAddress}` : aX += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const nX = `${aX}/${XX.processId}/${XX.roomId}?${fX}`;
        return this.urlBuilder ? this.urlBuilder(new URL(nX)) : nX
      }
      getHttpEndpoint() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const RX = XX.startsWith("/") ? XX : `/${XX}`;
        let CX = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${RX}`;
        return this.settings.searchParams && (CX += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(CX)) : CX
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    hX.VERSION = "0.16.22", RX.Client = hX, RX.MatchMakeError = cX
  },
  10336: (XX, RX, CX) => {
    var fX = CX(10344),
      aX = CX(10350);
    RX.Connection = class {
      constructor(XX) {
        if (this.events = {}, "h3" === XX) this.transport = new fX.H3TransportTransport(this.events);
        else this.transport = new aX.WebSocketTransport(this.events)
      }
      connect(XX, RX) {
        this.transport.connect.call(this.transport, XX, RX)
      }
      send(XX) {
        this.transport.send(XX)
      }
      sendUnreliable(XX) {
        this.transport.sendUnreliable(XX)
      }
      close(XX, RX) {
        this.transport.close(XX, RX)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10404: (XX, RX, CX) => {
    var fX = CX(10324);

    function aX(XX) {
      var RX = Object.create(null);
      return XX && Object.keys(XX).forEach((function(CX) {
        if ("default" !== CX) {
          var fX = Object.getOwnPropertyDescriptor(XX, CX);
          Object.defineProperty(RX, CX, fX.get ? fX : {
            enumerable: !0,
            get: function() {
              return XX[CX]
            }
          })
        }
      })), RX.default = XX, Object.freeze(RX)
    }
    var nX = aX(CX(10410));
    RX.HTTP = class {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = XX, this.headers = RX
      }
      get(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", XX, RX)
      }
      post(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", XX, RX)
      }
      del(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", XX, RX)
      }
      put(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", XX, RX)
      }
      request(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return nX[XX](this.client.getHttpEndpoint(RX), this.getOptions(CX)).catch((XX => {
          var RX;
          if (XX.aborted) throw new fX.AbortError("Request aborted");
          const CX = XX.statusCode,
            aX = (null === (RX = XX.data) || void 0 === RX ? void 0 : RX.error) || XX.statusMessage || XX.message;
          if (!CX && !aX) throw XX;
          throw new fX.ServerError(CX, aX)
        }))
      }
      getOptions(XX) {
        return XX.headers = Object.assign({}, this.headers, XX.headers), this.authToken && (XX.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (XX.withCredentials = !0), XX
      }
    }
  },
  10365: (XX, RX) => {
    var CX, fX;
    RX.Protocol = void 0, (CX = RX.Protocol || (RX.Protocol = {}))[CX.HANDSHAKE = 9] = "HANDSHAKE", CX[CX.JOIN_ROOM = 10] = "JOIN_ROOM", CX[CX.ERROR = 11] = "ERROR", CX[CX.LEAVE_ROOM = 12] = "LEAVE_ROOM", CX[CX.ROOM_DATA = 13] = "ROOM_DATA", CX[CX.ROOM_STATE = 14] = "ROOM_STATE", CX[CX.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", CX[CX.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", CX[CX.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", RX.ErrorCode = void 0, (fX = RX.ErrorCode || (RX.ErrorCode = {}))[fX.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", fX[fX.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", fX[fX.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", fX[fX.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", fX[fX.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", fX[fX.AUTH_FAILED = 4215] = "AUTH_FAILED", fX[fX.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10333: (XX, RX, CX) => {
    var fX = CX(10336),
      aX = CX(10365),
      nX = CX(10368),
      AX = CX(10376),
      oX = CX(10381),
      iX = CX(10347),
      LX = CX(10390),
      cX = CX(10324),
      dX = CX(10398);
    class hX {
      constructor(XX, RX) {
        this.onStateChange = oX.createSignal(), this.onError = oX.createSignal(), this.jW = oX.createSignal(), this.onJoin = oX.createSignal(), this.hasJoined = !1, this.onMessageHandlers = AX.createNanoEvents(), this.roomId = null, this.name = XX, this.packr = new dX.Packr, this.packr.encode(void 0), RX && (this.lT = new(nX.getSerializer("schema")), this.rootSchema = RX, this.lT.state = new RX), this.onError(((XX, RX) => {
          var CX;
          return null === (CX = console.warn) || void 0 === CX ? void 0 : CX.call(console, `colyseus.js - onError => (${XX}) ${RX}`)
        })), this.jW((() => this.qT()))
      }
      connect(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          aX = arguments.length > 3 ? arguments[3] : void 0,
          nX = arguments.length > 4 ? arguments[4] : void 0;
        const AX = new fX.Connection(aX.protocol);
        if (CX.connection = AX, AX.events.onmessage = hX.prototype.onMessageCallback.bind(CX), AX.events.onclose = function(XX) {
            var fX;
            if (!CX.hasJoined) return null === (fX = console.warn) || void 0 === fX || fX.call(console, `Room connection was closed unexpectedly (${XX.code}): ${XX.reason}`), void CX.onError.invoke(XX.code, XX.reason);
            XX.code === cX.CloseCode.DEVMODE_RESTART && RX ? RX() : (CX.jW.invoke(XX.code, XX.reason), CX.destroy())
          }, AX.events.onerror = function(XX) {
            var RX;
            null === (RX = console.warn) || void 0 === RX || RX.call(console, `Room, onError (${XX.code}): ${XX.reason}`), CX.onError.invoke(XX.code, XX.reason)
          }, "h3" === aX.protocol) {
          const RX = new URL(XX);
          AX.connect(RX.origin, aX)
        } else AX.connect(XX, nX)
      }
      leave() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((RX => {
          this.jW((XX => RX(XX))), this.connection ? XX ? (this.packr.buffer[0] = aX.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.jW.invoke(cX.CloseCode.CONSENTED)
        }))
      }
      dW(XX, RX) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(XX), RX)
      }
      send(XX, RX) {
        const CX = {
          offset: 1
        };
        this.packr.buffer[0] = aX.Protocol.ROOM_DATA, "string" === typeof XX ? iX.encode.string(this.packr.buffer, XX, CX) : iX.encode.number(this.packr.buffer, XX, CX), this.packr.position = 0;
        const fX = void 0 !== RX ? this.packr.pack(RX, 2048 + CX.offset) : this.packr.buffer.subarray(0, CX.offset);
        this.connection.send(fX)
      }
      sendUnreliable(XX, RX) {
        const CX = {
          offset: 1
        };
        this.packr.buffer[0] = aX.Protocol.ROOM_DATA, "string" === typeof XX ? iX.encode.string(this.packr.buffer, XX, CX) : iX.encode.number(this.packr.buffer, XX, CX), this.packr.position = 0;
        const fX = void 0 !== RX ? this.packr.pack(RX, 2048 + CX.offset) : this.packr.buffer.subarray(0, CX.offset);
        this.connection.sendUnreliable(fX)
      }
      xZ(XX, RX) {
        const CX = {
          offset: 1
        };
        if (this.packr.buffer[0] = aX.Protocol.ROOM_DATA_BYTES, "string" === typeof XX ? iX.encode.string(this.packr.buffer, XX, CX) : iX.encode.number(this.packr.buffer, XX, CX), RX.byteLength + CX.offset > this.packr.buffer.byteLength) {
          const XX = new Uint8Array(CX.offset + RX.byteLength);
          XX.set(this.packr.buffer), this.packr.useBuffer(XX)
        }
        this.packr.buffer.set(RX, CX.offset), this.connection.send(this.packr.buffer.subarray(0, CX.offset + RX.byteLength))
      }
      get state() {
        return this.lT.getState()
      }
      qT() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.jW.clear(), this.onMessageHandlers.events = {}, this.lT instanceof LX.KU && (this.lT.Zd.root.callbacks = {})
      }
      onMessageCallback(XX) {
        const RX = new Uint8Array(XX.data),
          CX = {
            offset: 1
          },
          fX = RX[0];
        if (fX === aX.Protocol.JOIN_ROOM) {
          const XX = iX.decode.utf8Read(RX, CX, RX[CX.offset++]);
          if (this.serializerId = iX.decode.utf8Read(RX, CX, RX[CX.offset++]), !this.lT) {
            const XX = nX.getSerializer(this.serializerId);
            this.lT = new XX
          }
          RX.byteLength > CX.offset && this.lT.handshake && this.lT.handshake(RX, CX), this.reconnectionToken = `${this.roomId}:${XX}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = aX.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (fX === aX.Protocol.ERROR) {
          const XX = iX.decode.number(RX, CX),
            fX = iX.decode.string(RX, CX);
          this.onError.invoke(XX, fX)
        } else if (fX === aX.Protocol.LEAVE_ROOM) this.leave();
        else if (fX === aX.Protocol.ROOM_STATE) this.lT.setState(RX, CX), this.onStateChange.invoke(this.lT.getState());
        else if (fX === aX.Protocol.ROOM_STATE_PATCH) this.lT.patch(RX, CX), this.onStateChange.invoke(this.lT.getState());
        else if (fX === aX.Protocol.ROOM_DATA) {
          const XX = iX.decode.stringCheck(RX, CX) ? iX.decode.string(RX, CX) : iX.decode.number(RX, CX),
            fX = RX.byteLength > CX.offset ? dX.unpack(RX, {
              start: CX.offset
            }) : void 0;
          this.dispatchMessage(XX, fX)
        } else if (fX === aX.Protocol.ROOM_DATA_BYTES) {
          const XX = iX.decode.stringCheck(RX, CX) ? iX.decode.string(RX, CX) : iX.decode.number(RX, CX);
          this.dispatchMessage(XX, RX.subarray(CX.offset))
        }
      }
      dispatchMessage(XX, RX) {
        var CX;
        const fX = this.getMessageHandlerKey(XX);
        this.onMessageHandlers.events[fX] ? this.onMessageHandlers.emit(fX, RX) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", XX, RX) : null === (CX = console.warn) || void 0 === CX || CX.call(console, `colyseus.js: onMessage() not registered for type '${XX}'.`)
      }
      destroy() {
        this.lT && this.lT.teardown()
      }
      getMessageHandlerKey(XX) {
        switch (typeof XX) {
          case "string":
            return XX;
          case "number":
            return `i${XX}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    RX.Bh = hX
  },
  10416: (XX, RX, CX) => {
    var fX = CX(10321);
    let aX;

    function nX() {
      if (!aX) try {
        aX = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (XX) {}
      return aX || "undefined" === typeof globalThis.indexedDB || (aX = new AX), aX || (aX = {
        cache: {},
        setItem: function(XX, RX) {
          this.cache[XX] = RX
        },
        getItem: function(XX) {
          this.cache[XX]
        },
        removeItem: function(XX) {
          delete this.cache[XX]
        }
      }), aX
    }
    class AX {
      constructor() {
        this.dbPromise = new Promise((XX => {
          const RX = indexedDB.open("_colyseus_storage", 1);
          RX.onupgradeneeded = () => RX.result.createObjectStore("store"), RX.onsuccess = () => XX(RX.result)
        }))
      }
      tx(XX, RX) {
        return fX.__awaiter(this, void 0, void 0, (function*() {
          const CX = (yield this.dbPromise).transaction("store", XX).objectStore("store");
          return RX(CX)
        }))
      }
      setItem(XX, RX) {
        return this.tx("readwrite", (CX => CX.put(RX, XX))).then()
      }
      getItem(XX) {
        return fX.__awaiter(this, void 0, void 0, (function*() {
          const RX = yield this.tx("readonly", (RX => RX.get(XX)));
          return new Promise((XX => {
            RX.onsuccess = () => XX(RX.result)
          }))
        }))
      }
      removeItem(XX) {
        return this.tx("readwrite", (RX => RX.delete(XX))).then()
      }
    }
    RX.getItem = function(XX, RX) {
      const CX = nX().getItem(XX);
      "undefined" !== typeof Promise && CX instanceof Promise ? CX.then((XX => RX(XX))) : RX(CX)
    }, RX.removeItem = function(XX) {
      nX().removeItem(XX)
    }, RX.setItem = function(XX, RX) {
      nX().setItem(XX, RX)
    }
  },
  10376: (XX, RX) => {
    RX.createNanoEvents = () => ({
      emit(XX) {
        let RX = this.events[XX] || [];
        for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
        for (let nX = 0, AX = RX.length; nX < AX; nX++) RX[nX](...fX)
      },
      events: {},
      on(XX, RX) {
        var CX;
        return (null === (CX = this.events[XX]) || void 0 === CX ? void 0 : CX.push(RX)) || (this.events[XX] = [RX]), () => {
          var CX;
          this.events[XX] = null === (CX = this.events[XX]) || void 0 === CX ? void 0 : CX.filter((XX => RX !== XX))
        }
      }
    })
  },
  10381: (XX, RX) => {
    class CX {
      constructor() {
        this.handlers = []
      }
      register(XX) {
        return this.handlers.push(XX), this
      }
      invoke() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        this.handlers.forEach((XX => XX.apply(this, RX)))
      }
      invokeAsync() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return Promise.all(this.handlers.map((XX => XX.apply(this, RX))))
      }
      remove(XX) {
        const RX = this.handlers.indexOf(XX);
        this.handlers[RX] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    RX.EventEmitter = CX, RX.createSignal = function() {
      const XX = new CX;

      function RX(RX) {
        return XX.register(RX, null === this)
      }
      return RX.once = RX => {
        const CX = function() {
          for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
          RX.apply(this, aX), XX.remove(CX)
        };
        XX.register(CX)
      }, RX.remove = RX => XX.remove(RX), RX.invoke = function() {
        return XX.invoke(...arguments)
      }, RX.invokeAsync = function() {
        return XX.invokeAsync(...arguments)
      }, RX.clear = () => XX.clear(), RX
    }
  },
  10324: (XX, RX) => {
    var CX;
    RX.CloseCode = void 0, (CX = RX.CloseCode || (RX.CloseCode = {}))[CX.CONSENTED = 4e3] = "CONSENTED", CX[CX.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class fX extends Error {
      constructor(XX, RX) {
        super(RX), this.name = "ServerError", this.code = XX
      }
    }
    class aX extends Error {
      constructor(XX) {
        super(XX), this.name = "AbortError"
      }
    }
    RX.AbortError = aX, RX.ServerError = fX
  },
  10307: (XX, RX, CX) => {
    CX(10313);
    var fX = CX(10319),
      aX = CX(10365),
      nX = CX(10333),
      AX = CX(10413),
      oX = CX(10324),
      iX = CX(10390),
      LX = CX(10425),
      cX = CX(10368);
    cX.registerSerializer("schema", iX.KU), cX.registerSerializer("none", LX.NoneSerializer), RX.Client = fX.Client, RX.MatchMakeError = fX.MatchMakeError, Object.defineProperty(RX, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return aX.ErrorCode
      }
    }), Object.defineProperty(RX, "Protocol", {
      enumerable: !0,
      get: function() {
        return aX.Protocol
      }
    }), RX.Bh = nX.Bh, RX.Auth = AX.Auth, RX.ServerError = oX.ServerError, RX.KU = iX.KU, RX.getStateCallbacks = iX.getStateCallbacks, RX.registerSerializer = cX.registerSerializer
  },
  10313: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = XX => null !== XX && "object" === typeof XX && XX.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10425: (XX, RX) => {
    RX.NoneSerializer = class {
      setState(XX) {}
      getState() {
        return null
      }
      patch(XX) {}
      teardown() {}
      handshake(XX) {}
    }
  },
  10390: (XX, RX, CX) => {
    var fX = CX(10347);
    RX.KU = class {
      setState(XX, RX) {
        this.Zd.decode(XX, RX)
      }
      getState() {
        return this.state
      }
      patch(XX, RX) {
        return this.Zd.decode(XX, RX)
      }
      teardown() {
        this.Zd.root.clearRefs()
      }
      handshake(XX, RX) {
        this.state ? (fX.Reflection.decode(XX, RX), this.Zd = new fX.Decoder(this.state)) : (this.Zd = fX.Reflection.decode(XX, RX), this.state = this.Zd.state)
      }
    }, RX.getStateCallbacks = function(XX) {
      try {
        return fX.getDecoderStateCallbacks(XX.lT.Zd)
      } catch (RX) {
        return
      }
    }
  },
  10368: (XX, RX) => {
    const CX = {};
    RX.getSerializer = function(XX) {
      const RX = CX[XX];
      if (!RX) throw new Error("missing serializer: " + XX);
      return RX
    }, RX.registerSerializer = function(XX, RX) {
      CX[XX] = RX
    }
  },
  10344: (XX, RX, CX) => {
    var fX = CX(10321),
      aX = CX(10347);
    RX.H3TransportTransport = class {
      constructor(XX) {
        this.events = XX, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = RX.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(RX.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(XX, CX), this.wt.ready.then((XX => {
          console.log("WebTransport ready!", XX), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((XX => {
            this.reader = XX.value.readable.getReader(), this.writer = XX.value.writable.getWriter(), this.sendSeatReservation(RX.room.roomId, RX.sessionId, RX.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((XX => {
            console.error("failed to read incoming stream", XX), console.error("TODO: close the connection")
          }))
        })).catch((XX => {
          console.log("WebTransport not ready!", XX), this._close()
        })), this.wt.closed.then((XX => {
          console.log("WebTransport closed w/ success", XX), this.events.onclose({
            code: XX.closeCode,
            reason: XX.reason
          })
        })).catch((XX => {
          console.log("WebTransport closed w/ error", XX), this.events.onerror(XX), this.events.onclose({
            code: XX.closeCode,
            reason: XX.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(XX) {
        const RX = aX.encode.number(this.lengthPrefixBuffer, XX.length, {
            offset: 0
          }),
          CX = new Uint8Array(RX + XX.length);
        CX.set(this.lengthPrefixBuffer.subarray(0, RX), 0), CX.set(XX, RX), this.writer.write(CX)
      }
      sendUnreliable(XX) {
        const RX = aX.encode.number(this.lengthPrefixBuffer, XX.length, {
            offset: 0
          }),
          CX = new Uint8Array(RX + XX.length);
        CX.set(this.lengthPrefixBuffer.subarray(0, RX), 0), CX.set(XX, RX), this.unreliableWriter.write(CX)
      }
      close(XX, RX) {
        try {
          this.wt.close({
            closeCode: XX,
            reason: RX
          })
        } catch (CX) {
          console.error(CX)
        }
      }
      readIncomingData() {
        return fX.__awaiter(this, void 0, void 0, (function*() {
          let XX;
          for (; this.isOpen;) {
            try {
              XX = yield this.reader.read();
              const RX = XX.value,
                CX = {
                  offset: 0
                };
              do {
                const XX = aX.decode.number(RX, CX);
                this.events.onmessage({
                  data: RX.subarray(CX.offset, CX.offset + XX)
                }), CX.offset += XX
              } while (CX.offset < RX.length)
            } catch (RX) {
              -1 === RX.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", RX);
              break
            }
            if (XX.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return fX.__awaiter(this, void 0, void 0, (function*() {
          let XX;
          for (; this.isOpen;) {
            try {
              XX = yield this.unreliableReader.read();
              const RX = XX.value,
                CX = {
                  offset: 0
                };
              do {
                const XX = aX.decode.number(RX, CX);
                this.events.onmessage({
                  data: RX.subarray(CX.offset, CX.offset + XX)
                }), CX.offset += XX
              } while (CX.offset < RX.length)
            } catch (RX) {
              -1 === RX.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", RX);
              break
            }
            if (XX.done) break
          }
        }))
      }
      sendSeatReservation(XX, RX, CX) {
        const fX = {
            offset: 0
          },
          nX = [];
        aX.encode.string(nX, XX, fX), aX.encode.string(nX, RX, fX), CX && aX.encode.string(nX, CX, fX), this.writer.write(new Uint8Array(nX).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10350: (XX, RX, CX) => {
    var fX = CX(10357);
    const aX = globalThis.WebSocket || fX;
    RX.WebSocketTransport = class {
      constructor(XX) {
        this.events = XX
      }
      send(XX) {
        this.ws.send(XX)
      }
      sendUnreliable(XX) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(XX, RX) {
        try {
          this.ws = new aX(XX, {
            headers: RX,
            protocols: this.protocols
          })
        } catch (CX) {
          this.ws = new aX(XX, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(XX, RX) {
        this.ws.close(XX, RX)
      }
      get isOpen() {
        return this.ws.readyState === aX.OPEN
      }
    }
  },
  10357: XX => {
    XX.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10410: (XX, RX, CX) => {
    function fX(XX, RX) {
      RX.headers = XX.headers || {}, RX.statusMessage = XX.statusText, RX.statusCode = XX.status, RX.data = XX.response
    }

    function aX(XX, RX, CX) {
      return new Promise((function(aX, nX) {
        CX = CX || {};
        var AX, oX, iX, LX = new XMLHttpRequest,
          cX = CX.body,
          dX = CX.headers || {};
        for (AX in CX.timeout && (LX.timeout = CX.timeout), LX.ontimeout = LX.onerror = function(XX) {
            XX.timeout = "timeout" == XX.type, nX(XX)
          }, LX.onabort = function(XX) {
            XX.aborted = !0, nX(XX)
          }, LX.open(XX, RX.href || RX), LX.onload = function() {
            for (iX = LX.getAllResponseHeaders().trim().split(/[\r\n]+/), fX(LX, LX); oX = iX.shift();) oX = oX.split(": "), LX.headers[oX.shift().toLowerCase()] = oX.join(": ");
            if ((oX = LX.headers["content-type"]) && ~oX.indexOf("application/json")) try {
              LX.data = JSON.parse(LX.data, CX.reviver)
            } catch (XX) {
              return fX(LX, XX), nX(XX)
            }(LX.status >= 400 ? nX : aX)(LX)
          }, typeof FormData < "u" && cX instanceof FormData || cX && "object" == typeof cX && (dX["content-type"] = "application/json", cX = JSON.stringify(cX)), LX.withCredentials = !!CX.withCredentials, dX) LX.setRequestHeader(AX, dX[AX]);
        LX.send(cX), CX.signal && CX.signal.addEventListener("abort", (function() {
          LX.abort()
        }))
      }))
    }
    CX.r(RX), CX.d(RX, {
      del: () => iX,
      get: () => nX,
      patch: () => oX,
      post: () => AX,
      put: () => LX,
      send: () => aX
    });
    var nX = aX.bind(aX, "GET"),
      AX = aX.bind(aX, "POST"),
      oX = aX.bind(aX, "PATCH"),
      iX = aX.bind(aX, "DELETE"),
      LX = aX.bind(aX, "PUT")
  },
  10398: (XX, RX, CX) => {
    var fX, aX, nX;
    CX.r(RX), CX.d(RX, {
      ALWAYS: () => HR,
      C1: () => jX,
      DECIMAL_FIT: () => OR,
      DECIMAL_ROUND: () => sR,
      Decoder: () => iR,
      Encoder: () => IR,
      FLOAT32_OPTIONS: () => PR,
      NEVER: () => wR,
      Packr: () => xR,
      RESERVE_START_SPACE: () => tR,
      RESET_BUFFER_MODE: () => ER,
      REUSE_BUFFER_MODE: () => gR,
      Unpackr: () => pX,
      addExtension: () => KR,
      clearSource: () => AR,
      decode: () => hR,
      decodeIter: () => rR,
      encode: () => DR,
      encodeIter: () => XC,
      isNativeAccelerationEnabled: () => qX,
      mapsAsObjects: () => CC,
      pack: () => YR,
      roundFloat32: () => TR,
      unpack: () => cR,
      unpackMultiple: () => dR,
      useRecords: () => RC
    });
    try {
      fX = new TextDecoder
    } catch (fC) {}
    var AX = 0;
    const oX = [];
    var iX, LX, cX, dX, hX, PX = oX,
      GX = 0,
      NX = {},
      eX = 0,
      bX = 0,
      QX = [],
      TX = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class uX {}
    const jX = new uX;
    jX.name = "MessagePack 0xC1";
    var SX, zX, WX, ZX = !1,
      JX = 2;
    try {
      new Function("")
    } catch (fC) {
      JX = 1 / 0
    }
    class pX {
      constructor(XX) {
        XX && (!1 === XX.useRecords && void 0 === XX.mapsAsObjects && (XX.mapsAsObjects = !0), XX.sequential && !1 !== XX.trusted && (XX.trusted = !0, XX.structures || 0 == XX.useRecords || (XX.structures = [], XX.maxSharedStructures || (XX.maxSharedStructures = 0))), XX.structures ? XX.structures.sharedLength = XX.structures.length : XX.getStructures && ((XX.structures = []).uninitialized = !0, XX.structures.sharedLength = 0), XX.int64AsNumber && (XX.int64AsType = "number")), Object.assign(this, XX)
      }
      unpack(XX, RX) {
        if (aX) return nR((() => (AR(), this ? this.unpack(XX, RX) : pX.prototype.unpack.call(TX, XX, RX))));
        XX.buffer || XX.constructor !== ArrayBuffer || (XX = "undefined" !== typeof Buffer ? Buffer.from(XX) : new Uint8Array(XX)), "object" === typeof RX ? (nX = RX.end || XX.length, AX = RX.start || 0) : (AX = 0, nX = RX > -1 ? RX : XX.length), GX = 0, bX = 0, LX = null, PX = oX, cX = null, aX = XX;
        try {
          hX = XX.dataView || (XX.dataView = new DataView(XX.buffer, XX.byteOffset, XX.byteLength))
        } catch (fC) {
          if (aX = null, XX instanceof Uint8Array) throw fC;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (XX && "object" == typeof XX ? XX.constructor.name : typeof XX))
        }
        if (this instanceof pX) {
          if (NX = this, this.structures) return iX = this.structures, BX(RX);
          (!iX || iX.length > 0) && (iX = [])
        } else NX = TX, (!iX || iX.length > 0) && (iX = []);
        return BX(RX)
      }
      unpackMultiple(XX, RX) {
        let CX, fX = 0;
        try {
          ZX = !0;
          let aX = XX.length,
            nX = this ? this.unpack(XX, aX) : LR.unpack(XX, aX);
          if (!RX) {
            for (CX = [nX]; AX < aX;) fX = AX, CX.push(BX());
            return CX
          }
          if (!1 === RX(nX, fX, AX)) return;
          for (; AX < aX;)
            if (fX = AX, !1 === RX(BX(), fX, AX)) return
        } catch (fC) {
          throw fC.lastPosition = fX, fC.values = CX, fC
        } finally {
          ZX = !1, AR()
        }
      }
      _mergeStructures(XX, RX) {
        zX && (XX = zX.call(this, XX)), XX = XX || [], Object.isFrozen(XX) && (XX = XX.map((XX => XX.slice(0))));
        for (let CX = 0, fX = XX.length; CX < fX; CX++) {
          let RX = XX[CX];
          RX && (RX.isShared = !0, CX >= 32 && (RX.highByte = CX - 32 >> 5))
        }
        XX.sharedLength = XX.length;
        for (let CX in RX || [])
          if (CX >= 0) {
            let fX = XX[CX],
              aX = RX[CX];
            aX && (fX && ((XX.restoreStructures || (XX.restoreStructures = []))[CX] = fX), XX[CX] = aX)
          } return this.structures = XX
      }
      decode(XX, RX) {
        return this.unpack(XX, RX)
      }
    }

    function BX(XX) {
      try {
        if (!NX.trusted && !ZX) {
          let XX = iX.sharedLength || 0;
          XX < iX.length && (iX.length = XX)
        }
        let RX;
        if (NX.randomAccessStructure && aX[AX] < 64 && aX[AX] >= 32 && SX ? (RX = SX(aX, AX, nX, NX), aX = null, XX && XX.lazy || !RX || (RX = RX.toJSON()), AX = nX) : RX = MX(), cX && (AX = cX.postBundlePosition, cX = null), ZX && (iX.restoreStructures = null), AX == nX) iX && iX.restoreStructures && VX(), iX = null, aX = null, dX && (dX = null);
        else {
          if (AX > nX) throw new Error("Unexpected end of MessagePack data");
          if (!ZX) {
            let XX;
            try {
              XX = JSON.stringify(RX, ((XX, RX) => "bigint" === typeof RX ? `${RX}n` : RX)).slice(0, 100)
            } catch (fC) {
              XX = "(JSON view not available " + fC + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + XX)
          }
        }
        return RX
      } catch (fC) {
        throw iX && iX.restoreStructures && VX(), AR(), (fC instanceof RangeError || fC.message.startsWith("Unexpected end of buffer") || AX > nX) && (fC.incomplete = !0), fC
      }
    }

    function VX() {
      for (let XX in iX.restoreStructures) iX[XX] = iX.restoreStructures[XX];
      iX.restoreStructures = null
    }

    function MX() {
      let XX = aX[AX++];
      if (XX < 160) {
        if (XX < 128) {
          if (XX < 64) return XX;
          {
            let RX = iX[63 & XX] || NX.getStructures && yX()[63 & XX];
            return RX ? (RX.read || (RX.read = FX(RX, 63 & XX)), RX.read()) : XX
          }
        }
        if (XX < 144) {
          if (XX -= 128, NX.mapsAsObjects) {
            let RX = {};
            for (let CX = 0; CX < XX; CX++) {
              let XX = tX();
              "__proto__" === XX && (XX = "__proto_"), RX[XX] = MX()
            }
            return RX
          } {
            let RX = new Map;
            for (let CX = 0; CX < XX; CX++) RX.set(MX(), MX());
            return RX
          }
        } {
          XX -= 144;
          let RX = new Array(XX);
          for (let CX = 0; CX < XX; CX++) RX[CX] = MX();
          return NX.freezeData ? Object.freeze(RX) : RX
        }
      }
      if (XX < 192) {
        let RX = XX - 160;
        if (bX >= AX) return LX.slice(AX - eX, (AX += RX) - eX);
        if (0 == bX && nX < 140) {
          let XX = RX < 16 ? HX(RX) : wX(RX);
          if (null != XX) return XX
        }
        return kX(RX)
      } {
        let RX;
        switch (XX) {
          case 192:
            return null;
          case 193:
            return cX ? (RX = MX(), RX > 0 ? cX[1].slice(cX.position1, cX.position1 += RX) : cX[0].slice(cX.position0, cX.position0 -= RX)) : jX;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (RX = aX[AX++], void 0 === RX) throw new Error("Unexpected end of buffer");
            return OX(RX);
          case 197:
            return RX = hX.getUint16(AX), AX += 2, OX(RX);
          case 198:
            return RX = hX.getUint32(AX), AX += 4, OX(RX);
          case 199:
            return gX(aX[AX++]);
          case 200:
            return RX = hX.getUint16(AX), AX += 2, gX(RX);
          case 201:
            return RX = hX.getUint32(AX), AX += 4, gX(RX);
          case 202:
            if (RX = hX.getFloat32(AX), NX.useFloat32 > 2) {
              let XX = oR[(127 & aX[AX]) << 1 | aX[AX + 1] >> 7];
              return AX += 4, (XX * RX + (RX > 0 ? .5 : -.5) | 0) / XX
            }
            return AX += 4, RX;
          case 203:
            return RX = hX.getFloat64(AX), AX += 8, RX;
          case 204:
            return aX[AX++];
          case 205:
            return RX = hX.getUint16(AX), AX += 2, RX;
          case 206:
            return RX = hX.getUint32(AX), AX += 4, RX;
          case 207:
            return "number" === NX.int64AsType ? (RX = 4294967296 * hX.getUint32(AX), RX += hX.getUint32(AX + 4)) : "string" === NX.int64AsType ? RX = hX.getBigUint64(AX).toString() : "auto" === NX.int64AsType ? (RX = hX.getBigUint64(AX), RX <= BigInt(2) << BigInt(52) && (RX = Number(RX))) : RX = hX.getBigUint64(AX), AX += 8, RX;
          case 208:
            return hX.getInt8(AX++);
          case 209:
            return RX = hX.getInt16(AX), AX += 2, RX;
          case 210:
            return RX = hX.getInt32(AX), AX += 4, RX;
          case 211:
            return "number" === NX.int64AsType ? (RX = 4294967296 * hX.getInt32(AX), RX += hX.getUint32(AX + 4)) : "string" === NX.int64AsType ? RX = hX.getBigInt64(AX).toString() : "auto" === NX.int64AsType ? (RX = hX.getBigInt64(AX), RX >= BigInt(-2) << BigInt(52) && RX <= BigInt(2) << BigInt(52) && (RX = Number(RX))) : RX = hX.getBigInt64(AX), AX += 8, RX;
          case 212:
            if (RX = aX[AX++], 114 == RX) return XR(63 & aX[AX++]);
            {
              let XX = QX[RX];
              if (XX) return XX.read ? (AX++, XX.read(MX())) : XX.noBuffer ? (AX++, XX()) : XX(aX.subarray(AX, ++AX));
              throw new Error("Unknown extension " + RX)
            }
          case 213:
            return RX = aX[AX], 114 == RX ? (AX++, XR(63 & aX[AX++], aX[AX++])) : gX(2);
          case 214:
            return gX(4);
          case 215:
            return gX(8);
          case 216:
            return gX(16);
          case 217:
            return RX = aX[AX++], bX >= AX ? LX.slice(AX - eX, (AX += RX) - eX) : mX(RX);
          case 218:
            return RX = hX.getUint16(AX), bX >= (AX += 2) ? LX.slice(AX - eX, (AX += RX) - eX) : vX(RX);
          case 219:
            return RX = hX.getUint32(AX), bX >= (AX += 4) ? LX.slice(AX - eX, (AX += RX) - eX) : KX(RX);
          case 220:
            return RX = hX.getUint16(AX), AX += 2, YX(RX);
          case 221:
            return RX = hX.getUint32(AX), AX += 4, YX(RX);
          case 222:
            return RX = hX.getUint16(AX), AX += 2, DX(RX);
          case 223:
            return RX = hX.getUint32(AX), AX += 4, DX(RX);
          default:
            if (XX >= 224) return XX - 256;
            if (void 0 === XX) {
              let XX = new Error("Unexpected end of MessagePack data");
              throw XX.incomplete = !0, XX
            }
            throw new Error("Unknown MessagePack token " + XX)
        }
      }
    }
    const UX = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function FX(XX, RX) {
      function CX() {
        if (CX.count++ > JX) {
          let CX = XX.read = new Function("r", "return function(){return " + (NX.freezeData ? "Object.freeze" : "") + "({" + XX.map((XX => "__proto__" === XX ? "__proto_:r()" : UX.test(XX) ? XX + ":r()" : "[" + JSON.stringify(XX) + "]:r()")).join(",") + "})}")(MX);
          return 0 === XX.highByte && (XX.read = xX(RX, XX.read)), CX()
        }
        let fX = {};
        for (let RX = 0, CX = XX.length; RX < CX; RX++) {
          let CX = XX[RX];
          "__proto__" === CX && (CX = "__proto_"), fX[CX] = MX()
        }
        return NX.freezeData ? Object.freeze(fX) : fX
      }
      return CX.count = 0, 0 === XX.highByte ? xX(RX, CX) : CX
    }
    const xX = (XX, RX) => function() {
      let CX = aX[AX++];
      if (0 === CX) return RX();
      let fX = XX < 32 ? -(XX + (CX << 5)) : XX + (CX << 5),
        nX = iX[fX] || yX()[fX];
      if (!nX) throw new Error("Record id is not defined for " + fX);
      return nX.read || (nX.read = FX(nX, XX)), nX.read()
    };

    function yX() {
      let XX = nR((() => (aX = null, NX.getStructures())));
      return iX = NX._mergeStructures(XX, iX)
    }
    var kX = lX,
      mX = lX,
      vX = lX,
      KX = lX;
    let qX = !1;

    function lX(XX) {
      let RX;
      if (XX < 16 && (RX = HX(XX))) return RX;
      if (XX > 64 && fX) return fX.decode(aX.subarray(AX, AX += XX));
      const CX = AX + XX,
        nX = [];
      for (RX = ""; AX < CX;) {
        const XX = aX[AX++];
        if (0 === (128 & XX)) nX.push(XX);
        else if (192 === (224 & XX)) {
          const RX = 63 & aX[AX++];
          nX.push((31 & XX) << 6 | RX)
        } else if (224 === (240 & XX)) {
          const RX = 63 & aX[AX++],
            CX = 63 & aX[AX++];
          nX.push((31 & XX) << 12 | RX << 6 | CX)
        } else if (240 === (248 & XX)) {
          let RX = (7 & XX) << 18 | (63 & aX[AX++]) << 12 | (63 & aX[AX++]) << 6 | 63 & aX[AX++];
          RX > 65535 && (RX -= 65536, nX.push(RX >>> 10 & 1023 | 55296), RX = 56320 | 1023 & RX), nX.push(RX)
        } else nX.push(XX);
        nX.length >= 4096 && (RX += IX.apply(String, nX), nX.length = 0)
      }
      return nX.length > 0 && (RX += IX.apply(String, nX)), RX
    }

    function YX(XX) {
      let RX = new Array(XX);
      for (let CX = 0; CX < XX; CX++) RX[CX] = MX();
      return NX.freezeData ? Object.freeze(RX) : RX
    }

    function DX(XX) {
      if (NX.mapsAsObjects) {
        let RX = {};
        for (let CX = 0; CX < XX; CX++) {
          let XX = tX();
          "__proto__" === XX && (XX = "__proto_"), RX[XX] = MX()
        }
        return RX
      } {
        let RX = new Map;
        for (let CX = 0; CX < XX; CX++) RX.set(MX(), MX());
        return RX
      }
    }
    var IX = String.fromCharCode;

    function wX(XX) {
      let RX = AX,
        CX = new Array(XX);
      for (let fX = 0; fX < XX; fX++) {
        const XX = aX[AX++];
        if ((128 & XX) > 0) return void(AX = RX);
        CX[fX] = XX
      }
      return IX.apply(String, CX)
    }

    function HX(XX) {
      if (XX < 4) {
        if (XX < 2) {
          if (0 === XX) return "";
          {
            let XX = aX[AX++];
            return (128 & XX) > 1 ? void(AX -= 1) : IX(XX)
          }
        } {
          let RX = aX[AX++],
            CX = aX[AX++];
          if ((128 & RX) > 0 || (128 & CX) > 0) return void(AX -= 2);
          if (XX < 3) return IX(RX, CX);
          let fX = aX[AX++];
          return (128 & fX) > 0 ? void(AX -= 3) : IX(RX, CX, fX)
        }
      } {
        let RX = aX[AX++],
          CX = aX[AX++],
          fX = aX[AX++],
          nX = aX[AX++];
        if ((128 & RX) > 0 || (128 & CX) > 0 || (128 & fX) > 0 || (128 & nX) > 0) return void(AX -= 4);
        if (XX < 6) {
          if (4 === XX) return IX(RX, CX, fX, nX);
          {
            let XX = aX[AX++];
            return (128 & XX) > 0 ? void(AX -= 5) : IX(RX, CX, fX, nX, XX)
          }
        }
        if (XX < 8) {
          let oX = aX[AX++],
            iX = aX[AX++];
          if ((128 & oX) > 0 || (128 & iX) > 0) return void(AX -= 6);
          if (XX < 7) return IX(RX, CX, fX, nX, oX, iX);
          let LX = aX[AX++];
          return (128 & LX) > 0 ? void(AX -= 7) : IX(RX, CX, fX, nX, oX, iX, LX)
        } {
          let oX = aX[AX++],
            iX = aX[AX++],
            LX = aX[AX++],
            cX = aX[AX++];
          if ((128 & oX) > 0 || (128 & iX) > 0 || (128 & LX) > 0 || (128 & cX) > 0) return void(AX -= 8);
          if (XX < 10) {
            if (8 === XX) return IX(RX, CX, fX, nX, oX, iX, LX, cX);
            {
              let XX = aX[AX++];
              return (128 & XX) > 0 ? void(AX -= 9) : IX(RX, CX, fX, nX, oX, iX, LX, cX, XX)
            }
          }
          if (XX < 12) {
            let dX = aX[AX++],
              hX = aX[AX++];
            if ((128 & dX) > 0 || (128 & hX) > 0) return void(AX -= 10);
            if (XX < 11) return IX(RX, CX, fX, nX, oX, iX, LX, cX, dX, hX);
            let PX = aX[AX++];
            return (128 & PX) > 0 ? void(AX -= 11) : IX(RX, CX, fX, nX, oX, iX, LX, cX, dX, hX, PX)
          } {
            let dX = aX[AX++],
              hX = aX[AX++],
              PX = aX[AX++],
              GX = aX[AX++];
            if ((128 & dX) > 0 || (128 & hX) > 0 || (128 & PX) > 0 || (128 & GX) > 0) return void(AX -= 12);
            if (XX < 14) {
              if (12 === XX) return IX(RX, CX, fX, nX, oX, iX, LX, cX, dX, hX, PX, GX);
              {
                let XX = aX[AX++];
                return (128 & XX) > 0 ? void(AX -= 13) : IX(RX, CX, fX, nX, oX, iX, LX, cX, dX, hX, PX, GX, XX)
              }
            } {
              let NX = aX[AX++],
                eX = aX[AX++];
              if ((128 & NX) > 0 || (128 & eX) > 0) return void(AX -= 14);
              if (XX < 15) return IX(RX, CX, fX, nX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX);
              let bX = aX[AX++];
              return (128 & bX) > 0 ? void(AX -= 15) : IX(RX, CX, fX, nX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX)
            }
          }
        }
      }
    }

    function sX() {
      let XX, RX = aX[AX++];
      if (RX < 192) XX = RX - 160;
      else switch (RX) {
        case 217:
          XX = aX[AX++];
          break;
        case 218:
          XX = hX.getUint16(AX), AX += 2;
          break;
        case 219:
          XX = hX.getUint32(AX), AX += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return lX(XX)
    }

    function OX(XX) {
      return NX.copyBuffers ? Uint8Array.prototype.slice.call(aX, AX, AX += XX) : aX.subarray(AX, AX += XX)
    }

    function gX(XX) {
      let RX = aX[AX++];
      if (QX[RX]) {
        let CX;
        return QX[RX](aX.subarray(AX, CX = AX += XX), (XX => {
          AX = XX;
          try {
            return MX()
          } finally {
            AX = CX
          }
        }))
      }
      throw new Error("Unknown extension type " + RX)
    }
    var EX = new Array(4096);

    function tX() {
      let XX = aX[AX++];
      if (!(XX >= 160 && XX < 192)) return AX--, rX(MX());
      if (XX -= 160, bX >= AX) return LX.slice(AX - eX, (AX += XX) - eX);
      if (!(0 == bX && nX < 180)) return kX(XX);
      let RX, CX = 4095 & (XX << 5 ^ (XX > 1 ? hX.getUint16(AX) : XX > 0 ? aX[AX] : 0)),
        fX = EX[CX],
        oX = AX,
        iX = AX + XX - 3,
        cX = 0;
      if (fX && fX.bytes == XX) {
        for (; oX < iX;) {
          if (RX = hX.getUint32(oX), RX != fX[cX++]) {
            oX = 1879048192;
            break
          }
          oX += 4
        }
        for (iX += 3; oX < iX;)
          if (RX = aX[oX++], RX != fX[cX++]) {
            oX = 1879048192;
            break
          } if (oX === iX) return AX = oX, fX.string;
        iX -= 3, oX = AX
      }
      for (fX = [], EX[CX] = fX, fX.bytes = XX; oX < iX;) RX = hX.getUint32(oX), fX.push(RX), oX += 4;
      for (iX += 3; oX < iX;) RX = aX[oX++], fX.push(RX);
      let dX = XX < 16 ? HX(XX) : wX(XX);
      return fX.string = null != dX ? dX : kX(XX)
    }

    function rX(XX) {
      if ("string" === typeof XX) return XX;
      if ("number" === typeof XX || "boolean" === typeof XX || "bigint" === typeof XX) return XX.toString();
      if (null == XX) return XX + "";
      if (NX.allowArraysInMapKeys && Array.isArray(XX) && XX.flat().every((XX => ["string", "number", "boolean", "bigint"].includes(typeof XX)))) return XX.flat().toString();
      throw new Error("Invalid property type for record: " + typeof XX)
    }
    const XR = (XX, RX) => {
      let CX = MX().map(rX),
        fX = XX;
      void 0 !== RX && (XX = XX < 32 ? -((RX << 5) + XX) : (RX << 5) + XX, CX.highByte = RX);
      let aX = iX[XX];
      return aX && (aX.isShared || ZX) && ((iX.restoreStructures || (iX.restoreStructures = []))[XX] = aX), iX[XX] = CX, CX.read = FX(CX, fX), CX.read()
    };
    QX[0] = () => {}, QX[0].noBuffer = !0, QX[66] = XX => {
      let RX = XX.length,
        CX = BigInt(128 & XX[0] ? XX[0] - 256 : XX[0]);
      for (let fX = 1; fX < RX; fX++) CX <<= BigInt(8), CX += BigInt(XX[fX]);
      return CX
    };
    let RR = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    QX[101] = () => {
      let XX = MX();
      return (RR[XX[0]] || Error)(XX[1], {
        cause: XX[2]
      })
    }, QX[105] = XX => {
      if (!1 === NX.structuredClone) throw new Error("Structured clone extension is disabled");
      let RX = hX.getUint32(AX - 4);
      dX || (dX = new Map);
      let CX, fX = aX[AX];
      CX = fX >= 144 && fX < 160 || 220 == fX || 221 == fX ? [] : {};
      let nX = {
        target: CX
      };
      dX.set(RX, nX);
      let oX = MX();
      return nX.used ? Object.assign(CX, oX) : (nX.target = oX, oX)
    }, QX[112] = XX => {
      if (!1 === NX.structuredClone) throw new Error("Structured clone extension is disabled");
      let RX = hX.getUint32(AX - 4),
        CX = dX.get(RX);
      return CX.used = !0, CX.target
    }, QX[115] = () => new Set(MX());
    const CR = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((XX => XX + "Array"));
    let fR = "object" === typeof globalThis ? globalThis : window;
    QX[116] = XX => {
      let RX = XX[0],
        CX = CR[RX];
      if (!CX) {
        if (16 === RX) {
          let RX = new ArrayBuffer(XX.length - 1);
          return new Uint8Array(RX).set(XX.subarray(1)), RX
        }
        throw new Error("Could not find typed array for code " + RX)
      }
      return new fR[CX](Uint8Array.prototype.slice.call(XX, 1).buffer)
    }, QX[120] = () => {
      let XX = MX();
      return new RegExp(XX[0], XX[1])
    };
    const aR = [];

    function nR(XX) {
      WX && WX();
      let RX = nX,
        CX = AX,
        fX = GX,
        oX = eX,
        QX = bX,
        TX = LX,
        uX = PX,
        jX = dX,
        SX = cX,
        zX = new Uint8Array(aX.slice(0, nX)),
        JX = iX,
        pX = iX.slice(0, iX.length),
        BX = NX,
        VX = ZX,
        MX = XX();
      return nX = RX, AX = CX, GX = fX, eX = oX, bX = QX, LX = TX, PX = uX, dX = jX, cX = SX, aX = zX, ZX = VX, (iX = JX).splice(0, iX.length, ...pX), NX = BX, hX = new DataView(aX.buffer, aX.byteOffset, aX.byteLength), MX
    }

    function AR() {
      aX = null, dX = null, iX = null
    }
    QX[98] = XX => {
      let RX = (XX[0] << 24) + (XX[1] << 16) + (XX[2] << 8) + XX[3],
        CX = AX;
      return AX += RX - XX.length, cX = aR, (cX = [sX(), sX()]).position0 = 0, cX.position1 = 0, cX.postBundlePosition = AX, AX = CX, MX()
    }, QX[255] = XX => 4 == XX.length ? new Date(1e3 * (16777216 * XX[0] + (XX[1] << 16) + (XX[2] << 8) + XX[3])) : 8 == XX.length ? new Date(((XX[0] << 22) + (XX[1] << 14) + (XX[2] << 6) + (XX[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & XX[3]) + 16777216 * XX[4] + (XX[5] << 16) + (XX[6] << 8) + XX[7])) : 12 == XX.length ? new Date(((XX[0] << 24) + (XX[1] << 16) + (XX[2] << 8) + XX[3]) / 1e6 + 1e3 * ((128 & XX[4] ? -281474976710656 : 0) + 1099511627776 * XX[6] + 4294967296 * XX[7] + 16777216 * XX[8] + (XX[9] << 16) + (XX[10] << 8) + XX[11])) : new Date("invalid");
    const oR = new Array(147);
    for (let aC = 0; aC < 256; aC++) oR[aC] = +("1e" + Math.floor(45.15 - .30103 * aC));
    const iR = pX;
    var LR = new pX({
      useRecords: !1
    });
    const cR = LR.unpack,
      dR = LR.unpackMultiple,
      hR = LR.unpack,
      PR = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let GR, NR, eR, bR = new Float32Array(1),
      QR = new Uint8Array(bR.buffer, 0, 4);

    function TR(XX) {
      bR[0] = XX;
      let RX = oR[(127 & QR[3]) << 1 | QR[2] >> 7];
      return (RX * XX + (XX > 0 ? .5 : -.5) | 0) / RX
    }
    try {
      GR = new TextEncoder
    } catch (fC) {}
    const uR = "undefined" !== typeof Buffer,
      jR = uR ? function(XX) {
        return Buffer.allocUnsafeSlow(XX)
      } : Uint8Array,
      SR = uR ? Buffer : Uint8Array,
      zR = uR ? 4294967296 : 2144337920;
    let WR, ZR, JR, pR, BR, VR = 0,
      MR = null;
    const UR = /[\u0080-\uFFFF]/,
      FR = Symbol("record-id");
    class xR extends pX {
      constructor(XX) {
        let RX, CX, fX, aX;
        super(XX), this.offset = 0;
        let nX = SR.prototype.utf8Write ? function(XX, RX) {
            return WR.utf8Write(XX, RX, WR.byteLength - RX)
          } : !(!GR || !GR.encodeInto) && function(XX, RX) {
            return GR.encodeInto(XX, WR.subarray(RX)).written
          },
          AX = this;
        XX || (XX = {});
        let oX = XX && XX.sequential,
          iX = XX.structures || XX.saveStructures,
          LX = XX.maxSharedStructures;
        if (null == LX && (LX = iX ? 32 : 0), LX > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        XX.structuredClone && void 0 == XX.moreTypes && (this.moreTypes = !0);
        let cX = XX.maxOwnStructures;
        null == cX && (cX = iX ? 32 : 64), this.structures || 0 == XX.useRecords || (this.structures = []);
        let dX = LX > 32 || cX + LX > 64,
          hX = LX + 64,
          PX = LX + cX + 64;
        if (PX > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let GX = [],
          NX = 0,
          eX = 0;
        this.pack = this.encode = function(XX, nX) {
          if (WR || (WR = new jR(8192), JR = WR.dataView || (WR.dataView = new DataView(WR.buffer, 0, 8192)), VR = 0), pR = WR.length - 10, pR - VR < 2048 ? (WR = new jR(WR.length), JR = WR.dataView || (WR.dataView = new DataView(WR.buffer, 0, WR.length)), pR = WR.length - 10, VR = 0) : VR = VR + 7 & 2147483640, RX = VR, nX & tR && (VR += 255 & nX), aX = AX.structuredClone ? new Map : null, AX.bundleStrings && "string" !== typeof XX ? (MR = [], MR.size = 1 / 0) : MR = null, fX = AX.structures, fX) {
            fX.uninitialized && (fX = AX._mergeStructures(AX.getStructures()));
            let XX = fX.sharedLength || 0;
            if (XX > LX) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + fX.sharedLength);
            if (!fX.transitions) {
              fX.transitions = Object.create(null);
              for (let RX = 0; RX < XX; RX++) {
                let XX = fX[RX];
                if (!XX) continue;
                let CX, aX = fX.transitions;
                for (let RX = 0, fX = XX.length; RX < fX; RX++) {
                  let fX = XX[RX];
                  CX = aX[fX], CX || (CX = aX[fX] = Object.create(null)), aX = CX
                }
                aX[FR] = RX + 64
              }
              this.lastNamedStructuresLength = XX
            }
            oX || (fX.nextId = XX + 64)
          }
          let iX;
          CX && (CX = !1);
          try {
            AX.randomAccessStructure && XX && XX.constructor && XX.constructor === Object ? pX(XX) : TX(XX);
            let CX = MR;
            if (MR && vR(RX, TX, 0), aX && aX.idsToInsert) {
              let XX = aX.idsToInsert.sort(((XX, RX) => XX.offset > RX.offset ? 1 : -1)),
                fX = XX.length,
                nX = -1;
              for (; CX && fX > 0;) {
                let aX = XX[--fX].offset + RX;
                aX < CX.stringsPosition + RX && -1 === nX && (nX = 0), aX > CX.position + RX ? nX >= 0 && (nX += 6) : (nX >= 0 && (JR.setUint32(CX.position + RX, JR.getUint32(CX.position + RX) + nX), nX = -1), CX = CX.previous, fX++)
              }
              nX >= 0 && CX && JR.setUint32(CX.position + RX, JR.getUint32(CX.position + RX) + nX), VR += 6 * XX.length, VR > pR && WX(VR), AX.offset = VR;
              let oX = function(XX, RX) {
                let CX, fX = 6 * RX.length,
                  aX = XX.length - fX;
                for (; CX = RX.pop();) {
                  let RX = CX.offset,
                    nX = CX.id;
                  XX.copyWithin(RX + fX, RX, aX), fX -= 6;
                  let AX = RX + fX;
                  XX[AX++] = 214, XX[AX++] = 105, XX[AX++] = nX >> 24, XX[AX++] = nX >> 16 & 255, XX[AX++] = nX >> 8 & 255, XX[AX++] = 255 & nX, aX = RX
                }
                return XX
              }(WR.subarray(RX, VR), XX);
              return aX = null, oX
            }
            return AX.offset = VR, nX & gR ? (WR.start = RX, WR.end = VR, WR) : WR.subarray(RX, VR)
          } catch (fC) {
            throw iX = fC, fC
          } finally {
            if (fX && (bX(), CX && AX.saveStructures)) {
              let CX = fX.sharedLength || 0,
                aX = WR.subarray(RX, VR),
                oX = qR(fX, AX);
              if (!iX) return !1 === AX.saveStructures(oX, oX.isCompatible) ? AX.pack(XX, nX) : (AX.lastNamedStructuresLength = CX, WR.length > 1073741824 && (WR = null), aX)
            }
            WR.length > 1073741824 && (WR = null), nX & ER && (VR = RX)
          }
        };
        const bX = () => {
            eX < 10 && eX++;
            let XX = fX.sharedLength || 0;
            if (fX.length > XX && !oX && (fX.length = XX), NX > 1e4) fX.transitions = null, eX = 0, NX = 0, GX.length > 0 && (GX = []);
            else if (GX.length > 0 && !oX) {
              for (let XX = 0, RX = GX.length; XX < RX; XX++) GX[XX][FR] = 0;
              GX = []
            }
          },
          QX = XX => {
            var RX = XX.length;
            RX < 16 ? WR[VR++] = 144 | RX : RX < 65536 ? (WR[VR++] = 220, WR[VR++] = RX >> 8, WR[VR++] = 255 & RX) : (WR[VR++] = 221, JR.setUint32(VR, RX), VR += 4);
            for (let CX = 0; CX < RX; CX++) TX(XX[CX])
          },
          TX = XX => {
            VR > pR && (WR = WX(VR));
            var CX, fX = typeof XX;
            if ("string" === fX) {
              let fX, aX = XX.length;
              if (MR && aX >= 4 && aX < 4096) {
                if ((MR.size += aX) > 21760) {
                  let XX, CX, fX = (MR[0] ? 3 * MR[0].length + MR[1].length : 0) + 10;
                  VR + fX > pR && (WR = WX(VR + fX)), MR.position ? (CX = MR, WR[VR] = 200, VR += 3, WR[VR++] = 98, XX = VR - RX, VR += 4, vR(RX, TX, 0), JR.setUint16(XX + RX - 3, VR - RX - XX)) : (WR[VR++] = 214, WR[VR++] = 98, XX = VR - RX, VR += 4), MR = ["", ""], MR.previous = CX, MR.size = 0, MR.position = XX
                }
                let CX = UR.test(XX);
                return MR[CX ? 0 : 1] += XX, WR[VR++] = 193, void TX(CX ? -aX : aX)
              }
              fX = aX < 32 ? 1 : aX < 256 ? 2 : aX < 65536 ? 3 : 5;
              let AX = 3 * aX;
              if (VR + AX > pR && (WR = WX(VR + AX)), aX < 64 || !nX) {
                let RX, nX, AX, oX = VR + fX;
                for (RX = 0; RX < aX; RX++) nX = XX.charCodeAt(RX), nX < 128 ? WR[oX++] = nX : nX < 2048 ? (WR[oX++] = nX >> 6 | 192, WR[oX++] = 63 & nX | 128) : 55296 === (64512 & nX) && 56320 === (64512 & (AX = XX.charCodeAt(RX + 1))) ? (nX = 65536 + ((1023 & nX) << 10) + (1023 & AX), RX++, WR[oX++] = nX >> 18 | 240, WR[oX++] = nX >> 12 & 63 | 128, WR[oX++] = nX >> 6 & 63 | 128, WR[oX++] = 63 & nX | 128) : (WR[oX++] = nX >> 12 | 224, WR[oX++] = nX >> 6 & 63 | 128, WR[oX++] = 63 & nX | 128);
                CX = oX - VR - fX
              } else CX = nX(XX, VR + fX);
              CX < 32 ? WR[VR++] = 160 | CX : CX < 256 ? (fX < 2 && WR.copyWithin(VR + 2, VR + 1, VR + 1 + CX), WR[VR++] = 217, WR[VR++] = CX) : CX < 65536 ? (fX < 3 && WR.copyWithin(VR + 3, VR + 2, VR + 2 + CX), WR[VR++] = 218, WR[VR++] = CX >> 8, WR[VR++] = 255 & CX) : (fX < 5 && WR.copyWithin(VR + 5, VR + 3, VR + 3 + CX), WR[VR++] = 219, JR.setUint32(VR, CX), VR += 4), VR += CX
            } else if ("number" === fX)
              if (XX >>> 0 === XX) XX < 32 || XX < 128 && !1 === this.useRecords || XX < 64 && !this.randomAccessStructure ? WR[VR++] = XX : XX < 256 ? (WR[VR++] = 204, WR[VR++] = XX) : XX < 65536 ? (WR[VR++] = 205, WR[VR++] = XX >> 8, WR[VR++] = 255 & XX) : (WR[VR++] = 206, JR.setUint32(VR, XX), VR += 4);
              else if ((XX | 0) === XX) XX >= -32 ? WR[VR++] = 256 + XX : XX >= -128 ? (WR[VR++] = 208, WR[VR++] = XX + 256) : XX >= -32768 ? (WR[VR++] = 209, JR.setInt16(VR, XX), VR += 2) : (WR[VR++] = 210, JR.setInt32(VR, XX), VR += 4);
            else {
              let RX;
              if ((RX = this.useFloat32) > 0 && XX < 4294967296 && XX >= -2147483648) {
                let CX;
                if (WR[VR++] = 202, JR.setFloat32(VR, XX), RX < 4 || ((CX = XX * oR[(127 & WR[VR]) << 1 | WR[VR + 1] >> 7]) | 0) === CX) return void(VR += 4);
                VR--
              }
              WR[VR++] = 203, JR.setFloat64(VR, XX), VR += 8
            } else if ("object" === fX || "function" === fX)
              if (XX) {
                if (aX) {
                  let CX = aX.get(XX);
                  if (CX) {
                    if (!CX.id) {
                      let XX = aX.idsToInsert || (aX.idsToInsert = []);
                      CX.id = XX.push(CX)
                    }
                    return WR[VR++] = 214, WR[VR++] = 112, JR.setUint32(VR, CX.id), void(VR += 4)
                  }
                  aX.set(XX, {
                    offset: VR - RX
                  })
                }
                let nX = XX.constructor;
                if (nX === Object) zX(XX);
                else if (nX === Array) QX(XX);
                else if (nX === Map)
                  if (this.mapAsEmptyObject) WR[VR++] = 128;
                  else {
                    (CX = XX.size) < 16 ? WR[VR++] = 128 | CX : CX < 65536 ? (WR[VR++] = 222, WR[VR++] = CX >> 8, WR[VR++] = 255 & CX) : (WR[VR++] = 223, JR.setUint32(VR, CX), VR += 4);
                    for (let [RX, CX] of XX) TX(RX), TX(CX)
                  }
                else {
                  for (let RX = 0, CX = NR.length; RX < CX; RX++) {
                    if (XX instanceof eR[RX]) {
                      let CX = NR[RX];
                      if (CX.write) {
                        CX.type && (WR[VR++] = 212, WR[VR++] = CX.type, WR[VR++] = 0);
                        let RX = CX.write.call(this, XX);
                        return void(RX === XX ? Array.isArray(XX) ? QX(XX) : zX(XX) : TX(RX))
                      }
                      let fX, aX = WR,
                        nX = JR,
                        AX = VR;
                      WR = null;
                      try {
                        fX = CX.pack.call(this, XX, (XX => (WR = aX, aX = null, VR += XX, VR > pR && WX(VR), {
                          target: WR,
                          targetView: JR,
                          position: VR - XX
                        })), TX)
                      } finally {
                        aX && (WR = aX, JR = nX, VR = AX, pR = WR.length - 10)
                      }
                      return void(fX && (fX.length + VR > pR && WX(fX.length + VR), VR = mR(fX, WR, VR, CX.type)))
                    }
                  }
                  if (Array.isArray(XX)) QX(XX);
                  else {
                    if (XX.toJSON) {
                      const RX = XX.toJSON();
                      if (RX !== XX) return TX(RX)
                    }
                    if ("function" === fX) return TX(this.writeFunction && this.writeFunction(XX));
                    zX(XX)
                  }
                }
              } else WR[VR++] = 192;
            else if ("boolean" === fX) WR[VR++] = XX ? 195 : 194;
            else if ("bigint" === fX) {
              if (XX < BigInt(1) << BigInt(63) && XX >= -(BigInt(1) << BigInt(63))) WR[VR++] = 211, JR.setBigInt64(VR, XX);
              else if (XX < BigInt(1) << BigInt(64) && XX > 0) WR[VR++] = 207, JR.setBigUint64(VR, XX);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return TX(XX.toString());
                  if (this.useBigIntExtension && XX < BigInt(2) ** BigInt(1023) && XX > -(BigInt(2) ** BigInt(1023))) {
                    WR[VR++] = 199, VR++, WR[VR++] = 66;
                    let RX, CX = [];
                    do {
                      let fX = XX & BigInt(255);
                      RX = (fX & BigInt(128)) === (XX < BigInt(0) ? BigInt(128) : BigInt(0)), CX.push(fX), XX >>= BigInt(8)
                    } while (XX !== BigInt(0) && XX !== BigInt(-1) || !RX);
                    WR[VR - 2] = CX.length;
                    for (let XX = CX.length; XX > 0;) WR[VR++] = Number(CX[--XX]);
                    return
                  }
                  throw new RangeError(XX + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                WR[VR++] = 203, JR.setFloat64(VR, Number(XX))
              }
              VR += 8
            } else {
              if ("undefined" !== fX) throw new Error("Unknown type: " + fX);
              this.encodeUndefinedAsNil ? WR[VR++] = 192 : (WR[VR++] = 212, WR[VR++] = 0, WR[VR++] = 0)
            }
          },
          uX = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? XX => {
            let RX;
            if (this.skipValues) {
              RX = [];
              for (let CX in XX) "function" === typeof XX.hasOwnProperty && !XX.hasOwnProperty(CX) || this.skipValues.includes(XX[CX]) || RX.push(CX)
            } else RX = Object.keys(XX);
            let CX, fX = RX.length;
            if (fX < 16 ? WR[VR++] = 128 | fX : fX < 65536 ? (WR[VR++] = 222, WR[VR++] = fX >> 8, WR[VR++] = 255 & fX) : (WR[VR++] = 223, JR.setUint32(VR, fX), VR += 4), this.coercibleKeyAsNumber)
              for (let aX = 0; aX < fX; aX++) {
                CX = RX[aX];
                let fX = Number(CX);
                TX(isNaN(fX) ? CX : fX), TX(XX[CX])
              } else
                for (let aX = 0; aX < fX; aX++) TX(CX = RX[aX]), TX(XX[CX])
          } : XX => {
            WR[VR++] = 222;
            let CX = VR - RX;
            VR += 2;
            let fX = 0;
            for (let RX in XX)("function" !== typeof XX.hasOwnProperty || XX.hasOwnProperty(RX)) && (TX(RX), TX(XX[RX]), fX++);
            if (fX > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            WR[CX++ + RX] = fX >> 8, WR[CX + RX] = 255 & fX
          },
          jX = !1 === this.useRecords ? uX : XX.progressiveRecords && !dX ? XX => {
            let CX, aX, nX = fX.transitions || (fX.transitions = Object.create(null)),
              AX = VR++ - RX;
            for (let oX in XX)
              if ("function" !== typeof XX.hasOwnProperty || XX.hasOwnProperty(oX)) {
                if (CX = nX[oX], CX) nX = CX;
                else {
                  let iX = Object.keys(XX),
                    LX = nX;
                  nX = fX.transitions;
                  let cX = 0;
                  for (let XX = 0, RX = iX.length; XX < RX; XX++) {
                    let RX = iX[XX];
                    CX = nX[RX], CX || (CX = nX[RX] = Object.create(null), cX++), nX = CX
                  }
                  AX + RX + 1 == VR ? (VR--, ZX(nX, iX, cX)) : JX(nX, iX, AX, cX), aX = !0, nX = LX[oX]
                }
                TX(XX[oX])
              } if (!aX) {
              let CX = nX[FR];
              CX ? WR[AX + RX] = CX : JX(nX, Object.keys(XX), AX, 0)
            }
          } : XX => {
            let RX, CX = fX.transitions || (fX.transitions = Object.create(null)),
              aX = 0;
            for (let fX in XX)("function" !== typeof XX.hasOwnProperty || XX.hasOwnProperty(fX)) && (RX = CX[fX], RX || (RX = CX[fX] = Object.create(null), aX++), CX = RX);
            let nX = CX[FR];
            nX ? nX >= 96 && dX ? (WR[VR++] = 96 + (31 & (nX -= 96)), WR[VR++] = nX >> 5) : WR[VR++] = nX : ZX(CX, CX.__keys__ || Object.keys(XX), aX);
            for (let fX in XX)("function" !== typeof XX.hasOwnProperty || XX.hasOwnProperty(fX)) && TX(XX[fX])
          },
          SX = "function" == typeof this.useRecords && this.useRecords,
          zX = SX ? XX => {
            SX(XX) ? jX(XX) : uX(XX)
          } : jX,
          WX = XX => {
            let CX;
            if (XX > 16777216) {
              if (XX - RX > zR) throw new Error("Packed buffer would be larger than maximum buffer size");
              CX = Math.min(zR, 4096 * Math.round(Math.max((XX - RX) * (XX > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else CX = 1 + (Math.max(XX - RX << 2, WR.length - 1) >> 12) << 12;
            let fX = new jR(CX);
            return JR = fX.dataView || (fX.dataView = new DataView(fX.buffer, 0, CX)), XX = Math.min(XX, WR.length), WR.copy ? WR.copy(fX, 0, RX, XX) : fX.set(WR.slice(RX, XX)), VR -= RX, RX = 0, pR = fX.length - 10, WR = fX
          },
          ZX = (XX, RX, aX) => {
            let nX = fX.nextId;
            nX || (nX = 64), nX < hX && this.shouldShareStructure && !this.shouldShareStructure(RX) ? (nX = fX.nextOwnId, nX < PX || (nX = hX), fX.nextOwnId = nX + 1) : (nX >= PX && (nX = hX), fX.nextId = nX + 1);
            let AX = RX.highByte = nX >= 96 && dX ? nX - 96 >> 5 : -1;
            XX[FR] = nX, XX.__keys__ = RX, fX[nX - 64] = RX, nX < hX ? (RX.isShared = !0, fX.sharedLength = nX - 63, CX = !0, AX >= 0 ? (WR[VR++] = 96 + (31 & nX), WR[VR++] = AX) : WR[VR++] = nX) : (AX >= 0 ? (WR[VR++] = 213, WR[VR++] = 114, WR[VR++] = 96 + (31 & nX), WR[VR++] = AX) : (WR[VR++] = 212, WR[VR++] = 114, WR[VR++] = nX), aX && (NX += eX * aX), GX.length >= cX && (GX.shift()[FR] = 0), GX.push(XX), TX(RX))
          },
          JX = (XX, CX, fX, aX) => {
            let nX = WR,
              AX = VR,
              oX = pR,
              iX = RX;
            WR = ZR, VR = 0, RX = 0, WR || (ZR = WR = new jR(8192)), pR = WR.length - 10, ZX(XX, CX, aX), ZR = WR;
            let LX = VR;
            if (WR = nX, VR = AX, pR = oX, RX = iX, LX > 1) {
              let XX = VR + LX - 1;
              XX > pR && WX(XX);
              let CX = fX + RX;
              WR.copyWithin(CX + LX, CX + 1, VR), WR.set(ZR.slice(0, LX), CX), VR = XX
            } else WR[fX + RX] = ZR[0]
          },
          pX = XX => {
            let aX = BR(XX, WR, RX, VR, fX, WX, ((XX, RX, fX) => {
              if (fX) return CX = !0;
              VR = RX;
              let aX = WR;
              return TX(XX), bX(), aX !== WR ? {
                position: VR,
                targetView: JR,
                target: WR
              } : VR
            }), this);
            if (0 === aX) return zX(XX);
            VR = aX
          }
      }
      useBuffer(XX) {
        WR = XX, JR = WR.dataView || (WR.dataView = new DataView(WR.buffer, WR.byteOffset, WR.byteLength)), VR = 0
      }
      set position(XX) {
        VR = XX
      }
      get position() {
        return VR
      }
      set buffer(XX) {
        WR = XX
      }
      get buffer() {
        return WR
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function yR(XX, RX, CX, fX) {
      let aX = XX.byteLength;
      if (aX + 1 < 256) {
        var {
          target: nX,
          position: AX
        } = CX(4 + aX);
        nX[AX++] = 199, nX[AX++] = aX + 1
      } else if (aX + 1 < 65536) {
        var {
          target: nX,
          position: AX
        } = CX(5 + aX);
        nX[AX++] = 200, nX[AX++] = aX + 1 >> 8, nX[AX++] = aX + 1 & 255
      } else {
        var {
          target: nX,
          position: AX,
          targetView: oX
        } = CX(7 + aX);
        nX[AX++] = 201, oX.setUint32(AX, aX + 1), AX += 4
      }
      nX[AX++] = 116, nX[AX++] = RX, XX.buffer || (XX = new Uint8Array(XX)), nX.set(new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength), AX)
    }

    function kR(XX, RX) {
      let CX = XX.byteLength;
      var fX, aX;
      if (CX < 256) {
        var {
          target: fX,
          position: aX
        } = RX(CX + 2);
        fX[aX++] = 196, fX[aX++] = CX
      } else if (CX < 65536) {
        var {
          target: fX,
          position: aX
        } = RX(CX + 3);
        fX[aX++] = 197, fX[aX++] = CX >> 8, fX[aX++] = 255 & CX
      } else {
        var {
          target: fX,
          position: aX,
          targetView: nX
        } = RX(CX + 5);
        fX[aX++] = 198, nX.setUint32(aX, CX), aX += 4
      }
      fX.set(XX, aX)
    }

    function mR(XX, RX, CX, fX) {
      let aX = XX.length;
      switch (aX) {
        case 1:
          RX[CX++] = 212;
          break;
        case 2:
          RX[CX++] = 213;
          break;
        case 4:
          RX[CX++] = 214;
          break;
        case 8:
          RX[CX++] = 215;
          break;
        case 16:
          RX[CX++] = 216;
          break;
        default:
          aX < 256 ? (RX[CX++] = 199, RX[CX++] = aX) : aX < 65536 ? (RX[CX++] = 200, RX[CX++] = aX >> 8, RX[CX++] = 255 & aX) : (RX[CX++] = 201, RX[CX++] = aX >> 24, RX[CX++] = aX >> 16 & 255, RX[CX++] = aX >> 8 & 255, RX[CX++] = 255 & aX)
      }
      return RX[CX++] = fX, RX.set(XX, CX), CX += aX
    }

    function vR(XX, RX, CX) {
      if (MR.length > 0) {
        JR.setUint32(MR.position + XX, VR + CX - MR.position - XX), MR.stringsPosition = VR - XX;
        let fX = MR;
        MR = null, RX(fX[0]), RX(fX[1])
      }
    }

    function KR(XX) {
      if (XX.Class) {
        if (!XX.pack && !XX.write) throw new Error("Extension has no pack or write function");
        if (XX.pack && !XX.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        eR.unshift(XX.Class), NR.unshift(XX)
      }! function(XX) {
        XX.unpack ? QX[XX.type] = XX.unpack : QX[XX.type] = XX
      }(XX)
    }

    function qR(XX, RX) {
      return XX.isCompatible = XX => {
        let CX = !XX || (RX.lastNamedStructuresLength || 0) === XX.length;
        return CX || RX._mergeStructures(XX), CX
      }, XX
    }
    eR = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, uX], NR = [{
      pack(XX, RX, CX) {
        let fX = XX.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === XX.getMilliseconds()) && fX >= 0 && fX < 4294967296) {
          let {
            target: XX,
            targetView: CX,
            position: aX
          } = RX(6);
          XX[aX++] = 214, XX[aX++] = 255, CX.setUint32(aX, fX)
        } else if (fX > 0 && fX < 4294967296) {
          let {
            target: CX,
            targetView: aX,
            position: nX
          } = RX(10);
          CX[nX++] = 215, CX[nX++] = 255, aX.setUint32(nX, 4e6 * XX.getMilliseconds() + (fX / 1e3 / 4294967296 | 0)), aX.setUint32(nX + 4, fX)
        } else if (isNaN(fX)) {
          if (this.onInvalidDate) return RX(0), CX(this.onInvalidDate());
          let {
            target: XX,
            targetView: fX,
            position: aX
          } = RX(3);
          XX[aX++] = 212, XX[aX++] = 255, XX[aX++] = 255
        } else {
          let {
            target: CX,
            targetView: aX,
            position: nX
          } = RX(15);
          CX[nX++] = 199, CX[nX++] = 12, CX[nX++] = 255, aX.setUint32(nX, 1e6 * XX.getMilliseconds()), aX.setBigInt64(nX + 4, BigInt(Math.floor(fX)))
        }
      }
    }, {
      pack(XX, RX, CX) {
        if (this.setAsEmptyObject) return RX(0), CX({});
        let fX = Array.from(XX),
          {
            target: aX,
            position: nX
          } = RX(this.moreTypes ? 3 : 0);
        this.moreTypes && (aX[nX++] = 212, aX[nX++] = 115, aX[nX++] = 0), CX(fX)
      }
    }, {
      pack(XX, RX, CX) {
        let {
          target: fX,
          position: aX
        } = RX(this.moreTypes ? 3 : 0);
        this.moreTypes && (fX[aX++] = 212, fX[aX++] = 101, fX[aX++] = 0), CX([XX.name, XX.message, XX.cause])
      }
    }, {
      pack(XX, RX, CX) {
        let {
          target: fX,
          position: aX
        } = RX(this.moreTypes ? 3 : 0);
        this.moreTypes && (fX[aX++] = 212, fX[aX++] = 120, fX[aX++] = 0), CX([XX.source, XX.flags])
      }
    }, {
      pack(XX, RX) {
        this.moreTypes ? yR(XX, 16, RX) : kR(uR ? Buffer.from(XX) : new Uint8Array(XX), RX)
      }
    }, {
      pack(XX, RX) {
        let CX = XX.constructor;
        CX !== SR && this.moreTypes ? yR(XX, CR.indexOf(CX.name), RX) : kR(XX, RX)
      }
    }, {
      pack(XX, RX) {
        let {
          target: CX,
          position: fX
        } = RX(1);
        CX[fX] = 193
      }
    }];
    let lR = new xR({
      useRecords: !1
    });
    const YR = lR.pack,
      DR = lR.pack,
      IR = xR,
      {
        NEVER: wR,
        ALWAYS: HR,
        DECIMAL_ROUND: sR,
        DECIMAL_FIT: OR
      } = PR,
      gR = 512,
      ER = 1024,
      tR = 2048;
    const rR = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!XX || "object" !== typeof XX) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const CX = new pX(RX);
        let fX;
        const aX = XX => {
          let RX;
          fX && (XX = Buffer.concat([fX, XX]), fX = void 0);
          try {
            RX = CX.unpackMultiple(XX)
          } catch (aX) {
            if (!aX.incomplete) throw aX;
            fX = XX.slice(aX.lastPosition), RX = aX.values
          }
          return RX
        };
        return "function" === typeof XX[Symbol.iterator] ? function*() {
          for (const RX of XX) yield* aX(RX)
        }() : "function" === typeof XX[Symbol.asyncIterator] ? async function*() {
          for await (const RX of XX) yield* aX(RX)
        }(): void 0
      },
      XC = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (XX && "object" === typeof XX) {
          if ("function" === typeof XX[Symbol.iterator]) return function*(XX, RX) {
            const CX = new xR(RX);
            for (const fX of XX) yield CX.pack(fX)
          }(XX, RX);
          if ("function" === typeof XX.then || "function" === typeof XX[Symbol.asyncIterator]) return async function*(XX, RX) {
            const CX = new xR(RX);
            for await (const fX of XX) yield CX.pack(fX)
          }(XX, RX);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      RC = !1,
      CC = !0
  },
  10347: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      $changes: () => NX,
      $childType: () => eX,
      $decoder: () => cX,
      $deleteByIndex: () => PX,
      $encoder: () => LX,
      $filter: () => dX,
      $getByIndex: () => hX,
      $numFields: () => JX,
      $refId: () => oX,
      $track: () => iX,
      $values: () => jX,
      ArraySchema: () => Cf,
      Callbacks: () => aa,
      ChangeTree: () => VC,
      CollectionSchema: () => nf,
      Decoder: () => gf,
      Encoder: () => wf,
      FieldBuilder: () => Lf,
      MapSchema: () => af,
      Metadata: () => sR,
      OPERATION: () => aX,
      Reflection: () => Xa,
      ReflectionField: () => tf,
      ReflectionType: () => rf,
      Root: () => Ff,
      Schema: () => Mf,
      SetSchema: () => Af,
      StateCallbackStrategy: () => fa,
      StateView: () => vf,
      StreamSchema: () => of,
      TypeContext: () => qR,
      createPool: () => Aa,
      decode: () => TR,
      decodeKeyValueOperation: () => gC,
      decodeSchemaOperation: () => OC,
      defineCustomTypes: () => zR,
      defineTypes: () => pf,
      deprecated: () => Zf,
      dumpChanges: () => Vf,
      encode: () => RR,
      encodeArray: () => vC,
      encodeIndexedEntry: () => kC,
      encodeKeyValueOperation: () => mC,
      encodeMapEntry: () => yC,
      encodeSchemaOperation: () => xC,
      UG: () => bf,
      fullStateOnly: () => jf,
      getDecoderStateCallbacks: () => Ra,
      getEncodeDescriptor: () => XC,
      getRawChangesCallback: () => Ca,
      isBuilder: () => df,
      patchOnly: () => uf,
      registerType: () => SR,
      schema: () => Bf,
      t: () => Nf,
      type: () => Sf,
      unreliable: () => Tf,
      view: () => Qf
    });
    const fX = 255;
    var aX;

    function nX(XX) {
      Object.defineProperty(XX, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(XX) {
      XX[XX.ADD = 128] = "ADD", XX[XX.REPLACE = 0] = "REPLACE", XX[XX.DELETE = 64] = "DELETE", XX[XX.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", XX[XX.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", XX[XX.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", XX[XX.CLEAR = 10] = "CLEAR", XX[XX.REVERSE = 15] = "REVERSE", XX[XX.MOVE = 32] = "MOVE", XX[XX.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", XX[XX.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(aX || (aX = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const AX = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const XX = "colyseus.symbolRegistry",
        RX = AX[XX] || (AX[XX] = Object.create(null));
      Symbol.for = function(XX) {
        return RX[XX] || (RX[XX] = Symbol(XX))
      }, Symbol.keyFor = function(XX) {
        for (const CX in RX)
          if (RX[CX] === XX) return CX
      }
    }
    const oX = Symbol.for("$refId"),
      iX = "~track",
      LX = "~encoder",
      cX = "~decoder",
      dX = "~filter",
      hX = "~getByIndex",
      PX = "~deleteByIndex",
      GX = "~resyncPrune",
      NX = Symbol.for("$changes"),
      eX = Symbol.for("$childType"),
      bX = Symbol.for("$proxyTarget"),
      QX = "~onEncodeEnd",
      TX = "~reset",
      uX = "~onDecodeEnd",
      jX = Symbol.for("$values"),
      SX = "~builder",
      zX = "~descriptors",
      WX = "~__encodeDescriptor",
      ZX = "~encoders",
      JX = "~__numFields",
      pX = "~__refTypeFieldIndexes",
      BX = "~__viewFieldIndexes",
      VX = "$__fieldIndexesByViewTag",
      MX = "~__unreliableFieldIndexes",
      UX = "~__patchOnlyFieldIndexes",
      FX = "~__fullSyncSkipIndexes",
      xX = "~__fullStateOnlyFieldIndexes",
      yX = "~__streamFieldIndexes",
      kX = "~__streamPriorities";
    let mX;
    try {
      mX = new TextEncoder
    } catch (oa) {}
    const vX = new ArrayBuffer(8),
      KX = new Int32Array(vX),
      qX = new Float32Array(vX),
      lX = new Float64Array(vX),
      YX = new BigInt64Array(vX),
      DX = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(XX, RX) {
        for (var CX = 0, fX = 0, aX = 0, nX = XX.length; aX < nX; aX++)(CX = XX.charCodeAt(aX)) < 128 ? fX += 1 : CX < 2048 ? fX += 2 : CX < 55296 || CX >= 57344 ? fX += 3 : (aX++, fX += 4);
        return fX
      };

    function IX(XX, RX, CX) {
      for (var fX = 0, aX = 0, nX = RX.length; aX < nX; aX++)(fX = RX.charCodeAt(aX)) < 128 ? XX[CX.offset++] = fX : fX < 2048 ? (XX[CX.offset] = 192 | fX >> 6, XX[CX.offset + 1] = 128 | 63 & fX, CX.offset += 2) : fX < 55296 || fX >= 57344 ? (XX[CX.offset] = 224 | fX >> 12, XX[CX.offset + 1] = 128 | fX >> 6 & 63, XX[CX.offset + 2] = 128 | 63 & fX, CX.offset += 3) : (aX++, fX = 65536 + ((1023 & fX) << 10 | 1023 & RX.charCodeAt(aX)), XX[CX.offset] = 240 | fX >> 18, XX[CX.offset + 1] = 128 | fX >> 12 & 63, XX[CX.offset + 2] = 128 | fX >> 6 & 63, XX[CX.offset + 3] = 128 | 63 & fX, CX.offset += 4)
    }

    function wX(XX, RX, CX) {
      XX[CX.offset++] = 255 & RX
    }

    function HX(XX, RX, CX) {
      XX[CX.offset++] = 255 & RX, XX[CX.offset++] = RX >> 8 & 255
    }

    function sX(XX, RX, CX) {
      XX[CX.offset++] = 255 & RX, XX[CX.offset++] = RX >> 8 & 255
    }

    function OX(XX, RX, CX) {
      XX[CX.offset++] = 255 & RX, XX[CX.offset++] = RX >> 8 & 255, XX[CX.offset++] = RX >> 16 & 255, XX[CX.offset++] = RX >> 24 & 255
    }

    function gX(XX, RX, CX) {
      const fX = RX >> 24,
        aX = RX >> 16,
        nX = RX >> 8,
        AX = RX;
      XX[CX.offset++] = 255 & AX, XX[CX.offset++] = 255 & nX, XX[CX.offset++] = 255 & aX, XX[CX.offset++] = 255 & fX
    }

    function EX(XX, RX, CX) {
      const fX = Math.floor(RX / Math.pow(2, 32));
      gX(XX, RX >>> 0, CX), gX(XX, fX, CX)
    }

    function tX(XX, RX, CX) {
      const fX = RX / Math.pow(2, 32) | 0;
      gX(XX, RX >>> 0, CX), gX(XX, fX, CX)
    }

    function rX(XX, RX, CX) {
      qX[0] = RX, OX(XX, KX[0], CX)
    }

    function XR(XX, RX, CX) {
      lX[0] = RX, OX(XX, KX[0], CX), OX(XX, KX[1], CX)
    }
    const RR = {
        int8: wX,
        uint8: function(XX, RX, CX) {
          XX[CX.offset++] = 255 & RX
        },
        int16: HX,
        uint16: sX,
        int32: OX,
        uint32: gX,
        int64: EX,
        uint64: tX,
        bigint64: function(XX, RX, CX) {
          YX[0] = BigInt.asIntN(64, RX), OX(XX, KX[0], CX), OX(XX, KX[1], CX)
        },
        biguint64: function(XX, RX, CX) {
          YX[0] = BigInt.asIntN(64, RX), OX(XX, KX[0], CX), OX(XX, KX[1], CX)
        },
        float32: rX,
        float64: XR,
        boolean: function(XX, RX, CX) {
          XX[CX.offset++] = RX ? 1 : 0
        },
        string: function(XX, RX, CX) {
          RX || (RX = "");
          let fX = DX(RX, "utf8"),
            aX = 0;
          if (fX < 32) XX[CX.offset++] = 160 | fX, aX = 1;
          else if (fX < 256) XX[CX.offset++] = 217, XX[CX.offset++] = fX, aX = 2;
          else if (fX < 65536) XX[CX.offset++] = 218, sX(XX, fX, CX), aX = 3;
          else {
            if (!(fX < 4294967296)) throw new Error("String too long");
            XX[CX.offset++] = 219, gX(XX, fX, CX), aX = 5
          }
          return IX(XX, RX, CX), aX + fX
        },
        number: function XX(RX, CX, fX) {
          return isNaN(CX) ? XX(RX, 0, fX) : isFinite(CX) ? CX !== (0 | CX) ? Math.abs(CX) <= 34028235e31 && (qX[0] = CX, Math.abs(Math.abs(qX[0]) - Math.abs(CX)) < 1e-4) ? (RX[fX.offset++] = 202, rX(RX, CX, fX), 5) : (RX[fX.offset++] = 203, XR(RX, CX, fX), 9) : CX >= 0 ? CX < 128 ? (RX[fX.offset++] = 255 & CX, 1) : CX < 256 ? (RX[fX.offset++] = 204, RX[fX.offset++] = 255 & CX, 2) : CX < 65536 ? (RX[fX.offset++] = 205, sX(RX, CX, fX), 3) : CX < 4294967296 ? (RX[fX.offset++] = 206, gX(RX, CX, fX), 5) : (RX[fX.offset++] = 207, tX(RX, CX, fX), 9) : CX >= -32 ? (RX[fX.offset++] = 224 | CX + 32, 1) : CX >= -128 ? (RX[fX.offset++] = 208, wX(RX, CX, fX), 2) : CX >= -32768 ? (RX[fX.offset++] = 209, HX(RX, CX, fX), 3) : CX >= -2147483648 ? (RX[fX.offset++] = 210, OX(RX, CX, fX), 5) : (RX[fX.offset++] = 211, EX(RX, CX, fX), 9) : XX(RX, CX > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, fX)
        },
        utf8Write: IX,
        utf8Length: DX
      },
      CR = new ArrayBuffer(8),
      fR = new Int32Array(CR),
      aR = new Float32Array(CR),
      nR = new Float64Array(CR),
      AR = new BigUint64Array(CR),
      oR = new BigInt64Array(CR);

    function iR(XX, RX, CX) {
      CX > XX.length - RX.offset && (CX = XX.length - RX.offset);
      for (var fX = "", aX = 0, nX = RX.offset, AX = RX.offset + CX; nX < AX; nX++) {
        var oX = XX[nX];
        if (0 !== (128 & oX))
          if (192 !== (224 & oX))
            if (224 !== (240 & oX)) {
              if (240 !== (248 & oX)) {
                console.error("decode.utf8Read(): Invalid byte " + oX + " at offset " + nX + ". Skip to end of string: " + (RX.offset + CX));
                break
              }(aX = (7 & oX) << 18 | (63 & XX[++nX]) << 12 | (63 & XX[++nX]) << 6 | 63 & XX[++nX]) >= 65536 ? (aX -= 65536, fX += String.fromCharCode(55296 + (aX >>> 10), 56320 + (1023 & aX))) : fX += String.fromCharCode(aX)
            } else fX += String.fromCharCode((15 & oX) << 12 | (63 & XX[++nX]) << 6 | 63 & XX[++nX]);
        else fX += String.fromCharCode((31 & oX) << 6 | 63 & XX[++nX]);
        else fX += String.fromCharCode(oX)
      }
      return RX.offset += CX, fX
    }

    function LR(XX, RX) {
      return cR(XX, RX) << 24 >> 24
    }

    function cR(XX, RX) {
      return XX[RX.offset++]
    }

    function dR(XX, RX) {
      return hR(XX, RX) << 16 >> 16
    }

    function hR(XX, RX) {
      return XX[RX.offset++] | XX[RX.offset++] << 8
    }

    function PR(XX, RX) {
      return XX[RX.offset++] | XX[RX.offset++] << 8 | XX[RX.offset++] << 16 | XX[RX.offset++] << 24
    }

    function GR(XX, RX) {
      return PR(XX, RX) >>> 0
    }

    function NR(XX, RX) {
      return fR[0] = PR(XX, RX), aR[0]
    }

    function eR(XX, RX) {
      return fR[0] = PR(XX, RX), fR[1] = PR(XX, RX), nR[0]
    }

    function bR(XX, RX) {
      const CX = GR(XX, RX);
      return PR(XX, RX) * Math.pow(2, 32) + CX
    }

    function QR(XX, RX) {
      const CX = GR(XX, RX);
      return GR(XX, RX) * Math.pow(2, 32) + CX
    }
    const TR = {
        utf8Read: iR,
        int8: LR,
        uint8: cR,
        int16: dR,
        uint16: hR,
        int32: PR,
        uint32: GR,
        float32: NR,
        float64: eR,
        int64: bR,
        uint64: QR,
        bigint64: function(XX, RX) {
          return fR[0] = PR(XX, RX), fR[1] = PR(XX, RX), oR[0]
        },
        biguint64: function(XX, RX) {
          return fR[0] = PR(XX, RX), fR[1] = PR(XX, RX), AR[0]
        },
        boolean: function(XX, RX) {
          return cR(XX, RX) > 0
        },
        string: function(XX, RX) {
          const CX = XX[RX.offset++];
          let fX;
          return CX < 192 ? fX = 31 & CX : 217 === CX ? fX = cR(XX, RX) : 218 === CX ? fX = hR(XX, RX) : 219 === CX && (fX = GR(XX, RX)), iR(XX, RX, fX)
        },
        number: function(XX, RX) {
          const CX = XX[RX.offset++];
          return CX < 128 ? CX : 202 === CX ? NR(XX, RX) : 203 === CX ? eR(XX, RX) : 204 === CX ? cR(XX, RX) : 205 === CX ? hR(XX, RX) : 206 === CX ? GR(XX, RX) : 207 === CX ? QR(XX, RX) : 208 === CX ? LR(XX, RX) : 209 === CX ? dR(XX, RX) : 210 === CX ? PR(XX, RX) : 211 === CX ? bR(XX, RX) : CX > 223 ? -1 * (255 - CX + 1) : void 0
        },
        stringCheck: function(XX, RX) {
          const CX = XX[RX.offset];
          return CX < 192 && CX > 160 || 217 === CX || 218 === CX || 219 === CX
        }
      },
      uR = {},
      jR = new Map;

    function SR(XX, RX) {
      RX.constructor && (Object.prototype.hasOwnProperty.call(RX, "constructor") && null == RX.constructor[Symbol.metadata] && nX(RX.constructor), jR.set(RX.constructor, XX), uR[XX] = RX), RX.encode && (RR[XX] = RX.encode), RX.decode && (TR[XX] = RX.decode)
    }

    function zR(XX) {
      for (const RX in XX) SR(RX, XX[RX]);
      return XX => Sf(XX)
    }
    const WR = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function ZR() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function JR(XX) {
      return XX._stream ??= ZR()
    }

    function pR(XX, RX, CX) {
      0 === RX.activeViews.size && JR(XX).broadcastPending.add(CX)
    }

    function BR(XX, RX, CX, fX) {
      const nX = XX._stream;
      if (void 0 === nX) return !0;
      let AX = !1;
      return nX.broadcastPending.delete(fX) ? AX = !0 : nX.sentBroadcast.delete(fX) && nX.broadcastDeletes.add(fX), RX.forEachActiveView((XX => {
        const RX = nX.pendingByView.get(XX.id);
        if (RX?.has(fX)) return RX.delete(fX), void(AX = !0);
        const oX = nX.sentByView.get(XX.id);
        if (oX?.has(fX)) {
          oX.delete(fX);
          let RX = XX.changes.get(CX);
          void 0 === RX && (RX = new Map, XX.changes.set(CX, RX)), RX.set(fX, aX.DELETE)
        }
      })), AX
    }

    function VR(XX, RX) {
      const CX = XX._stream?.pendingByView;
      if (void 0 === CX) return !1;
      for (const [fX, aX] of CX)
        if (aX.size > 0 && void 0 !== RX.activeViews.get(fX)?.deref()) return !0;
      return !1
    }

    function MR(XX) {
      const RX = XX._stream;
      return void 0 !== RX && (RX.broadcastPending.size > 0 || RX.broadcastDeletes.size > 0)
    }

    function UR(XX, RX, CX) {
      const fX = JR(XX);
      let aX = fX.pendingByView.get(RX);
      void 0 === aX && (aX = new Set, fX.pendingByView.set(RX, aX)), aX.add(CX)
    }

    function FR(XX, RX) {
      const CX = XX._stream;
      void 0 !== CX && (CX.pendingByView.delete(RX), CX.sentByView.delete(RX), CX.priorityByView?.delete(RX))
    }
    const xR = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function yR(XX) {
      if (null == XX || "object" !== typeof XX) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: RX,
        max: CX
      } = XX;
      if ("number" !== typeof RX || "number" !== typeof CX || !(CX > RX) || !Number.isFinite(RX) || !Number.isFinite(CX)) throw new Error(`t.quantized(): require finite min < max (got min=${RX}, max=${CX}).`);
      const fX = XX.bits ?? 16;
      if (8 !== fX && 16 !== fX && 32 !== fX) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${fX}).`);
      const aX = XX.mode ?? "clamp";
      if ("clamp" !== aX && "wrap" !== aX) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(aX)}).`);
      const nX = "wrap" === aX,
        AX = Math.pow(2, fX);
      return {
        min: RX,
        max: CX,
        bits: fX,
        wrap: nX,
        wire: xR[fX],
        range: CX - RX,
        span: nX ? AX : RX === -CX ? AX - 2 : AX - 1
      }
    }

    function kR(XX) {
      return null !== XX && "object" === typeof XX && void 0 !== XX.quantized
    }

    function mR(XX, RX) {
      if (XX.wrap) {
        if (!Number.isFinite(RX)) return 0;
        const CX = XX.range;
        let fX = (RX - XX.min) % CX;
        fX < 0 && (fX += CX);
        const aX = XX.span;
        return Math.floor(fX / CX * aX + .5) % aX
      }
      if (RX !== RX) return 0;
      const CX = RX < XX.min ? XX.min : RX > XX.max ? XX.max : RX;
      return Math.floor((CX - XX.min) / XX.range * XX.span + .5)
    }

    function vR(XX, RX) {
      return XX.min + RX / XX.span * XX.range
    }

    function KR(XX) {
      const RX = RR[XX.wire];
      return (CX, fX, aX) => RX(CX, mR(XX, fX), aX)
    }
    class qR {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(XX) {
        const RX = Object.getPrototypeOf(XX);
        if (RX !== Mf) {
          let CX = qR.inheritedTypes.get(RX);
          CX || (CX = new Set, qR.inheritedTypes.set(RX, CX)), CX.add(XX)
        }
      }
      static cache(XX) {
        let RX = qR.cachedContexts.get(XX);
        return RX || (RX = new qR(XX), qR.cachedContexts.set(XX, RX)), RX
      }
      constructor(XX) {
        XX && this.discoverTypes(XX)
      }
      has(XX) {
        return this.schemas.has(XX)
      }
      get(XX) {
        return this.types[XX]
      }
      add(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(XX) && (this.types[RX] = XX, null == XX[Symbol.metadata] && sR.initialize(XX), this.schemas.set(XX, RX), !0)
      }
      getTypeId(XX) {
        return this.schemas.get(XX)
      }
      discoverTypes(XX) {
        if (!this.add(XX)) return;
        qR.inheritedTypes.get(XX)?.forEach((XX => {
          this.discoverTypes(XX)
        }));
        let RX = XX;
        for (;
          (RX = Object.getPrototypeOf(RX)) && RX !== Mf && RX !== Function.prototype;) this.discoverTypes(RX);
        const CX = XX[Symbol.metadata];
        (CX[BX] || CX[yX]) && (this.hasFilters = !0);
        for (const fX in CX) {
          const XX = CX[fX].type;
          if ("string" !== typeof XX && !kR(XX))
            if ("function" === typeof XX) this.discoverTypes(XX);
            else {
              const RX = Object.values(XX)[0];
              if ("string" === typeof RX) continue;
              this.discoverTypes(RX)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function lR(XX) {
      const RX = DR(XX);
      return RX ? {
        complexTypeKlass: uR[RX],
        childType: XX[RX]
      } : {
        complexTypeKlass: !1,
        childType: XX
      }
    }

    function YR(XX, RX) {
      const CX = IR(XX),
        fX = DR(CX),
        aX = fX && DR(CX[fX]);
      if (aX) throw new Error(`${RX?`${RX}: `:""}@colyseus/schema: nested collections are not supported ("${fX}" of "${aX}"). Collections can only hold primitive types or Schema classes, wrap the inner ${aX} in a Schema class.`);
      return CX
    }

    function DR(XX) {
      return "object" === typeof XX && null !== XX ? Object.keys(XX).find((XX => void 0 !== uR[XX])) : void 0
    }

    function IR(XX) {
      if ("object" !== typeof XX || null === XX) return XX;
      if (Array.isArray(XX)) return {
        array: IR(XX[0])
      };
      const RX = function(XX) {
        const RX = Object.keys(XX),
          CX = RX.filter((XX => /\d+/.test(XX)));
        if (CX.length > 0 && CX.length === RX.length / 2 && XX[XX[CX[0]]] == CX[0]) return "number";
        if (RX.length > 0 && RX.every((RX => XX[RX] === RX))) return "string"
      }(XX);
      if (RX) return RX;
      if (kR(XX)) return "string" === typeof XX.quantized.wire ? XX : {
        quantized: yR(XX.quantized)
      };
      if (void 0 !== XX.type) return IR(XX.type);
      const CX = DR(XX);
      return CX && (XX[CX] = IR(XX[CX])), XX
    }
    const wR = [pX, MX, UX, FX, xX, yX, ZX];

    function HR(XX, RX, CX) {
      XX[RX] || Object.defineProperty(XX, RX, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), XX[RX].push(CX)
    }
    const sR = {
        addField(XX, RX, CX, fX, aX) {
          if (RX >= 63) throw new Error(`Can't define field '${CX}'.\nSchema instances may only have up to 63 fields.`);
          XX[RX] = Object.assign(XX[RX] || {}, {
            type: fX,
            index: RX,
            name: CX
          }), Object.defineProperty(XX, zX, {
            value: XX[zX] || {},
            enumerable: !1,
            configurable: !0
          }), XX[zX][CX] = aX || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(XX, JX, {
            value: RX,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(XX, CX, {
            value: RX,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof XX[RX].type || kR(XX[RX].type) || (void 0 === XX[pX] && Object.defineProperty(XX, pX, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), XX[pX].push(RX));
          const nX = XX[RX].type;
          if (nX && "object" === typeof nX && void 0 !== nX.stream) {
            if (void 0 !== nX.array) throw new Error(WR);
            XX[RX].stream = !0, XX[yX] || Object.defineProperty(XX, yX, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), XX[yX].includes(RX) || XX[yX].push(RX);
            const aX = fX?.priority;
            "function" === typeof aX && sR.setStreamPriority(XX, CX, aX)
          }
        },
        setTag(XX, RX, CX) {
          const fX = XX[RX];
          if (XX[fX].tag = CX, XX[BX] || (Object.defineProperty(XX, BX, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(XX, VX, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), XX[BX].push(fX), CX < 0) XX[VX][CX] || (XX[VX][CX] = []), XX[VX][CX].push(fX);
          else
            for (let aX = CX; aX > 0; aX &= aX - 1) {
              const RX = aX & -aX;
              XX[VX][RX] || (XX[VX][RX] = []), XX[VX][RX].push(fX)
            }
        },
        setUnreliable(XX, RX) {
          const CX = XX[RX];
          if ("string" !== typeof XX[CX].type) throw new Error(`@unreliable cannot be applied to ref-type field "${RX}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          XX[CX].unreliable = !0, XX[MX] || Object.defineProperty(XX, MX, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), XX[MX].push(CX)
        },
        setPatchOnly(XX, RX) {
          const CX = XX[RX];
          if (XX[CX].fullStateOnly) throw new Error(`field "${RX}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          XX[CX].patchOnly = !0, HR(XX, UX, CX), HR(XX, FX, CX)
        },
        setDeprecated(XX, RX) {
          const CX = XX[RX];
          XX[CX].deprecated = !0, HR(XX, FX, CX), Object.defineProperty(XX, CX, {
            value: XX[CX],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(XX, RX) {
          const CX = XX[RX];
          if (XX[CX].patchOnly) throw new Error(`field "${RX}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          XX[CX].fullStateOnly = !0, HR(XX, xX, CX)
        },
        setStream(XX, RX) {
          const CX = XX[RX];
          XX[CX].stream = !0, XX[yX] || Object.defineProperty(XX, yX, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), XX[yX].push(CX)
        },
        setStreamPriority(XX, RX, CX) {
          const fX = XX[RX];
          XX[kX] || Object.defineProperty(XX, kX, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), XX[kX][fX] = CX
        },
        getStreamPriority: (XX, RX) => XX?.[kX]?.[RX],
        defineField(XX, RX, CX, fX, aX) {
          const nX = YR(aX, `${XX.name}.${fX}`),
            {
              complexTypeKlass: AX,
              childType: oX
            } = lR(nX);
          sR.addField(RX, CX, fX, nX, Wf(fX, CX, oX, AX)), RX[zX][fX] && Object.defineProperty(XX.prototype, fX, RX[zX][fX]), ("string" === typeof nX || kR(nX)) && (RX[ZX] || Object.defineProperty(RX, ZX, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), RX[ZX][CX] = "string" === typeof nX ? RR[nX] : KR(nX.quantized))
        },
        setFields(XX, RX) {
          const CX = XX.prototype.constructor;
          qR.register(CX);
          const fX = Object.getPrototypeOf(CX),
            aX = fX && fX[Symbol.metadata],
            nX = sR.initialize(CX);
          CX[iX] || (CX[iX] = Mf[iX]), CX[LX] || (CX[LX] = Mf[LX]), CX[cX] || (CX[cX] = Mf[cX]), CX.prototype.toJSON || (CX.prototype.toJSON = Mf.prototype.toJSON);
          let AX = nX[JX] ?? (aX && aX[JX]) ?? -1;
          AX++, nX[ZX] || Object.defineProperty(nX, ZX, {
            value: aX?.[ZX] ? [...aX[ZX]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const oX in RX) {
            if (void 0 !== nX[oX]) throw new Error(`@colyseus/schema: Duplicate '${oX}' definition on '${CX.name||"(anonymous)"}'.`);
            sR.defineField(CX, nX, AX, oX, RX[oX]), AX++
          }
          return XX
        },
        isDeprecated: (XX, RX) => !0 === XX[RX].deprecated,
        initialize(XX) {
          const RX = Object.getPrototypeOf(XX),
            CX = RX[Symbol.metadata];
          let fX = XX[Symbol.metadata] ?? Object.create(null);
          if (RX !== Mf && fX === CX && (fX = Object.create(null), CX)) {
            Object.setPrototypeOf(fX, CX), Object.defineProperty(fX, JX, {
              value: CX[JX],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== CX[BX] && (Object.defineProperty(fX, BX, {
              value: [...CX[BX]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(fX, VX, {
              value: {
                ...CX[VX]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const XX of wR) {
              const RX = CX[XX];
              void 0 !== RX && Object.defineProperty(fX, XX, {
                value: [...RX],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(fX, zX, {
              value: {
                ...CX[zX]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(XX, Symbol.metadata, {
            value: fX,
            writable: !1,
            configurable: !0
          }), fX
        },
        isValidInstance: XX => XX.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(XX.constructor[Symbol.metadata], JX),
        getFields(XX) {
          const RX = XX[Symbol.metadata],
            CX = {};
          for (let fX = 0; fX <= RX[JX]; fX++) CX[RX[fX].name] = RX[fX].type;
          return CX
        },
        hasViewTagAtIndex: (XX, RX) => XX?.[BX]?.includes(RX),
        hasUnreliableAtIndex: (XX, RX) => XX?.[MX]?.includes(RX),
        hasPatchOnlyAtIndex: (XX, RX) => XX?.[UX]?.includes(RX),
        hasFullStateOnlyAtIndex: (XX, RX) => XX?.[xX]?.includes(RX),
        hasStreamAtIndex: (XX, RX) => XX?.[yX]?.includes(RX)
      },
      OR = (XX, RX, CX) => XX(RX, CX);
    class gR {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(XX) {
        this.ops = new Uint8Array(Math.max(XX + 1, 1))
      }
      record(XX, RX) {
        const CX = this.ops[XX];
        0 === CX ? this.ops[XX] = RX : (CX === aX.DELETE || CX === aX.ADD && RX === aX.DELETE_AND_ADD) && (this.ops[XX] = aX.DELETE_AND_ADD), XX < 32 ? this.dirtyLow |= 1 << XX : this.dirtyHigh |= 1 << XX - 32
      }
      recordDelete(XX, RX) {
        this.ops[XX] = RX, XX < 32 ? this.dirtyLow |= 1 << XX : this.dirtyHigh |= 1 << XX - 32
      }
      recordRaw(XX, RX) {
        this.record(XX, RX)
      }
      operationAt(XX) {
        const RX = this.ops[XX];
        return 0 === RX ? void 0 : RX
      }
      setOperationAt(XX, RX) {
        this.ops[XX] = RX
      }
      forEach(XX) {
        this.forEachWithCtx(XX, OR)
      }
      forEachWithCtx(XX, RX) {
        let CX = this.dirtyLow,
          fX = this.dirtyHigh;
        const aX = this.ops;
        for (; 0 !== CX;) {
          const fX = CX & -CX,
            nX = 31 - Math.clz32(fX);
          CX ^= fX, RX(XX, nX, aX[nX])
        }
        for (; 0 !== fX;) {
          const CX = fX & -fX,
            nX = 31 - Math.clz32(CX) + 32;
          fX ^= CX, RX(XX, nX, aX[nX])
        }
      }
      size() {
        return tR(this.dirtyLow) + tR(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class ER {
      fN = new Map;
      pureOps = [];
      record(XX, RX) {
        const CX = this.fN.get(XX);
        void 0 === CX ? this.fN.set(XX, RX) : (CX === aX.DELETE || CX === aX.ADD && RX === aX.DELETE_AND_ADD) && this.fN.set(XX, aX.DELETE_AND_ADD)
      }
      recordDelete(XX, RX) {
        this.fN.set(XX, RX)
      }
      recordRaw(XX, RX) {
        this.fN.set(XX, RX)
      }
      recordPure(XX) {
        this.pureOps.push([this.fN.size, XX])
      }
      operationAt(XX) {
        return this.fN.get(XX)
      }
      setOperationAt(XX, RX) {
        this.fN.has(XX) && this.fN.set(XX, RX)
      }
      forEach(XX) {
        this.forEachWithCtx(XX, OR)
      }
      forEachWithCtx(XX, RX) {
        const CX = this.pureOps;
        if (CX.length > 0) {
          let fX = 0,
            aX = 0;
          for (const [nX, AX] of this.fN) {
            for (; fX < CX.length && CX[fX][0] <= aX;) {
              const aX = CX[fX++][1];
              RX(XX, -aX, aX)
            }
            RX(XX, nX, AX), aX++
          }
          for (; fX < CX.length;) {
            const aX = CX[fX++][1];
            RX(XX, -aX, aX)
          }
        } else
          for (const [fX, aX] of this.fN) RX(XX, fX, aX)
      }
      size() {
        return this.fN.size + this.pureOps.length
      }
      has() {
        return this.fN.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.fN.clear(), this.pureOps.length = 0
      }
      shift(XX) {
        const RX = new Map;
        for (const [CX, fX] of this.fN) RX.set(CX + XX, fX);
        this.fN = RX
      }
    }

    function tR(XX) {
      return 16843009 * ((XX = (858993459 & (XX -= XX >>> 1 & 1431655765)) + (XX >>> 2 & 858993459)) + (XX >>> 4) & 252645135) >>> 24
    }

    function rR(XX) {
      if (void 0 === XX) return 0;
      let RX = 0;
      for (let CX = 0, fX = XX.length; CX < fX; CX++) {
        const fX = XX[CX];
        fX < 32 && (RX |= 1 << fX)
      }
      return RX
    }

    function XC(XX) {
      const RX = XX.constructor;
      if (Object.prototype.hasOwnProperty.call(RX, WX)) return RX[WX];
      const CX = RX[Symbol.metadata],
        fX = sR.isValidInstance(XX),
        aX = (CX?.[BX]?.length ?? 0) > 0,
        nX = function(XX) {
          const RX = [],
            CX = [],
            fX = [],
            aX = [],
            nX = XX?.[JX];
          if (void 0 === nX) return {
            names: RX,
            types: CX,
            tags: fX,
            encoders: aX
          };
          const AX = XX[ZX];
          for (let oX = 0; oX <= nX; oX++) {
            const nX = XX[oX];
            void 0 !== nX ? (RX[oX] = nX.name, CX[oX] = nX.type, fX[oX] = nX.tag, aX[oX] = AX?.[oX]) : (RX[oX] = void 0, CX[oX] = void 0, fX[oX] = void 0, aX[oX] = void 0)
          }
          return {
            names: RX,
            types: CX,
            tags: fX,
            encoders: aX
          }
        }(CX),
        AX = fX && !aX ? void 0 : RX[dX],
        oX = {
          encoder: RX[LX],
          filter: AX,
          metadata: CX,
          isSchema: fX,
          filterBitmask: fX ? rR(CX?.[BX]) : 0,
          hasAnyFullStateOnly: (CX?.[xX]?.length ?? 0) > 0,
          hasAnyUnreliable: (CX?.[MX]?.length ?? 0) > 0,
          hasAnyStream: (CX?.[yX]?.length ?? 0) > 0,
          hasAnyView: aX,
          fullStateOnlyBitmask: rR(CX?.[xX]),
          unreliableBitmask: rR(CX?.[MX]),
          streamBitmask: rR(CX?.[yX]),
          names: nX.names,
          types: nX.types,
          tags: nX.tags,
          encoders: nX.encoders
        };
      return Object.defineProperty(RX, WX, {
        value: oX,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), oX
    }

    function RC(XX, RX) {
      if (void 0 !== XX.parentRef && RX(XX.parentRef, XX._parentIndex)) return !0;
      for (let CX = XX.extraParents; void 0 !== CX; CX = CX.next)
        if (RX(CX.ref, CX.index)) return !0;
      return !1
    }
    const CC = (XX, RX) => {
        XX.isFieldUnreliable(RX) ? XX.ensureUnreliableRecorder().record(RX, aX.ADD) : XX.record(RX, aX.ADD)
      },
      fC = (XX, RX) => XX(RX);

    function aC(XX, RX, CX) {
      const fX = XX.refTarget;
      if (void 0 !== fX[eX]) {
        if (XX.isPatchOnly) return;
        if (Array.isArray(fX.items)) {
          const XX = fX.items;
          for (let fX = 0, aX = XX.length; fX < aX; fX++) void 0 !== XX[fX] && CX(RX, fX)
        } else if (void 0 !== fX.journal)
          for (const [XX, aX] of fX.journal.keyByIndex) fX.$items.has(aX) && CX(RX, XX);
        else if (void 0 !== fX.$items)
          for (const XX of fX.$items.keys()) CX(RX, XX)
      } else {
        const aX = XX.metadata;
        if (!aX) return;
        const nX = aX[JX] ?? -1,
          AX = aX[FX],
          oX = XX.encDescriptor.names;
        for (let XX = 0; XX <= nX; XX++) {
          const aX = oX[XX];
          if (void 0 === aX) continue;
          if (AX && AX.includes(XX)) continue;
          const nX = fX[aX];
          void 0 !== nX && null !== nX && CX(RX, XX)
        }
      }
    }

    function nC(XX, RX, CX, fX) {
      ! function(XX, RX, CX) {
        if (!RX) return;
        const fX = RX[NX],
          aX = !fX._isSchema;
        let nX;
        aX ? (RX = fX.parent, CX = fX.parentIndex, nX = RX?.[NX].metadata) : nX = fX.metadata;
        const AX = (nX?.[UX]?.includes(CX) ? WC : 0) | (nX?.[xX]?.includes(CX) ? ZC : 0),
          oX = fX.flags & BC | AX,
          iX = XX.flags;
        XX.flags = iX | oX;
        oX & ~iX & ZC && (XX.reset(), XX.unreliableRecorder?.reset());
        const LX = XX.root?.types;
        if (!LX?.hasFilters) return;
        const cX = nX?.[BX]?.includes(CX) ?? !1,
          dX = nX?.[yX]?.includes(CX) ?? !1,
          hX = fX.isFiltered || cX || dX;
        if (XX.isFiltered = hX, dX && !aX) {
          XX.isStreamCollection = !0;
          const RX = JR(XX.ref);
          if (void 0 === RX.priority) {
            const XX = sR.getStreamPriority(nX, CX);
            void 0 !== XX && (RX.priority = XX)
          }
          XX.root?.registerStream(XX.ref)
        }
        if (hX) {
          const RX = oC(XX);
          XX.isVisibilitySharedWithParent = fX.isFiltered && RX && !dX && (!cX || aX && nX[CX].tag !== ef)
        }
      }(XX, RX, CX), XX.isFullStateOnly || (XX.has() && XX.root?.enqueueChangeTree(XX), XX.unreliableRecorder?.has() && XX.root?.enqueueUnreliable(XX), XX.has() || XX.unreliableRecorder?.has() || XX.root?.enqueueChangeTree(XX))
    }

    function AC(XX) {
      const RX = XX.pendingFilterRefresh;
      for (let CX = 0; CX < RX.length; CX++) {
        const XX = RX[CX];
        0 !== (XX.flags & pC) && iC(XX)
      }
      RX.length = 0
    }

    function oC(XX) {
      return XX._isSchema || "string" !== typeof XX.refTarget[eX]
    }

    function iC(XX) {
      XX.flags &= ~pC;
      const RX = XX.root;
      if (void 0 === RX || void 0 === XX.parentRef) return;
      const CX = oC(XX);
      let fX = PC(XX, XX.parentRef, XX._parentIndex, CX);
      for (let nX = XX.extraParents; void 0 !== nX && fX !== hC; nX = nX.next) fX |= PC(XX, nX.ref, nX.index, CX);
      if (0 === fX) return;
      XX.isVisibilitySharedWithParent = 0 !== (fX & dC);
      const aX = 0 === (fX & cC);
      aX !== XX.isFiltered && (XX.isFiltered = aX, aX || XX.isFullStateOnly || (XX.forEachLiveWithCtx(XX, CC), XX.has() && RX.enqueueChangeTree(XX), XX.unreliableRecorder?.has() && RX.enqueueUnreliable(XX)), XX.forEachChildWithCtx(XX, GC))
    }
    const LC = 1,
      cC = 2,
      dC = 4,
      hC = LC | cC | dC;

    function PC(XX, RX, CX, fX) {
      const aX = RX[NX];
      if (aX.root !== XX.root || ! function(XX, RX, CX) {
          const fX = RX.refTarget;
          if (RX.isArray) {
            const RX = fX.items,
              aX = RX[CX];
            if (void 0 !== aX && aX[NX] === XX) return !0;
            for (let CX = 0, fX = RX.length; CX < fX; CX++) {
              const fX = RX[CX];
              if (void 0 !== fX && fX[NX] === XX) return !0
            }
            return !1
          }
          const aX = RX.getValue(CX);
          return void 0 !== aX && aX[NX] === XX
        }(XX, aX, CX)) return 0;
      aX.flags & pC && iC(aX);
      let nX = LC;
      if (aX._isSchema) {
        void 0 !== aX.encDescriptor.tags[CX] || aX.isFieldStream(CX) || (aX.isFiltered ? fX && (nX |= dC) : nX |= cC)
      } else if (aX.isFiltered) {
        if (fX && !aX.isStreamCollection) {
          const XX = aX.parent?.[NX];
          (XX?._isSchema ? XX.encDescriptor.tags[aX.parentIndex] : void 0) !== ef && (nX |= dC)
        }
      } else nX |= cC;
      return nX
    }
    const GC = (XX, RX, CX) => {
      iC(RX)
    };

    function NC(XX, RX, CX, fX) {
      if (XX.addParent(RX, fX), !CX) return;
      const aX = CX.add(XX);
      CX !== XX.root && (XX.root = CX, nC(XX, RX, fX));
      const nX = RX?.[NX];
      if (void 0 !== nX && void 0 !== nX.subscribedViews && void 0 !== RX[eX] && function(XX, RX, CX, fX) {
          const aX = XX.subscribedViews;
          if (void 0 === aX) return;
          const nX = XX.isStreamCollection,
            AX = nX ? XX.ref : void 0,
            oX = nX ? void 0 : CX[NX];
          for (let iX = 0, LX = aX.length; iX < LX; iX++) {
            let XX = aX[iX];
            for (; 0 !== XX;) {
              const CX = XX & -XX;
              XX ^= CX;
              const LX = 32 * iX + (31 - Math.clz32(CX)),
                cX = fX.activeViews.get(LX),
                dX = cX?.deref();
              void 0 !== dX ? nX ? UR(AX, LX, RX) : void 0 !== oX && dX.markVisible(oX) : aX[iX] &= ~CX
            }
          }
        }(nX, fX, XX.ref, CX), aX) {
        let RX = TC[uC];
        void 0 === RX && (RX = {
          parentRef: void 0,
          root: void 0
        }, TC[uC] = RX), RX.parentRef = XX.ref, RX.root = CX, uC++, bC(XX, RX, jC), uC--
      }
    }

    function eC(XX, RX, CX) {
      XX(RX, CX)
    }

    function bC(XX, RX, CX) {
      const fX = XX.refTarget;
      if (fX[eX]) {
        if ("string" !== typeof fX[eX]) {
          const XX = fX.items;
          if (void 0 !== XX)
            for (let fX = 0, aX = XX.length; fX < aX; fX++) {
              const aX = XX[fX];
              aX && CX(RX, aX[NX], fX)
            } else {
              const XX = fX.$items,
                aX = fX._collectionIndexes;
              for (const fX of XX.keys()) {
                const nX = XX.get(fX);
                nX && CX(RX, nX[NX], aX?.[fX] ?? fX)
              }
            }
        }
      } else {
        const aX = XX.metadata,
          nX = aX?.[pX];
        if (!nX) return;
        const AX = XX.encDescriptor.names;
        for (let XX = 0, oX = nX.length; XX < oX; XX++) {
          const aX = nX[XX],
            oX = fX[AX[aX]];
          oX && CX(RX, oX[NX], aX)
        }
      }
    }

    function QC(XX, RX, CX) {
      RX.root !== XX ? RX.setRoot(XX) : XX.add(RX)
    }
    const TC = [];
    let uC = 0;

    function jC(XX, RX, CX) {
      if (RX.root === XX.root) return XX.root.add(RX), void XX.root.moveNextToParent(RX);
      RX.setParent(XX.parentRef, XX.root, CX)
    }

    function SC(XX, RX, CX) {
      const fX = (3 & CX) << 3;
      return CX < 4 ? XX >>> fX & 255 : RX >>> fX & 255
    }
    const zC = (XX, RX, CX) => XX(RX, CX);
    const WC = 16,
      ZC = 32,
      JC = 128,
      pC = 256,
      BC = WC | ZC;
    class VC {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(XX) {
        this.flags = XX ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(XX) {
        this.flags = XX ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(XX) {
        this.flags = XX ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(XX) {
        this.flags = XX ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & WC)
      }
      set isPatchOnly(XX) {
        this.flags = XX ? this.flags | WC : this.flags & ~WC
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & ZC)
      }
      set isFullStateOnly(XX) {
        this.flags = XX ? this.flags | ZC : this.flags & ~ZC
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(XX) {
        this.flags = XX ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & JC)
      }
      set needsRestage(XX) {
        this.flags = XX ? this.flags | JC : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new gR(this.metadata?.[JX] ?? 0) : new ER), this.unreliableRecorder
      }
      isFieldUnreliable(XX) {
        const RX = this.encDescriptor;
        return !!RX.hasAnyUnreliable && (XX < 32 ? 0 !== (RX.unreliableBitmask & 1 << XX) : sR.hasUnreliableAtIndex(this.metadata, XX))
      }
      isFieldFullStateOnly(XX) {
        if (this.isFullStateOnly) return !0;
        const RX = this.encDescriptor;
        return !!RX.hasAnyFullStateOnly && (XX < 32 ? 0 !== (RX.fullStateOnlyBitmask & 1 << XX) : sR.hasFullStateOnlyAtIndex(this.metadata, XX))
      }
      isFieldStream(XX) {
        const RX = this.encDescriptor;
        return !!RX.hasAnyStream && (XX < 32 ? 0 !== (RX.streamBitmask & 1 << XX) : sR.hasStreamAtIndex(this.metadata, XX))
      }
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
        this.ref = XX, this.refTarget = RX;
        const CX = XC(XX);
        this.encDescriptor = CX, this.metadata = CX.metadata;
        const fX = CX.isSchema;
        if (this._isSchema = fX, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, fX) {
          const XX = this.metadata?.[JX] ?? 0;
          XX > 7 && (this.ops = new Uint8Array(XX + 1))
        } else this.collDirty = new Map
      }
      _opAt(XX) {
        const RX = this.ops;
        if (void 0 !== RX) return RX[XX];
        const CX = (3 & XX) << 3;
        return XX < 4 ? this.opsLow >>> CX & 255 : this.opsHigh >>> CX & 255
      }
      _opPut(XX, RX) {
        const CX = this.ops;
        if (void 0 !== CX) return void(CX[XX] = RX);
        const fX = (3 & XX) << 3,
          aX = ~(255 << fX);
        XX < 4 ? this.opsLow = this.opsLow & aX | RX << fX : this.opsHigh = this.opsHigh & aX | RX << fX
      }
      _markDirty(XX) {
        XX < 32 ? this.dirtyLow |= 1 << XX : this.dirtyHigh |= 1 << XX - 32
      }
      record(XX, RX) {
        if (this._isSchema) {
          const CX = this._opAt(XX);
          0 === CX ? this._opPut(XX, RX) : (CX === aX.DELETE || CX === aX.ADD && RX === aX.DELETE_AND_ADD) && this._opPut(XX, aX.DELETE_AND_ADD), this._markDirty(XX)
        } else {
          const CX = this.collDirty,
            fX = CX.get(XX);
          let nX;
          nX = void 0 === fX ? RX : fX === aX.DELETE || fX === aX.ADD && RX === aX.DELETE_AND_ADD ? aX.DELETE_AND_ADD : fX, CX.set(XX, nX)
        }
      }
      recordDelete(XX, RX) {
        this._isSchema ? (this._opPut(XX, RX), this._markDirty(XX)) : this.collDirty.set(XX, RX)
      }
      recordRaw(XX, RX) {
        this._isSchema ? (this._opPut(XX, RX), this._markDirty(XX)) : this.collDirty.set(XX, RX)
      }
      recordPure(XX) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, XX])
      }
      operationAt(XX) {
        if (this._isSchema) {
          const RX = this._opAt(XX);
          return 0 === RX ? void 0 : RX
        }
        return this.collDirty.get(XX)
      }
      setOperationAt(XX, RX) {
        if (this._isSchema) this._opPut(XX, RX);
        else {
          const CX = this.collDirty;
          CX.has(XX) && CX.set(XX, RX)
        }
      }
      forEach(XX) {
        this.forEachWithCtx(XX, zC)
      }
      forEachWithCtx(XX, RX) {
        if (this._isSchema) {
          let CX = this.dirtyLow,
            fX = this.dirtyHigh;
          const aX = this.ops;
          if (void 0 !== aX) {
            for (; 0 !== CX;) {
              const fX = CX & -CX,
                nX = 31 - Math.clz32(fX);
              CX ^= fX, RX(XX, nX, aX[nX])
            }
            for (; 0 !== fX;) {
              const CX = fX & -fX,
                nX = 31 - Math.clz32(CX) + 32;
              fX ^= CX, RX(XX, nX, aX[nX])
            }
          } else {
            const fX = this.opsLow,
              aX = this.opsHigh;
            for (; 0 !== CX;) {
              const nX = CX & -CX,
                AX = 31 - Math.clz32(nX);
              CX ^= nX, RX(XX, AX, SC(fX, aX, AX))
            }
          }
          return
        }
        const CX = this.collDirty,
          fX = this.collPureOps;
        if (void 0 !== fX && fX.length > 0) {
          let aX = 0,
            nX = 0;
          for (const [AX, oX] of CX) {
            for (; aX < fX.length && fX[aX][0] <= nX;) {
              const CX = fX[aX++][1];
              RX(XX, -CX, CX)
            }
            RX(XX, AX, oX), nX++
          }
          for (; aX < fX.length;) {
            const CX = fX[aX++][1];
            RX(XX, -CX, CX)
          }
        } else
          for (const [aX, nX] of CX) RX(XX, aX, nX)
      }
      size() {
        return this._isSchema ? tR(this.dirtyLow) + tR(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(XX, RX) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const CX = this.collDirty,
          fX = new Map,
          nX = !this.paused && !this.isFullStateOnly;
        if (XX > 0)
          for (const [aX, AX] of CX) aX < XX && fX.set(aX, AX);
        if (nX)
          for (let AX = 0; AX < RX; AX++) fX.set(XX + AX, aX.ADD);
        for (const [aX, AX] of CX) aX >= XX && fX.set(aX + RX, AX);
        this.collDirty = fX, nX && this.root?.enqueueChangeTree(this)
      }
      removeAt(XX, RX) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const CX = this.collDirty,
          fX = XX + RX;
        let aX = !1;
        for (const AX of CX.keys())
          if (AX >= fX) {
            aX = !0;
            break
          } if (!aX) {
          for (let RX = XX; RX < fX; RX++) CX.delete(RX);
          return
        }
        const nX = new Map;
        for (const [AX, oX] of CX) AX < XX ? nX.set(AX, oX) : AX >= fX && nX.set(AX - RX, oX);
        this.collDirty = nX
      }
      unshift(XX) {
        this.insertAt(0, XX)
      }
      setRoot(XX) {
        ! function(XX, RX) {
          XX.root = RX;
          const CX = RX.add(XX);
          nC(XX, XX.parent, XX.parentIndex), CX && bC(XX, RX, QC)
        }(this, XX)
      }
      setParent(XX, RX, CX) {
        NC(this, XX, RX, CX)
      }
      forEachChild(XX) {
        bC(this, XX, eC)
      }
      forEachChildWithCtx(XX, RX) {
        bC(this, XX, RX)
      }
      forEachLive(XX) {
        aC(this, XX, fC)
      }
      forEachLiveWithCtx(XX, RX) {
        aC(this, XX, RX)
      }
      operation(XX) {
        this.paused || this.isFullStateOnly || (this.recordPure(XX), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(XX, RX, CX) {
        if (!this.paused && !this.isFieldFullStateOnly(XX)) {
          if (this.isFieldUnreliable(XX) && !this.isNew) {
            const fX = this.ensureUnreliableRecorder();
            return CX ? fX.recordRaw(XX, RX) : fX.record(XX, RX), void this.root?.enqueueUnreliable(this)
          }
          CX ? this.recordRaw(XX, RX) : this.record(XX, RX), this.root?.enqueueChangeTree(this)
        }
      }
      change(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX.ADD;
        this._routeAndRecord(XX, RX, !1)
      }
      indexedOperation(XX, RX) {
        this._routeAndRecord(XX, RX, !0)
      }
      getChange(XX) {
        return this.operationAt(XX)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(XX) {
        const RX = this.paused;
        this.paused = !0;
        try {
          return XX()
        } finally {
          this.paused = RX
        }
      }
      markDirty(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX.ADD;
        const CX = this.paused;
        this.paused = !1;
        try {
          this.change(XX, RX)
        } finally {
          this.paused = CX
        }
      }
      getValue(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[hX](XX, RX)
      }
      delete(XX, RX) {
        if (void 0 === XX) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${XX}'`)
          } catch (oa) {
            console.warn(oa)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(XX)) return this.getValue(XX);
        const CX = this.isFieldUnreliable(XX) && !this.isNew;
        CX ? this.ensureUnreliableRecorder().recordDelete(XX, RX ?? aX.DELETE) : this.recordDelete(XX, RX ?? aX.DELETE);
        const fX = this.getValue(XX);
        return fX && fX[NX] && this.root?.remove(fX[NX]), CX ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), fX
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[QX]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[QX]?.()
      }
      discard() {
        this._isSchema || this.refTarget[QX]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const XX = XX => {
          if (XX < 0) return;
          const RX = this.getValue(XX);
          RX && RX[NX] && RX[NX].discardAll()
        };
        this.forEach(XX), this.unreliableRecorder?.forEach(XX), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(XX, RX) {
        ! function(XX, RX, CX) {
          if (XX.parentRef) {
            if (XX.parentRef[NX] === RX[NX]) return void(XX._parentIndex = CX);
            if (RC(XX, ((XX, CX) => XX[NX] === RX[NX]))) return void(XX._parentIndex = CX)
          }
          void 0 === XX.parentRef ? (XX.parentRef = RX, XX._parentIndex = CX) : (XX.extraParents = {
            ref: XX.parentRef,
            index: XX._parentIndex,
            next: XX.extraParents
          }, XX.parentRef = RX, XX._parentIndex = CX)
        }(this, XX, RX)
      }
      setParentIndex(XX, RX) {
        ! function(XX, RX, CX) {
          if (void 0 !== XX.extraParents)
            if (XX.parentRef[NX] !== RX[NX]) {
              for (let fX = XX.extraParents; void 0 !== fX; fX = fX.next)
                if (fX.ref[NX] === RX[NX]) return void(fX.index = CX)
            } else XX._parentIndex = CX;
          else XX._parentIndex = CX
        }(this, XX, RX)
      }
      removeParent() {
        return function(XX, RX) {
          if (XX.parentRef && XX.parentRef[NX] === RX[NX]) return XX.extraParents ? (XX.parentRef = XX.extraParents.ref, XX._parentIndex = XX.extraParents.index, XX.extraParents = XX.extraParents.next) : (XX.parentRef = void 0, XX._parentIndex = void 0), !0;
          let CX = XX.extraParents,
            fX = null;
          for (; CX;) {
            if (CX.ref[NX] === RX[NX]) return fX ? fX.next = CX.next : XX.extraParents = CX.next, !0;
            fX = CX, CX = CX.next
          }
          return void 0 === XX.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(XX) {
        return function(XX, RX) {
          if (void 0 !== XX.parentRef && RX(XX.parentRef, XX._parentIndex)) return {
            ref: XX.parentRef,
            index: XX._parentIndex
          };
          for (let CX = XX.extraParents; void 0 !== CX; CX = CX.next)
            if (RX(CX.ref, CX.index)) return {
              ref: CX.ref,
              index: CX.index
            }
        }(this, XX)
      }
      hasParent(XX) {
        return RC(this, XX)
      }
      indexInParent(XX) {
        return function(XX, RX) {
          if (XX.parentRef && XX.parentRef[NX] === RX[NX]) return XX._parentIndex;
          for (let CX = XX.extraParents; void 0 !== CX; CX = CX.next)
            if (CX.ref[NX] === RX[NX]) return CX.index
        }(this, XX)
      }
      getAllParents() {
        return function(XX) {
          const RX = [];
          XX.parentRef && RX.push({
            ref: XX.parentRef,
            index: XX._parentIndex
          });
          let CX = XX.extraParents;
          for (; CX;) RX.push({
            ref: CX.ref,
            index: CX.index
          }), CX = CX.next;
          return RX
        }(this)
      }
    }
    class MC {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(XX) {
        this.ref = XX
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(XX) {
        return XX()
      }
      markDirty() {}
      forEachChild(XX) {
        const RX = this.ref;
        if (RX[eX]) {
          if ("string" !== typeof RX[eX])
            for (const [CX, fX] of RX.entries()) fX && XX(fX[NX], RX._collectionIndexes?.[CX] ?? CX);
          return
        }
        const CX = RX.constructor,
          fX = CX?.[Symbol.metadata];
        if (!fX) return;
        const aX = fX[pX] ?? [];
        for (let nX = 0; nX < aX.length; nX++) {
          const CX = aX[nX],
            AX = RX[fX[CX].name];
          AX && XX(AX[NX], CX)
        }
      }
      forEachChildWithCtx(XX, RX) {
        this.forEachChild(((CX, fX) => RX(XX, CX, fX)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function UC(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
      var CX;
      Object.defineProperty(XX, NX, {
        value: (CX = RX, new MC(CX)),
        enumerable: !1,
        writable: !0
      })
    }

    function FC(XX, RX, CX, fX, nX, AX, iX) {
      void 0 !== iX ? iX(RX, fX, AX) : "string" === typeof CX ? RR[CX]?.(RX, fX, AX) : null != CX[Symbol.metadata] ? (RR.number(RX, fX[oX], AX), (nX & aX.ADD) === aX.ADD && XX.tryEncodeTypeId(RX, CX, fX.constructor, AX)) : RR.number(RX, fX[oX], AX)
    }
    const xC = function(XX, RX, CX, fX, nX, AX, oX, iX) {
        if (RX[AX.offset++] = 255 & (fX | nX), nX === aX.DELETE) return;
        const LX = CX.encDescriptor,
          cX = CX.ref,
          dX = cX[jX][fX] ?? cX[LX.names[fX]];
        FC(XX, RX, LX.types[fX], dX, nX, AX, LX.encoders[fX])
      },
      yC = function(XX, RX, CX, fX, nX, AX) {
        if (RX[AX.offset++] = 255 & nX, RR.number(RX, fX, AX), nX === aX.DELETE) return;
        const oX = CX.ref;
        if ((nX & aX.ADD) === aX.ADD) {
          const XX = oX.$indexes.get(fX);
          RR.string(RX, XX, AX)
        }
        FC(XX, RX, oX[eX], oX[hX](fX), nX, AX)
      },
      kC = function(XX, RX, CX, fX, nX, AX) {
        if (RX[AX.offset++] = 255 & nX, RR.number(RX, fX, AX), nX === aX.DELETE) return;
        const oX = CX.ref;
        FC(XX, RX, oX[eX], oX[hX](fX), nX, AX)
      },
      mC = function(XX, RX, CX, fX, nX, AX) {
        const oX = CX.ref;
        (nX & aX.ADD) === aX.ADD && "function" === typeof oX.set ? yC(XX, RX, CX, fX, nX, AX) : kC(XX, RX, CX, fX, nX, AX)
      },
      vC = function(XX, RX, CX, fX, nX, AX, iX, LX) {
        const cX = CX.refTarget,
          dX = cX[eX],
          PX = "string" !== typeof dX;
        let GX;
        if (LX && CX.isFiltered && PX) {
          const XX = cX.tmpItems[fX];
          if (!XX) return;
          if (GX = XX[oX], nX === aX.DELETE) nX = aX.DELETE_BY_REFID;
          else if ((nX & aX.ADD) === aX.ADD) nX = aX.ADD_BY_REFID;
          else if ((nX & aX.MOVE) === aX.MOVE) return
        } else if (nX === aX.DELETE && PX) {
          const XX = cX.tmpItems[fX];
          if (!XX) return;
          GX = XX[oX], nX = aX.DELETE_BY_REFID
        } else GX = fX;
        if (RX[AX.offset++] = 255 & nX, RR.number(RX, GX, AX), nX === aX.DELETE || nX === aX.DELETE_BY_REFID) return;
        FC(XX, RX, dX, cX[hX](fX, iX), nX, AX)
      };

    function KC(XX, RX, CX, fX, nX, AX, iX) {
      const LX = XX.resyncVisited;
      let cX = LX.get(XX.currentRefId);
      if (void 0 === cX && LX.set(XX.currentRefId, cX = new Set), cX.add(fX), void 0 !== nX && CX === aX.ADD && nX !== AX) {
        const CX = nX[oX];
        void 0 !== CX && (XX.root.removeRef(CX), iX?.push({
          ref: RX,
          refId: XX.currentRefId,
          op: aX.DELETE,
          dynamicIndex: fX,
          value: void 0,
          previousValue: nX
        }))
      }
    }

    function qC(XX, RX, CX, fX) {
      const aX = RX[oX];
      if (void 0 === aX || CX.has(aX)) return;
      CX.add(aX);
      const nX = RX.constructor[Symbol.metadata],
        AX = nX?.[pX];
      if (void 0 === AX) return;
      const iX = nX[UX];
      for (let oX = 0; oX < AX.length; oX++) {
        const aX = AX[oX];
        if (void 0 !== iX && iX.includes(aX)) continue;
        const LX = nX[aX],
          cX = RX[LX.name];
        cX && (Mf.is(LX.type) ? qC(XX, cX, CX, fX) : lC(XX, cX, CX, fX))
      }
    }

    function lC(XX, RX, CX, fX) {
      const nX = RX[bX] ?? RX,
        AX = nX[oX];
      if (void 0 === AX || CX.has(AX)) return;
      CX.add(AX);
      const iX = XX.resyncVisited.get(AX);
      if (void 0 === iX) return;
      const LX = XX.root;
      nX[GX](iX, ((XX, CX) => {
        fX?.push({
          ref: RX,
          refId: AX,
          op: aX.DELETE,
          dynamicIndex: CX,
          value: void 0,
          previousValue: XX
        });
        const nX = XX?.[oX];
        void 0 !== nX && LX.removeRef(nX)
      }), (RX => {
        Mf.isSchema(RX) && qC(XX, RX, CX, fX)
      }))
    }
    const YC = 1,
      DC = 2,
      IC = 3,
      wC = 4,
      HC = 5;

    function sC(XX, RX, CX, fX, nX, AX, iX, LX, cX) {
      const dX = XX.root;
      let hX;
      if ((RX & aX.DELETE) === aX.DELETE) {
        const XX = nX?.[oX];
        void 0 !== XX && dX.removeRef(XX), RX !== aX.DELETE_AND_ADD && CX[PX](fX), hX = void 0
      }
      if (RX === aX.DELETE);
      else if ("string" === typeof AX) hX = TR[AX](iX, LX);
      else if (kR(AX)) hX = function(XX, RX, CX) {
        return vR(XX, (0, TR[XX.wire])(RX, CX))
      }(AX.quantized, iX, LX);
      else if (Mf.is(AX)) {
        const CX = TR.number(iX, LX);
        if (hX = dX.refs.get(CX), (RX & aX.ADD) === aX.ADD) {
          const fX = XX.getInstanceType(iX, LX, AX);
          hX || (hX = XX.createInstanceOfType(fX)), dX.addRef(CX, hX, hX !== nX || RX === aX.DELETE_AND_ADD && hX === nX)
        }
      } else {
        const CX = (GX = Object.keys(AX)[0], uR[GX]),
          fX = TR.number(iX, LX);
        null !== XX.resyncVisited && function(XX, RX) {
          const CX = XX.resyncVisited;
          CX.has(RX) || CX.set(RX, new Set)
        }(XX, fX);
        const PX = dX.refs.has(fX) ? nX || dX.refs.get(fX) : CX.constructor.initializeForDecoder();
        if (hX = PX.clone(!0), hX[eX] = Object.values(AX)[0], nX) {
          let XX = nX[oX];
          if (void 0 !== XX && fX !== XX) {
            (RX & aX.DELETE) !== aX.DELETE && dX.removeRef(XX);
            const CX = nX.entries();
            let fX;
            for (;
              (fX = CX.next()) && !fX.done;) {
              const [RX, CX] = fX.value;
              "object" === typeof CX && (XX = CX[oX]), cX?.push({
                ref: nX,
                refId: XX,
                op: aX.DELETE,
                field: RX,
                value: void 0,
                previousValue: CX
              })
            }
          }
        }
        dX.addRef(fX, hX, PX !== nX || RX === aX.DELETE_AND_ADD && PX === nX)
      }
      var GX;
      return hX
    }
    const OC = function(XX, RX, CX, fX, aX) {
        const nX = RX[CX.offset++],
          AX = fX.constructor[Symbol.metadata],
          oX = nX >> 6 << 6,
          iX = nX % (oX || 255),
          LX = AX[iX];
        if (void 0 === LX) return console.warn("@colyseus/schema: field not defined at", {
          index: iX,
          ref: fX.constructor.name,
          metadata: AX
        }), -1;
        const cX = !0 === LX.deprecated,
          dX = cX ? void 0 : fX[hX](iX),
          PX = sC(XX, oX, fX, iX, dX, LX.type, RX, CX, aX);
        cX || (null !== PX && void 0 !== PX && (fX[LX.name] = PX), dX !== PX && aX?.push({
          ref: fX,
          refId: XX.currentRefId,
          op: oX,
          field: LX.name,
          value: PX,
          previousValue: dX
        }))
      },
      gC = function(XX, RX, CX, fX, nX) {
        const AX = fX[bX] ?? fX,
          oX = RX[CX.offset++];
        if (oX === aX.CLEAR) return XX.removeChildRefs(AX, nX), void AX.clear();
        const iX = TR.number(RX, CX),
          LX = AX[eX],
          cX = AX.constructor.COLLECTION_KIND;
        let dX;
        (oX & aX.ADD) === aX.ADD ? cX === YC ? (dX = TR.string(RX, CX), AX.setIndex(iX, dX)) : dX = iX : dX = AX.getIndex(iX);
        const PX = AX[hX](iX),
          GX = sC(XX, oX, fX, iX, PX, LX, RX, CX, nX);
        if (null !== XX.resyncVisited && KC(XX, fX, oX, dX, PX, GX, nX), null !== GX && void 0 !== GX) switch (cX) {
          case YC:
            AX.$items.set(dX, GX);
            break;
          case DC:
            AX.$setAt(iX, GX, null !== XX.resyncVisited && oX === aX.ADD ? aX.REPLACE : oX);
            break;
          case IC:
          case wC:
          case HC:
            AX.$items.has(iX) || (AX.$items.set(iX, GX), "number" === typeof AX.$refId && iX >= AX.$refId && (AX.$refId = iX + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${AX.constructor?.name} \u2014 item at index ${iX} was not stored.`)
        }
        PX !== GX && nX?.push({
          ref: fX,
          refId: XX.currentRefId,
          op: oX,
          dynamicIndex: dX,
          value: GX,
          previousValue: PX
        })
      },
      EC = function(XX, RX, CX, fX, nX) {
        const AX = fX[bX] ?? fX;
        let oX, iX = RX[CX.offset++];
        if (iX === aX.CLEAR) return XX.removeChildRefs(AX, nX), void AX.clear();
        if (iX === aX.REVERSE) return void AX.items.reverse();
        if (iX === aX.DELETE_BY_REFID) {
          const iX = TR.number(RX, CX),
            LX = XX.root.refs.get(iX);
          if (void 0 === LX) return;
          if (XX.root.removeRef(iX), oX = AX.findIndex((XX => XX === LX)), -1 === oX) return;
          return AX[PX](oX), void nX?.push({
            ref: fX,
            refId: XX.currentRefId,
            op: aX.DELETE,
            dynamicIndex: oX,
            value: void 0,
            previousValue: LX
          })
        }
        if (iX === aX.ADD_BY_REFID) {
          const fX = TR.number(RX, CX),
            aX = XX.root.refs.get(fX);
          aX && (oX = AX.findIndex((XX => XX === aX))), -1 !== oX && void 0 !== oX || (oX = AX.length)
        } else oX = TR.number(RX, CX);
        const LX = AX[eX];
        let cX = oX;
        const dX = AX.items[oX],
          hX = sC(XX, iX, fX, oX, dX, LX, RX, CX, nX);
        null !== XX.resyncVisited && KC(XX, fX, iX, oX, dX, hX, nX), null !== hX && void 0 !== hX && hX !== dX && AX.$setAt(oX, hX, null !== XX.resyncVisited && iX === aX.ADD ? aX.REPLACE : iX), dX !== hX && nX?.push({
          ref: fX,
          refId: XX.currentRefId,
          op: iX,
          dynamicIndex: cX,
          value: hX,
          previousValue: dX
        })
      };
    class tC extends Error {}

    function rC(XX, RX, CX, fX) {
      if (!(XX instanceof RX)) throw new tC(`a '${RX.name}' was expected, but '${XX&&XX.constructor.name}' was provided in ${CX.constructor.name}#${fX}`)
    }
    const Xf = (XX, RX) => {
        const CX = XX.toString(),
          fX = RX.toString();
        return CX < fX ? -1 : CX > fX ? 1 : 0
      },
      Rf = {
        get: (XX, RX) => "symbol" === typeof RX || isNaN(RX) ? Reflect.get(XX, RX) : XX.items[RX],
        set: (XX, RX, CX) => {
          if ("symbol" !== typeof RX && !isNaN(RX)) {
            if (void 0 === CX || null === CX) XX.$deleteAt(RX);
            else {
              let fX;
              if (CX[NX]) {
                rC(CX, XX[eX], XX, RX);
                const nX = XX.items[RX];
                XX.isMovingItems ? (fX = XX.$wireIndex(Number(RX)), void 0 !== nX ? CX[NX].isNew ? XX[NX].indexedOperation(fX, aX.MOVE_AND_ADD) : (XX[NX].getChange(fX) & aX.DELETE) === aX.DELETE ? XX[NX].indexedOperation(fX, aX.DELETE_AND_MOVE) : XX[NX].indexedOperation(fX, aX.MOVE) : CX[NX].isNew && XX[NX].indexedOperation(fX, aX.ADD), CX[NX].setParent(XX, XX[NX].root, fX)) : fX = XX.$changeAt(Number(RX), CX), void 0 !== nX && nX[NX].root?.remove(nX[NX])
              } else fX = XX.$changeAt(Number(RX), CX);
              XX.items[RX] = CX, void 0 !== fX && (XX.tmpItems[fX] = CX)
            }
            return !0
          }
          return Reflect.set(XX, RX, CX)
        },
        deleteProperty: (XX, RX) => ("number" === typeof RX ? XX.$deleteAt(RX) : delete XX[RX], !0),
        has: (XX, RX) => "symbol" === typeof RX || isNaN(Number(RX)) ? Reflect.has(XX, RX) : Reflect.has(XX.items, RX)
      };
    class Cf {
      [NX];
      [oX];
      [bX];
      [eX];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[LX] = vC;
      static[cX] = EC;
      static COLLECTION_KIND = DC;
      static[dX](XX, RX, CX) {
        if (!CX) return !0;
        const fX = XX[bX] ?? XX;
        return "string" === typeof fX[eX] || CX.isChangeTreeVisible(fX.tmpItems[RX]?.[NX])
      }
      static is(XX) {
        return Array.isArray(XX) || void 0 !== XX.array
      }
      static from(XX) {
        return new Cf(...Array.from(XX))
      }
      constructor() {
        this[eX] = void 0, this[bX] = this;
        const XX = new Proxy(this, Rf);
        return Object.defineProperty(this, NX, {
          value: new VC(XX, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), XX
      }
      static initializeForDecoder() {
        const XX = Object.create(Cf.prototype);
        XX.items = [], XX.isMovingItems = !1, XX._needsCompaction = !1, XX[eX] = void 0, XX[bX] = XX;
        const RX = new Proxy(XX, Rf);
        return UC(XX, RX), RX
      }
      set length(XX) {
        0 === XX ? this.clear() : XX < this.items.length ? this.splice(XX, this.length - XX) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[NX].pause()
      }
      resumeTracking() {
        this[NX].resume()
      }
      untracked(XX) {
        return this[NX].untracked(XX)
      }
      get isTrackingPaused() {
        return this[NX].paused
      }
      push() {
        const XX = this[bX],
          RX = XX.items,
          CX = XX.tmpItems,
          fX = XX[NX],
          nX = XX[eX];
        let AX = CX.length;
        for (let oX = 0, iX = arguments.length; oX < iX; oX++, AX++) {
          const iX = oX < 0 || arguments.length <= oX ? void 0 : arguments[oX];
          if (void 0 === iX || null === iX) return;
          "object" === typeof iX && nX && rC(iX, nX, XX, oX), fX.indexedOperation(AX, aX.ADD), RX.push(iX), CX.push(iX), iX[NX]?.setParent(this, fX.root, AX)
        }
        return AX
      }
      pop() {
        const XX = this[bX],
          RX = XX.tmpItems,
          CX = XX.deletedIndexes;
        let fX = -1;
        for (let nX = RX.length - 1; nX >= 0; nX--)
          if (!0 !== CX[nX]) {
            fX = nX;
            break
          } if (fX < 0) return;
        const aX = XX.$isUnsentAdd(fX);
        return XX[NX].delete(fX), aX ? XX.$cancelAdd(fX) : CX[fX] = !0, XX.items.pop()
      }
      at(XX) {
        return XX < 0 && (XX += this.length), this.items[XX]
      }
      $wireIndex(XX) {
        const RX = this.deletedIndexes;
        if (0 === RX.length) return XX;
        const CX = this.tmpItems;
        let fX = 0;
        for (let aX = 0; aX < CX.length; aX++)
          if (!0 !== RX[aX]) {
            if (fX === XX) return aX;
            fX++
          } return CX.length + (XX - fX)
      }
      $isUnsentAdd(XX) {
        const RX = this[NX];
        return 0 === (576 & RX.flags) && !RX.paused && "string" !== typeof this[eX] && RX.operationAt(XX) === aX.ADD
      }
      $cancelAdd(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = this[NX],
          fX = this.tmpItems[XX];
        this.tmpItems.splice(XX, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(XX, 1), CX.removeAt(XX, 1);
        const aX = fX?.[NX];
        void 0 !== aX && void 0 === aX.root && aX.removeParent(this), RX && this.$reindexChildren(XX)
      }
      $reindexChildren(XX, RX) {
        if (!this[NX].hasFilteredFields) return;
        if ("string" === typeof this[eX]) return;
        const CX = this.tmpItems,
          fX = CX.length;
        if (void 0 !== RX)
          for (; XX < fX && CX[XX] === RX[XX];) XX++;
        for (let aX = XX; aX < fX; aX++) CX[aX]?.[NX]?.setParentIndex(this, aX)
      }
      $changeAt(XX, RX) {
        if (void 0 === RX || null === RX) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[XX] === RX) return;
        const CX = void 0 !== this.items[XX] ? "object" === typeof RX ? aX.DELETE_AND_ADD : aX.REPLACE : aX.ADD,
          fX = this.$wireIndex(XX),
          nX = this[NX];
        return nX.change(fX, CX), RX[NX]?.setParent(this, nX.root, fX), fX
      }
      $deleteAt(XX, RX) {
        this[NX].delete(this.$wireIndex(XX), RX)
      }
      $setAt(XX, RX, CX) {
        CX === aX.ADD && void 0 !== this.items[XX] ? this.items.splice(XX, 0, RX) : CX === aX.DELETE_AND_MOVE ? (this.items.splice(XX, 1), this.items[XX] = RX) : (XX > this.items.length && (this._needsCompaction = !0), this.items[XX] = RX)
      }
      clear() {
        const XX = this[bX];
        if (0 === XX.items.length) return;
        const RX = XX[NX];
        RX.forEachChild(((XX, CX) => {
          RX.root?.remove(XX)
        })), RX.discard(), RX.operation(aX.CLEAR), XX.items.length = 0, XX.tmpItems.length = 0
      } [TX]() {
        const XX = this[bX] ?? this,
          RX = XX[NX];
        if (RX.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const CX = XX.items;
        for (let fX = 0; fX < CX.length; fX++) CX[fX]?.[TX]?.();
        XX.items.length = 0, XX.tmpItems.length = 0, XX.deletedIndexes.length = 0, RX.recycle(), XX[oX] = void 0
      }
      concat() {
        return new Cf(...this.items.concat(...arguments))
      }
      join(XX) {
        return this.items.join(XX)
      }
      reverse() {
        const XX = this[bX],
          RX = XX[NX];
        if (RX.has() || XX.deletedIndexes.length > 0) {
          const RX = XX.items.slice().reverse();
          return this.clear(), this.push(...RX), this
        }
        return RX.operation(aX.REVERSE), XX.items.reverse(), XX.tmpItems.reverse(), XX.$reindexChildren(0), this
      }
      shift() {
        const XX = this[bX],
          RX = XX.items;
        if (0 === RX.length) return;
        const CX = XX[NX],
          fX = XX.deletedIndexes;
        let nX = 0;
        for (; !0 === fX[nX];) nX++;
        const AX = XX.$isUnsentAdd(nX);
        return CX.delete(nX, aX.DELETE), AX ? XX.$cancelAdd(nX) : fX[nX] = !0, RX.shift()
      }
      slice(XX, RX) {
        const CX = new Cf;
        return CX.push(...this.items.slice(XX, RX)), CX
      }
      sort() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xf;
        const RX = this[bX];
        RX.isMovingItems = !0;
        const CX = RX[NX];
        return RX.items.sort(XX).forEach(((XX, RX) => CX.change(RX, aX.REPLACE))), RX.tmpItems.sort(XX), RX.$reindexChildren(0), RX.isMovingItems = !1, this
      }
      splice(XX, RX) {
        const CX = this[bX],
          fX = CX[NX],
          nX = CX.items,
          AX = CX.tmpItems,
          oX = CX.deletedIndexes,
          iX = nX.length,
          LX = AX.length;
        for (var cX = arguments.length, dX = new Array(cX > 2 ? cX - 2 : 0), hX = 2; hX < cX; hX++) dX[hX - 2] = arguments[hX];
        const PX = dX.length,
          GX = [];
        for (let aX = 0; aX < LX; aX++) !0 !== oX[aX] && GX.push(aX);
        let eX;
        if (iX > XX) {
          void 0 === RX && (RX = iX - XX);
          for (let nX = XX; nX < XX + RX; nX++) {
            const XX = GX[nX],
              RX = CX.$isUnsentAdd(XX);
            fX.delete(XX, aX.DELETE), RX ? (eX ??= []).push(XX) : oX[XX] = !0
          }
        } else RX = 0;
        if (PX > 0) {
          const nX = GX[XX] ?? iX,
            LX = Math.min(PX, RX);
          for (let XX = 0; XX < LX; XX++) {
            const RX = nX + XX;
            let CX;
            const iX = void 0 !== eX ? eX.indexOf(RX) : -1; - 1 !== iX ? (eX.splice(iX, 1), CX = aX.ADD) : CX = oX[RX] ? aX.DELETE_AND_ADD : aX.ADD, fX.indexedOperation(RX, CX), AX[RX] = dX[XX], oX[RX] = !1, dX[XX][NX]?.setParent(this, fX.root, RX)
          }
          const cX = PX - LX;
          if (cX > 0) {
            const XX = nX + LX;
            fX.insertAt(XX, cX);
            for (let RX = 0; RX < cX; RX++) dX[LX + RX][NX]?.setParent(this, fX.root, XX + RX);
            oX.length > 0 && oX.splice(XX, 0, ...new Array(cX).fill(!1)), AX.splice(XX, 0, ...dX.slice(LX)), CX.$reindexChildren(XX + cX)
          }
        }
        if (void 0 !== eX && eX.length > 0) {
          for (let XX = eX.length - 1; XX >= 0; XX--) CX.$cancelAdd(eX[XX], !1);
          CX.$reindexChildren(eX[0])
        }
        return fX.root?.enqueueChangeTree(fX), nX.splice(XX, RX, ...dX)
      }
      unshift() {
        const XX = this[bX],
          RX = XX[NX];
        RX.unshift(arguments.length);
        for (let fX = 0; fX < arguments.length; fX++)(fX < 0 || arguments.length <= fX ? void 0 : arguments[fX])?.[NX]?.setParent(this, RX.root, fX);
        const CX = XX.deletedIndexes;
        return CX.length > 0 && CX.unshift(...new Array(arguments.length).fill(!1)), XX.tmpItems.unshift(...arguments), XX.$reindexChildren(arguments.length), XX.items.unshift(...arguments)
      }
      indexOf(XX, RX) {
        return this.items.indexOf(XX, RX)
      }
      lastIndexOf(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(XX, RX)
      }
      every(XX, RX) {
        return this.items.every(XX, RX)
      }
      some(XX, RX) {
        return this.items.some(XX, RX)
      }
      forEach(XX, RX) {
        return this.items.forEach(XX, RX)
      }
      map(XX, RX) {
        return this.items.map(XX, RX)
      }
      filter(XX, RX) {
        return this.items.filter(XX, RX)
      }
      reduce(XX, RX) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(XX, RX) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(XX, RX) {
        return this.items.find(XX, RX)
      }
      findIndex(XX, RX) {
        return this.items.findIndex(XX, RX)
      }
      fill(XX, RX, CX) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(XX, RX, CX) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return Cf
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(XX, RX) {
        return this.items.includes(XX, RX)
      }
      flatMap(XX, RX) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(XX) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(XX, RX) {
        const CX = this.items.slice();
        return XX < 0 && (XX += this.length), CX[XX] = RX, new Cf(...CX)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(XX) {
        return this.items.slice().sort(XX)
      }
      toSpliced(XX, RX) {
        for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX];
        const nX = this.items.slice();
        return nX.splice.apply(nX, arguments), nX
      }
      shuffle() {
        return this.move((XX => {
          let RX = this.items.length;
          for (; 0 != RX;) {
            let XX = Math.floor(Math.random() * RX);
            RX--, [this[RX], this[XX]] = [this[XX], this[RX]]
          }
        }))
      }
      move(XX) {
        return this.isMovingItems = !0, XX(this), this.isMovingItems = !1, this
      } [hX](XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this[bX] ?? this;
        return RX || CX.deletedIndexes[XX] ? CX.items[XX] : CX.tmpItems[XX] || CX.items[XX]
      } [PX](XX) {
        const RX = this[bX] ?? this;
        RX.items[XX] = void 0, RX._needsCompaction = !0
      } [QX]() {
        const XX = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, XX), this.deletedIndexes.length = 0)
      } [uX]() {
        const XX = this[bX] ?? this;
        XX._needsCompaction && (XX._needsCompaction = !1, XX.items = XX.items.filter((XX => void 0 !== XX)))
      } [GX](XX, RX, CX) {
        const fX = this[bX] ?? this,
          aX = fX.items;
        let nX = !1;
        for (let AX = 0; AX < aX.length; AX++) {
          const oX = aX[AX];
          XX.has(AX) ? CX(oX) : (nX = !0, RX(oX, AX), fX[PX](AX))
        }
        nX && fX[uX]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((XX => "function" === typeof XX.toJSON ? XX.toJSON() : XX))
      }
      clone(XX) {
        let RX;
        return XX ? (RX = new Cf, RX.push(...this.items)) : RX = new Cf(...this.map((XX => XX[NX] ? XX.clone() : XX))), RX
      }
    }
    SR("array", {
      constructor: Cf
    });
    class ff {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(XX) {
        const RX = this.indexByKey[XX];
        return void 0 === RX ? void 0 : RX
      }
      assign(XX) {
        const RX = this.nextIndex++;
        return this.indexByKey[XX] = RX, this.keyByIndex.set(RX, XX), RX
      }
      snapshot(XX, RX) {
        (this.snapshots ??= new Map).set(XX, RX)
      }
      forgetSnapshot(XX) {
        this.snapshots?.delete(XX)
      }
      snapshotAt(XX) {
        return this.snapshots?.get(XX)
      }
      setIndex(XX, RX) {
        this.keyByIndex.set(XX, RX), this.indexByKey[RX] = XX
      }
      keyOf(XX) {
        return this.keyByIndex.get(XX)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [XX] of this.snapshots) {
            const RX = this.keyByIndex.get(XX);
            void 0 !== RX && (delete this.indexByKey[RX], this.keyByIndex.delete(XX))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class af {
      [NX];
      [oX];
      childType;
      [eX];
      $items = new Map;
      journal = new ff;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(XX) {
        (this._stream ??= ZR()).maxPerTick = XX
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(XX) {
        (this._stream ??= ZR()).priority = XX
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[LX] = yC;
      static[cX] = gC;
      static COLLECTION_KIND = YC;
      static[dX](XX, RX, CX) {
        if (!CX || "string" === typeof XX[eX]) return !0;
        const fX = XX[hX](RX) ?? XX.journal.snapshotAt(RX);
        return CX.isChangeTreeVisible(fX[NX])
      }
      static is(XX) {
        return void 0 !== XX.map
      }
      constructor(XX) {
        if (Object.defineProperty(this, NX, {
            value: new VC(this),
            enumerable: !1,
            writable: !0
          }), this[eX] = void 0, XX)
          if (XX instanceof Map || XX instanceof af) XX.forEach(((XX, RX) => this.set(RX, XX)));
          else
            for (const RX in XX) this.set(RX, XX[RX])
      }
      static initializeForDecoder() {
        const XX = Object.create(af.prototype);
        return XX.$items = new Map, XX.journal = new ff, XX[eX] = void 0, UC(XX), XX
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return af
      }
      set(XX, RX) {
        if (void 0 === RX || null === RX) throw new Error(`MapSchema#set('${XX}', ${RX}): trying to set ${RX} value on '${XX}'.`);
        "object" === typeof RX && this[eX] && rC(RX, this[eX], this, XX), XX = XX.toString();
        const CX = this[NX],
          fX = void 0 !== RX[NX],
          nX = this.journal;
        let AX, oX = nX.indexOf(XX);
        if (void 0 !== oX) {
          AX = aX.REPLACE;
          const CX = this.$items.get(XX);
          if (CX === RX) return;
          fX && (AX = aX.DELETE_AND_ADD, void 0 !== CX && CX[NX].root?.remove(CX[NX])), void 0 !== nX.snapshotAt(oX) && nX.forgetSnapshot(oX)
        } else oX = nX.assign(XX), AX = aX.ADD;
        return this.$items.set(XX, RX), AX === aX.ADD && CX.isStreamCollection ? void 0 !== CX.root && pR(this, CX.root, oX) : CX.change(oX, AX), fX && RX[NX].setParent(this, CX.root, oX), this
      }
      get(XX) {
        return this.$items.get(XX)
      }
      getOrInsert(XX, RX) {
        return this.$items.has(XX) ? this.$items.get(XX) : (this.set(XX, RX), RX)
      }
      getOrInsertComputed(XX, RX) {
        if (this.$items.has(XX)) return this.$items.get(XX);
        const CX = RX(XX);
        return this.set(XX, CX), CX
      }
      delete(XX) {
        if (!this.$items.has(XX)) return !1;
        const RX = this.journal.indexOf(XX),
          CX = this.$items.get(XX),
          fX = this[NX];
        if (fX.isStreamCollection) {
          const aX = fX.root;
          let nX = !1;
          return void 0 !== aX && (nX = BR(this, aX, this[oX], RX)), void 0 !== CX?.[NX] && aX?.remove(CX[NX]), this.$items.delete(XX), nX || this.journal.snapshot(RX, CX), !0
        }
        return this.journal.snapshot(RX, CX), fX.delete(RX), this.$items.delete(XX)
      }
      clear() {
        const XX = this[NX];
        XX.discard(), XX.forEachChild(((RX, CX) => {
          XX.root?.remove(RX)
        })), this.journal.reset(), this.$items.clear(), XX.operation(aX.CLEAR)
      } [TX]() {
        const XX = this[NX];
        if (XX.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((XX => XX?.[TX]?.())), this.$items.clear(), this.journal.reset(), XX.recycle(), this[oX] = void 0
      }
      has(XX) {
        return this.$items.has(XX)
      }
      forEach(XX) {
        this.$items.forEach(XX)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[NX].pause()
      }
      resumeTracking() {
        this[NX].resume()
      }
      untracked(XX) {
        return this[NX].untracked(XX)
      }
      get isTrackingPaused() {
        return this[NX].paused
      }
      setIndex(XX, RX) {
        this.journal.setIndex(XX, RX)
      }
      getIndex(XX) {
        return this.journal.keyOf(XX)
      } [hX](XX) {
        const RX = this.journal.keyOf(XX);
        return void 0 !== RX ? this.$items.get(RX) : void 0
      } [PX](XX) {
        const RX = this.journal.keyOf(XX);
        void 0 !== RX && (this.$items.delete(RX), this.journal.keyByIndex.delete(XX))
      } [GX](XX, RX, CX) {
        let fX = null;
        if (this.$items.forEach(((aX, nX) => {
            XX.has(nX) ? CX(aX) : ((fX ??= new Set).add(nX), RX(aX, nX))
          })), null !== fX) {
          fX.forEach((XX => {
            this.$items.delete(XX), delete this.journal.indexByKey[XX]
          }));
          const XX = [];
          this.journal.keyByIndex.forEach(((RX, CX) => {
            fX.has(RX) && XX.push(CX)
          }));
          for (let RX = 0; RX < XX.length; RX++) this.journal.keyByIndex.delete(XX[RX])
        }
      } [QX]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(XX) {
        FR(this, XX)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (XX => {
          let [RX, CX] = XX;
          return [RX, "function" === typeof CX.toJSON ? CX.toJSON() : CX]
        })))
      }
      clone(XX) {
        let RX;
        return XX ? RX = Object.assign(new af, this) : (RX = new af, this.forEach(((XX, CX) => {
          XX[NX] ? RX.set(CX, XX.clone()) : RX.set(CX, XX)
        }))), RX
      }
    }
    SR("map", {
      constructor: af
    });
    class nf {
      [NX];
      [oX];
      [eX];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(XX) {
        (this._stream ??= ZR()).maxPerTick = XX
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(XX) {
        (this._stream ??= ZR()).priority = XX
      }
      static[LX] = kC;
      static[cX] = gC;
      static COLLECTION_KIND = wC;
      static[dX](XX, RX, CX) {
        return !CX || "string" === typeof XX[eX] || CX.isChangeTreeVisible((XX[hX](RX) ?? XX.deletedItems[RX])[NX])
      }
      static is(XX) {
        return void 0 !== XX.collection
      }
      constructor(XX) {
        Object.defineProperty(this, NX, {
          value: new VC(this),
          enumerable: !1,
          writable: !0
        }), this[eX] = void 0, XX && XX.forEach((XX => this.add(XX)))
      }
      static initializeForDecoder() {
        const XX = Object.create(nf.prototype);
        return XX.$items = new Map, XX.deletedItems = {}, XX.$refId = 0, XX[eX] = void 0, UC(XX), XX
      }
      add(XX) {
        const RX = this.$refId++,
          CX = this[NX];
        return this.$items.set(RX, XX), CX.isStreamCollection ? void 0 !== CX.root && pR(this, CX.root, RX) : CX.change(RX), void 0 !== XX[NX] && XX[NX].setParent(this, CX.root, RX), RX
      }
      at(XX) {
        const RX = Array.from(this.$items.keys())[XX];
        return this.$items.get(RX)
      }
      entries() {
        return this.$items.entries()
      }
      delete(XX) {
        const RX = this.$items.entries();
        let CX, fX;
        for (;
          (fX = RX.next()) && !fX.done;)
          if (XX === fX.value[1]) {
            CX = fX.value[0];
            break
          } if (void 0 === CX) return !1;
        const aX = this[NX];
        if (aX.isStreamCollection) {
          const XX = aX.root,
            RX = this.$items.get(CX);
          return void 0 !== XX && BR(this, XX, this[oX], CX), void 0 !== RX?.[NX] && XX?.remove(RX[NX]), this.deletedItems[CX] = RX, this.$items.delete(CX)
        }
        return this.deletedItems[CX] = aX.delete(CX), this.$items.delete(CX)
      }
      clear() {
        const XX = this[NX];
        XX.discard(), XX.forEachChild(((RX, CX) => {
          XX.root?.remove(RX)
        })), this.$items.clear(), XX.operation(aX.CLEAR)
      } [TX]() {
        const XX = this[NX];
        if (XX.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((XX => XX?.[TX]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, XX.recycle(), this[oX] = void 0
      }
      has(XX) {
        return Array.from(this.$items.values()).some((RX => RX === XX))
      }
      forEach(XX) {
        this.$items.forEach(((RX, CX, fX) => XX(RX, CX, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[NX].pause()
      }
      resumeTracking() {
        this[NX].resume()
      }
      untracked(XX) {
        return this[NX].untracked(XX)
      }
      get isTrackingPaused() {
        return this[NX].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(XX, RX) {}
      getIndex(XX) {
        return XX
      } [hX](XX) {
        return this.$items.get(XX)
      } [PX](XX) {
        this.$items.delete(XX)
      } [GX](XX, RX, CX) {
        let fX = null;
        if (this.$items.forEach(((aX, nX) => {
            XX.has(nX) ? CX(aX) : ((fX ??= []).push(nX), RX(aX, nX))
          })), null !== fX)
          for (let aX = 0; aX < fX.length; aX++) this[PX](fX[aX])
      } [QX]() {
        for (const XX in this.deletedItems) delete this.deletedItems[XX]
      }
      _dropView(XX) {
        FR(this, XX)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const XX = [];
        return this.forEach(((RX, CX) => {
          XX.push("function" === typeof RX.toJSON ? RX.toJSON() : RX)
        })), XX
      }
      clone(XX) {
        let RX;
        return XX ? RX = Object.assign(new nf, this) : (RX = new nf, this.forEach((XX => {
          XX[NX] ? RX.add(XX.clone()) : RX.add(XX)
        }))), RX
      }
    }
    SR("collection", {
      constructor: nf
    });
    class Af {
      [NX];
      [oX];
      [eX];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(XX) {
        (this._stream ??= ZR()).maxPerTick = XX
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(XX) {
        (this._stream ??= ZR()).priority = XX
      }
      static[LX] = kC;
      static[cX] = gC;
      static COLLECTION_KIND = IC;
      static[dX](XX, RX, CX) {
        return !CX || "string" === typeof XX[eX] || CX.isVisible((XX[hX](RX) ?? XX.deletedItems[RX])[NX])
      }
      static is(XX) {
        return void 0 !== XX.set
      }
      constructor(XX) {
        Object.defineProperty(this, NX, {
          value: new VC(this),
          enumerable: !1,
          writable: !0
        }), this[eX] = void 0, XX && XX.forEach((XX => this.add(XX)))
      }
      static initializeForDecoder() {
        const XX = Object.create(Af.prototype);
        return XX.$items = new Map, XX.deletedItems = {}, XX.$refId = 0, XX[eX] = void 0, UC(XX), XX
      }
      add(XX) {
        if (this.has(XX)) return !1;
        const RX = this.$refId++,
          CX = this[NX];
        return this.$items.set(RX, XX), CX.isStreamCollection ? void 0 !== CX.root && pR(this, CX.root, RX) : CX.change(RX, aX.ADD), void 0 !== XX[NX] && XX[NX].setParent(this, CX.root, RX), RX
      }
      entries() {
        return this.$items.entries()
      }
      delete(XX) {
        const RX = this.$items.entries();
        let CX, fX;
        for (;
          (fX = RX.next()) && !fX.done;)
          if (XX === fX.value[1]) {
            CX = fX.value[0];
            break
          } if (void 0 === CX) return !1;
        const aX = this[NX];
        if (aX.isStreamCollection) {
          const XX = aX.root,
            RX = this.$items.get(CX);
          return void 0 !== XX && BR(this, XX, this[oX], CX), void 0 !== RX?.[NX] && XX?.remove(RX[NX]), this.deletedItems[CX] = RX, this.$items.delete(CX)
        }
        return this.deletedItems[CX] = aX.delete(CX), this.$items.delete(CX)
      }
      clear() {
        const XX = this[NX];
        XX.discard(), this.$items.clear(), XX.operation(aX.CLEAR)
      } [TX]() {
        const XX = this[NX];
        if (XX.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((XX => XX?.[TX]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, XX.recycle(), this[oX] = void 0
      }
      has(XX) {
        const RX = this.$items.values();
        let CX, fX = !1;
        for (;
          (CX = RX.next()) && !CX.done;)
          if (XX === CX.value) {
            fX = !0;
            break
          } return fX
      }
      forEach(XX) {
        this.$items.forEach(((RX, CX, fX) => XX(RX, CX, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[NX].pause()
      }
      resumeTracking() {
        this[NX].resume()
      }
      untracked(XX) {
        return this[NX].untracked(XX)
      }
      get isTrackingPaused() {
        return this[NX].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(XX, RX) {}
      getIndex(XX) {
        return XX
      } [hX](XX) {
        return this.$items.get(XX)
      } [PX](XX) {
        this.$items.delete(XX)
      } [GX](XX, RX, CX) {
        let fX = null;
        if (this.$items.forEach(((aX, nX) => {
            XX.has(nX) ? CX(aX) : ((fX ??= []).push(nX), RX(aX, nX))
          })), null !== fX)
          for (let aX = 0; aX < fX.length; aX++) this[PX](fX[aX])
      } [QX]() {
        for (const XX in this.deletedItems) delete this.deletedItems[XX]
      }
      _dropView(XX) {
        FR(this, XX)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const XX = [];
        return this.forEach(((RX, CX) => {
          XX.push("function" === typeof RX.toJSON ? RX.toJSON() : RX)
        })), XX
      }
      clone(XX) {
        let RX;
        return XX ? RX = Object.assign(new Af, this) : (RX = new Af, this.forEach((XX => {
          XX[NX] ? RX.add(XX.clone()) : RX.add(XX)
        }))), RX
      }
    }
    SR("set", {
      constructor: Af
    });
    class of {
      [NX];
      [oX];
      [eX];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(XX) {
        (this._stream ??= ZR()).maxPerTick = XX
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(XX) {
        (this._stream ??= ZR()).priority = XX
      }
      static $isStream = !0;
      static[LX] = kC;
      static[cX] = gC;
      static COLLECTION_KIND = HC;
      static[dX](XX, RX, CX) {
        if (!CX) return !0;
        const fX = XX[hX](RX);
        return void 0 !== fX && CX.isVisible(fX[NX])
      }
      static is(XX) {
        return XX && void 0 !== XX.stream
      }
      constructor() {
        Object.defineProperty(this, NX, {
          value: new VC(this),
          enumerable: !1,
          writable: !0
        }), this[eX] = void 0
      }
      static initializeForDecoder() {
        const XX = Object.create(of.prototype);
        return XX.$items = new Map, XX.$nextPosition = 0, XX._itemIndex = new Map, XX[eX] = void 0, UC(XX), XX
      }
      add(XX) {
        if (this._itemIndex.has(XX)) return -1;
        const RX = this.$nextPosition++;
        this.$items.set(RX, XX), this._itemIndex.set(XX, RX);
        const CX = this[NX].root;
        return void 0 !== XX[NX] && XX[NX].setParent(this, CX, RX), void 0 !== CX && pR(this, CX, RX), RX
      }
      remove(XX) {
        const RX = this._itemIndex.get(XX);
        if (void 0 === RX) return !1;
        this._itemIndex.delete(XX), this.$items.delete(RX);
        const CX = this[NX].root;
        return void 0 !== CX && (BR(this, CX, this[oX], RX), void 0 !== XX[NX] && CX.remove(XX[NX])), !0
      }
      has(XX) {
        return this._itemIndex.has(XX)
      }
      clear() {
        const XX = this[NX].root;
        if (void 0 !== XX) {
          ! function(XX, RX, CX) {
            const fX = XX._stream;
            if (void 0 !== fX) {
              fX.broadcastPending.clear();
              for (const XX of fX.sentBroadcast) fX.broadcastDeletes.add(XX);
              fX.sentBroadcast.clear(), RX.forEachActiveView((XX => {
                fX.pendingByView.get(XX.id)?.clear();
                const RX = fX.sentByView.get(XX.id);
                if (void 0 !== RX && RX.size > 0) {
                  let fX = XX.changes.get(CX);
                  void 0 === fX && (fX = new Map, XX.changes.set(CX, fX));
                  for (const XX of RX) fX.set(XX, aX.DELETE);
                  RX.clear()
                }
              }))
            }
          }(this, XX, this[oX]);
          for (const RX of this.$items.values()) void 0 !== RX[NX] && XX.remove(RX[NX])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(XX) {
        for (const [RX, CX] of this.$items) XX(CX, RX, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(XX, RX) {}
      getIndex(XX) {
        return XX
      } [hX](XX) {
        return this.$items.get(XX)
      } [PX](XX) {
        const RX = this.$items.get(XX);
        void 0 !== RX && (this._itemIndex.delete(RX), this.$items.delete(XX))
      } [GX]() {} [QX]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const XX = [];
        return this.forEach((RX => {
          XX.push("function" === typeof RX?.toJSON ? RX.toJSON() : RX)
        })), XX
      }
      clone(XX) {
        if (XX) {
          return Object.assign(new of, this)
        }
        const RX = new of;
        return RX.maxPerTick = this.maxPerTick, this.forEach((XX => {
          RX.add("function" === typeof XX?.clone ? XX.clone() : XX)
        })), RX
      }
      _dropView(XX) {
        FR(this, XX)
      }
      _unregister() {}
    }
    SR("stream", {
      constructor: of
    });
    class Lf {
      [SX] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(XX) {
        this._type = XX
      }
      default (XX) {
        return this._default = XX, this._hasDefault = !0, this
      }
      view(XX) {
        return this._view = XX ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const XX = this._type;
        if (XX && "object" === typeof XX && void 0 !== XX.array) throw new Error(WR);
        return this._stream = !0, this
      }
      priority(XX) {
        return this._streamPriority = XX, this
      }
      deprecated() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = XX, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function df(XX) {
      return null != XX && !0 === XX[SX]
    }

    function hf(XX) {
      return () => new Lf(XX)
    }

    function Pf(XX) {
      if (df(XX)) {
        const RX = XX._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof RX?`use the type name instead: t.array("${RX}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return XX
    }

    function Gf(XX) {
      return new Lf({
        quantized: yR(XX)
      })
    }
    const Nf = Object.freeze({
        string: hf("string"),
        number: hf("number"),
        boolean: hf("boolean"),
        int8: hf("int8"),
        uint8: hf("uint8"),
        int16: hf("int16"),
        uint16: hf("uint16"),
        int32: hf("int32"),
        uint32: hf("uint32"),
        int64: hf("int64"),
        uint64: hf("uint64"),
        float32: hf("float32"),
        float64: hf("float64"),
        bigint64: hf("bigint64"),
        biguint64: hf("biguint64"),
        ref: XX => new Lf(XX),
        array: XX => new Lf({
          array: Pf(XX)
        }),
        map: XX => new Lf({
          map: Pf(XX)
        }),
        set: XX => new Lf({
          set: Pf(XX)
        }),
        collection: XX => new Lf({
          collection: Pf(XX)
        }),
        stream: XX => {
          const RX = new Lf({
            stream: Pf(XX)
          });
          return RX._stream = !0, RX
        },
        quantized: Gf,
        angle: XX => Gf({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: XX?.bits ?? 16
        })
      }),
      ef = -1;

    function bf(XX) {
      return qR.register(XX), XX
    }

    function Qf() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ef;
      return function(RX, CX) {
        const fX = sR.initialize(RX.constructor);
        sR.setTag(fX, CX, XX)
      }
    }

    function Tf(XX, RX) {
      const CX = sR.initialize(XX.constructor);
      sR.setUnreliable(CX, RX)
    }

    function uf(XX, RX) {
      const CX = sR.initialize(XX.constructor);
      sR.setPatchOnly(CX, RX)
    }

    function jf(XX, RX) {
      const CX = sR.initialize(XX.constructor);
      sR.setFullStateOnly(CX, RX)
    }

    function Sf(XX, RX) {
      return function(CX, fX) {
        const aX = CX.constructor;
        if (!XX) throw new Error(`${aX.name}: @type() reference provided for "${fX}" is undefined. Make sure you don't have any circular dependencies.`);
        XX = YR(XX, `${aX.name}.${fX}`), qR.register(aX);
        const nX = Object.getPrototypeOf(aX)[Symbol.metadata],
          AX = sR.initialize(aX);
        let oX = AX[fX];
        if (void 0 !== AX[oX]) {
          if (AX[oX].deprecated) return;
          if (void 0 !== AX[oX].type) {
            const XX = new Error(`@colyseus/schema: Duplicate '${fX}' definition on '${aX.name}'.\nCheck @type() annotation`);
            throw new Error(`${XX.message} ${XX.stack.split("\n")[4].trim()}`)
          }
        } else oX = AX[JX] ?? (nX && nX[JX]) ?? -1, oX++;
        if (RX && RX.manual) sR.addField(AX, oX, fX, XX, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: RX,
            childType: CX
          } = lR(XX);
          sR.addField(AX, oX, fX, XX, Wf(fX, oX, CX, RX))
        }
        AX[zX][fX] && Object.defineProperty(CX, fX, AX[zX][fX]), ("string" === typeof XX || kR(XX)) && (AX[ZX] || Object.defineProperty(AX, ZX, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), AX[ZX][oX] = "string" === typeof XX ? RR[XX] : KR(XX.quantized))
      }
    }
    const zf = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function Wf(XX, RX, CX, fX) {
      let nX;
      return nX = fX ? function(XX, RX, CX, fX) {
        const nX = fX.constructor === Cf,
          AX = fX.constructor === af;
        return function(XX) {
          const fX = this[jX],
            oX = fX[RX];
          if (XX !== oX) {
            if (void 0 !== XX && null !== XX) {
              if (!nX || XX instanceof Cf)
                if (!AX || XX instanceof af) XX[eX] = CX;
                else {
                  const RX = new af;
                  if (RX[eX] = CX, XX instanceof Map) XX.forEach(((XX, CX) => RX.set(CX, XX)));
                  else
                    for (const CX in XX) RX.set(CX, XX[CX]);
                  XX = RX
                }
              else {
                const RX = new Cf;
                RX[eX] = CX, RX.push(...XX), XX = RX
              }
              const fX = this[NX],
                LX = this.constructor;
              void 0 !== oX && null !== oX && oX[NX] ? (fX.root?.remove(oX[NX]), LX[iX](fX, RX, aX.DELETE_AND_ADD)) : LX[iX](fX, RX, aX.ADD), XX[NX]?.setParent(this, fX.root, RX)
            } else void 0 !== oX && null !== oX && this[NX].delete(RX);
            fX[RX] = XX
          }
        }
      }(0, RX, CX, fX) : "string" === typeof CX ? function(XX, RX, CX) {
        const fX = zf[CX],
          nX = "string" === CX,
          AX = "boolean" === CX;
        return function(CX) {
          const oX = this[jX],
            LX = oX[RX];
          if (CX !== LX) {
            if (void 0 !== CX && null !== CX) {
              if (!AX && void 0 !== fX && typeof CX !== fX && (!nX || null !== CX)) {
                const RX = CX && CX.constructor ? ` (${CX.constructor.name})` : "";
                throw new tC(`a '${fX}' was expected, but '${JSON.stringify(CX)}'${RX} was provided in ${this.constructor.name}#${XX}`)
              }
              this.constructor[iX](this[NX], RX, aX.ADD)
            } else void 0 !== LX && null !== LX && this[NX].delete(RX);
            oX[RX] = CX
          }
        }
      }(XX, RX, CX) : kR(CX) ? function(XX, RX, CX) {
        return function(fX) {
          const nX = this[jX],
            AX = nX[RX];
          if (void 0 !== fX && null !== fX) {
            if ("number" !== typeof fX) throw new tC(`a 'number' was expected, but '${JSON.stringify(fX)}' was provided in ${this.constructor.name}#${XX}`);
            if ((fX = vR(CX, mR(CX, fX))) === AX) return;
            this.constructor[iX](this[NX], RX, aX.ADD)
          } else {
            if (fX === AX) return;
            void 0 !== AX && null !== AX && this[NX].delete(RX)
          }
          nX[RX] = fX
        }
      }(XX, RX, CX.quantized) : function(XX, RX, CX) {
        return function(fX) {
          const nX = this[jX],
            AX = nX[RX];
          if (fX !== AX) {
            if (void 0 !== fX && null !== fX) {
              rC(fX, CX, this, XX);
              const nX = this[NX],
                oX = this.constructor;
              void 0 !== AX && null !== AX && AX[NX] ? (nX.root?.remove(AX[NX]), oX[iX](nX, RX, aX.DELETE_AND_ADD)) : oX[iX](nX, RX, aX.ADD), fX[NX]?.setParent(this, nX.root, RX)
            } else void 0 !== AX && null !== AX && this[NX].delete(RX);
            nX[RX] = fX
          }
        }
      }(XX, RX, CX), {
        get: function() {
          return this[jX][RX]
        },
        set: nX,
        enumerable: !0,
        configurable: !0
      }
    }

    function Zf() {
      let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(RX, CX) {
        const fX = sR.initialize(RX.constructor);
        sR.setDeprecated(fX, CX), XX && (fX[zX] ??= {}, fX[zX][CX] = {
          get: function() {
            throw new Error(`${CX} is deprecated.`)
          },
          set: function(XX) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(RX, CX, fX[zX][CX]))
      }
    }
    let Jf = !1;

    function pf(XX, RX, CX) {
      Jf || (Jf = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let fX in RX) Sf(RX[fX], CX)(XX.prototype, fX);
      return XX
    }

    function Bf(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mf;
      if (null == XX || "object" !== typeof XX) throw new Error(`schema(): first argument must be a fields object (got ${typeof XX}).`);
      const fX = {},
        aX = {},
        nX = {},
        AX = {},
        oX = (XX, RX) => {
          if (RX.hasDefault)((XX, RX) => {
            "function" === typeof RX ? AX[XX] = RX : RX && "function" === typeof RX.clone ? AX[XX] = () => RX.clone() : nX[XX] = RX
          })(XX, RX.default);
          else if (!RX.optional) {
            const CX = function(XX) {
              if (XX && "object" === typeof XX) {
                if (void 0 !== XX.array) return () => new Cf;
                if (void 0 !== XX.map) return () => new af;
                if (void 0 !== XX.set) return () => new Af;
                if (void 0 !== XX.collection) return () => new nf;
                if (void 0 !== XX.stream) return () => new of
              } else if ("function" === typeof XX && Mf.is(XX) && (!XX.prototype.initialize || 0 === XX.prototype.initialize.length)) return () => new XX
            }(RX.type);
            CX && (AX[XX] = CX)
          }
        },
        iX = {},
        LX = [],
        cX = [],
        dX = {},
        hX = [],
        PX = [],
        GX = {},
        NX = [];
      for (const jX in XX) {
        const CX = XX[jX],
          nX = `schema(${RX?`'${RX}'`:""}): field '${jX}'`;
        if (df(CX)) {
          const XX = CX.toDefinition();
          if (XX.noSync) {
            if (void 0 !== XX.view || XX.unreliable || XX.patchOnly || XX.fullStateOnly || XX.stream) throw new Error(`${nX} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            oX(jX, XX);
            continue
          }
          if (XX.patchOnly && XX.fullStateOnly) throw new Error(`${nX} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const RX = YR(XX.type, nX);
          if ("function" === typeof RX && !Mf.is(RX)) throw new Error(`${nX} is a synced ref to non-Schema class '${RX.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          fX[jX] = RX, void 0 !== XX.view && (iX[jX] = XX.view), XX.unreliable && LX.push(jX), XX.patchOnly && cX.push(jX), XX.deprecated && (dX[jX] = XX.deprecatedThrows), XX.fullStateOnly && hX.push(jX), XX.stream && PX.push(jX), void 0 !== XX.streamPriority && (GX[jX] = XX.streamPriority), XX.optional && NX.push(jX), oX(jX, XX)
        } else {
          if ("function" !== typeof CX) throw new Error(`${nX} must be a t.* builder, Schema subclass, or method (got ${typeof CX}).`);
          Mf.is(CX) ? (fX[jX] = CX, CX.prototype.initialize && 0 !== CX.prototype.initialize.length || (AX[jX] = () => new CX)) : aX[jX] = CX
        }
      }
      const eX = XX => {
          for (const RX in nX) XX[RX] = nX[RX];
          for (const RX in AX) XX[RX] = AX[RX]()
        },
        bX = () => {
          const XX = {};
          return eX(XX), XX
        },
        QX = "function" === typeof aX.initialize,
        TX = aX.initialize ?? CX._initialize,
        uX = class extends CX {
          constructor() {
            for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
            const aX = RX[0];
            void 0 === aX ? (super(), eX(this)) : super(Object.assign(bX(), QX ? (XX => {
              const RX = Object.keys(fX),
                CX = {};
              for (const fX in XX) RX.includes(fX) || (CX[fX] = XX[fX]);
              return CX
            })(aX) : aX)), TX && new.target === uX && TX.apply(this, RX)
          }
        };
      RX && Object.defineProperty(uX, "name", {
        value: RX
      }), sR.setFields(uX, fX), uX._getDefaultValues = bX, uX._initialize = TX, Object.assign(uX.prototype, aX);
      for (const jX in iX) Qf(iX[jX])(uX.prototype, jX);
      for (const jX of LX) Tf(uX.prototype, jX);
      for (const jX of cX) uf(uX.prototype, jX);
      for (const jX in dX) Zf(dX[jX])(uX.prototype, jX);
      if (hX.length > 0 || PX.length > 0) {
        const XX = uX[Symbol.metadata];
        for (const RX of hX) sR.setFullStateOnly(XX, RX);
        for (const RX of PX) sR.setStream(XX, RX);
        for (const RX in GX) sR.setStreamPriority(XX, RX, GX[RX])
      }
      if (NX.length > 0) {
        const XX = uX[Symbol.metadata];
        for (const RX of NX) XX[XX[RX]].optional = !0
      }
      return uX.extend = (XX, RX) => Bf(XX, RX, uX), uX
    }

    function Vf(XX) {
      const RX = XX[NX].root,
        CX = {
          ops: {},
          refs: []
        };
      let fX = RX.changes.next;
      for (; fX;) {
        const XX = fX.changeTree;
        void 0 !== XX ? (CX.refs.push(`refId#${XX.ref[oX]}`), XX.forEach(((XX, RX) => {
          if (XX < 0 || !RX) return;
          const fX = aX[RX];
          CX.ops[fX] || (CX.ops[fX] = 0), CX.ops[fX]++
        })), fX = fX.next) : fX = fX.next
      }
      return CX
    }
    class Mf {
      static[LX] = xC;
      static[cX] = OC;
      [oX];
      [jX];
      static initialize(XX) {
        Object.defineProperty(XX, NX, {
          value: new VC(XX),
          enumerable: !1,
          writable: !0
        }), XX[jX] = []
      }
      static initializeForDecoder() {
        const XX = Object.create(this.prototype);
        return UC(XX), XX[jX] = [], XX
      }
      static reset(XX) {
        const RX = XX?.[NX];
        if (void 0 === RX || "function" !== typeof RX.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== RX.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${XX.constructor.name}) with multiple parents.`);
        XX[TX]()
      } [TX]() {
        const XX = this.constructor[Symbol.metadata],
          RX = XX?.[pX] ?? [],
          CX = this[jX];
        for (let fX = 0; fX < RX.length; fX++) {
          const XX = CX[RX[fX]];
          XX?.[TX]?.()
        }
        this[NX].recycle(), this[oX] = void 0
      }
      static is(XX) {
        const RX = XX[Symbol.metadata];
        return "object" === typeof RX && null !== RX
      }
      static isSchema(XX) {
        return "function" === typeof XX?.assign
      }
      static[iX](XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.ADD;
        XX.change(RX, CX)
      }
      static[dX](XX, RX, CX) {
        const fX = XX.constructor[Symbol.metadata],
          aX = fX[RX]?.tag;
        return void 0 === CX ? void 0 === aX : void 0 === aX || (aX === ef ? CX.isChangeTreeVisible(XX[NX]) : CX.hasTagOnTree(XX[NX], aX))
      }
      constructor(XX) {
        Mf.initialize(this), XX && Mf.assignProps(this, XX)
      }
      assign(XX) {
        return Mf.assignProps(this, XX), this
      }
      static assignProps(XX, RX) {
        const CX = XX.constructor[Symbol.metadata];
        if (CX && void 0 !== CX[JX])
          for (let aX = 0; aX <= CX[JX]; aX++) {
            const fX = CX[aX];
            if (!fX) continue;
            const nX = RX[fX.name];
            void 0 !== nX && (XX[fX.name] = nX)
          }
        const fX = Object.keys(RX);
        for (let aX = 0; aX < fX.length; aX++) {
          const nX = fX[aX];
          CX && void 0 !== CX[nX] || (XX[nX] = RX[nX])
        }
      }
      restore(XX) {
        const RX = this.constructor[Symbol.metadata];
        for (const CX in RX) {
          const fX = RX[CX],
            aX = fX.name,
            nX = fX.type,
            AX = XX[aX];
          if (void 0 !== AX && null !== AX)
            if ("string" === typeof nX) this[aX] = AX;
            else if (Mf.is(nX)) {
            const XX = new nX;
            XX.restore(AX), this[aX] = XX
          } else if ("object" === typeof nX) {
            const XX = Object.keys(nX)[0],
              RX = nX[XX];
            if ("map" === XX) {
              const XX = this[aX];
              for (const CX in AX)
                if (Mf.is(RX)) {
                  const fX = new RX;
                  fX.restore(AX[CX]), XX.set(CX, fX)
                } else XX.set(CX, AX[CX])
            } else if ("array" === XX) {
              const XX = this[aX];
              for (let CX = 0; CX < AX.length; CX++)
                if (Mf.is(RX)) {
                  const fX = new RX;
                  fX.restore(AX[CX]), XX.push(fX)
                } else XX.push(AX[CX])
            }
          }
        }
        return this
      }
      setDirty(XX, RX) {
        const CX = this.constructor[Symbol.metadata];
        this[NX].change(CX[CX[XX]].index, RX)
      }
      pauseTracking() {
        this[NX].pause()
      }
      resumeTracking() {
        this[NX].resume()
      }
      untracked(XX) {
        return this[NX].untracked(XX)
      }
      get isTrackingPaused() {
        return this[NX].paused
      }
      clone() {
        const XX = Object.create(this.constructor.prototype);
        Mf.initialize(XX);
        const RX = this.constructor[Symbol.metadata];
        for (const CX in RX) {
          const fX = RX[CX].name;
          "object" === typeof this[fX] && "function" === typeof this[fX]?.clone ? XX[fX] = this[fX].clone() : XX[fX] = this[fX]
        }
        return XX
      }
      toJSON() {
        const XX = {},
          RX = this.constructor[Symbol.metadata];
        for (const CX in RX) {
          const fX = RX[CX],
            aX = fX.name;
          fX.deprecated || null === this[aX] || "undefined" === typeof this[aX] || (XX[aX] = "function" === typeof this[aX].toJSON ? this[aX].toJSON() : this[aX])
        }
        return XX
      }
      discardAllChanges() {
        this[NX].discardAll()
      } [hX](XX) {
        return this[this.constructor[Symbol.metadata][XX].name]
      } [PX](XX) {
        this[this.constructor[Symbol.metadata][XX].name] = void 0
      }
      static debugRefIds(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const nX = RX ? ` - ${JSON.stringify(XX.toJSON())}` : "",
          AX = XX[NX],
          iX = XX[oX],
          LX = fX ? fX.root.refCount[iX] : AX.refCount,
          cX = LX > 1 ? ` [\xd7${LX}]` : "";
        let dX = `${function(XX){return new Array(XX).fill(0).map(((RX,CX)=>CX===XX-1?"\u2514\u2500 ":"   ")).join("")}(CX)}${aX}${XX.constructor.name} (refId: ${iX})${cX}${nX}\n`;
        return AX.forEachChild(((aX, nX) => {
          let AX = nX;
          "number" === typeof nX && XX.$indexes && (AX = XX.$indexes.get(nX) ?? nX);
          const oX = void 0 !== XX.forEach && void 0 !== AX ? `["${AX}"]: ` : "";
          dX += this.debugRefIds(aX.ref, RX, CX + 1, fX, oX)
        })), dX
      }
      static debugRefIdEncodingOrder(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const CX = [],
          fX = XX[NX];
        if ("changes" === RX) {
          let XX = fX.root.changes?.next;
          for (; XX;) XX.changeTree && CX.push(XX.changeTree.ref[oX]), XX = XX.next;
          return CX
        }
        const aX = "allFilteredChanges" === RX,
          nX = new Set,
          AX = XX => {
            nX.has(XX) || (nX.add(XX), XX.isFiltered === aX && CX.push(XX.ref[oX]), XX.forEachChild(((XX, RX) => AX(XX))))
          };
        return AX(fX), CX
      }
      static debugRefIdsFromDecoder(XX) {
        return this.debugRefIds(XX.state, !1, 0, XX)
      }
      static debugChanges(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = XX[NX],
          fX = RX ? "allChanges" : "changes";
        let nX = `${XX.constructor.name} (${XX[oX]}) -> .${fX}:\n`;
        return RX ? CX.forEachLive((XX => {
          nX += `- [${XX}]: ADD (${JSON.stringify(CX.getValue(Number(XX),!0))})\n`
        })) : CX.forEach(((XX, RX) => {
          XX < 0 || !RX || (nX += `- [${XX}]: ${aX[RX]} (${JSON.stringify(CX.getValue(Number(XX),!1))})\n`)
        })), nX
      }
    }
    nX(Mf);
    const Uf = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ff {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const XX = {};
        for (const RX in this.changeTrees) XX[RX] = this.changeTrees[RX].refCount;
        return XX
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(XX) {
        this.types.hasFilters && (XX.flags & pC || (XX.flags |= pC, this.pendingFilterRefresh.push(XX)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(XX) {
        this._freeViewIds.push(XX)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(XX) {
        this.activeViews.set(XX.id, new WeakRef(XX))
      }
      unregisterView(XX) {
        this.activeViews.delete(XX.id);
        const RX = XX.id;
        for (const CX of this.streamTrees) CX._dropView(RX)
      }
      forEachActiveView(XX) {
        for (const [RX, CX] of this.activeViews) {
          const fX = CX.deref();
          if (void 0 !== fX) XX(fX);
          else {
            this.activeViews.delete(RX);
            for (const XX of this.streamTrees) XX._dropView(RX)
          }
        }
      }
      registerStream(XX) {
        this.streamTrees.add(XX)
      }
      unregisterStream(XX) {
        this.streamTrees.delete(XX)
      }
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = XX, this.nextUniqueId = RX
      }
      add(XX) {
        const RX = XX.ref;
        void 0 === RX[oX] && (Uf.value = this.nextUniqueId++, Object.defineProperty(RX, oX, Uf));
        const CX = RX[oX],
          fX = void 0 === this.changeTrees[CX];
        fX && (this.changeTrees[CX] = XX), XX.needsRestage && (XX.needsRestage = !1, XX.forEachLiveWithCtx(XX, CC));
        const aX = fX ? 0 : XX.refCount;
        return XX.refCount = aX + 1, aX > 0 && this.enqueueFilterRefresh(XX), fX
      }
      remove(XX) {
        const RX = XX.refCount - 1;
        if (RX <= 0) {
          if (XX.root = void 0, delete this.changeTrees[XX.ref[oX]], XX.isStreamCollection) {
            const RX = XX.ref;
            RX._unregister?.(), this.unregisterStream(RX)
          }
          this.removeFromQueue(XX), this.removeFromUnreliableQueue(XX), XX.refCount = 0, XX.needsRestage = !0, XX.forEachChild(((RX, CX) => {
            RX.removeParent(XX.ref) && (void 0 === RX.parentRef || RX.refCount > 0 ? this.remove(RX) : this.moveNextToParent(RX))
          }))
        } else XX.refCount = RX, this.enqueueFilterRefresh(XX), this.recursivelyMoveNextToParent(XX);
        return RX
      }
      recursivelyMoveNextToParent(XX) {
        this.moveNextToParent(XX), XX.forEachChild(((XX, RX) => this.recursivelyMoveNextToParent(XX)))
      }
      moveNextToParent(XX) {
        XX.changesNode && this._moveNextToParentInList(this.changes, XX, XX.changesNode, "changesNode"), XX.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, XX, XX.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(XX, RX, CX, fX) {
        const aX = RX.parent;
        if (!aX || !aX[NX]) return;
        const nX = aX[NX][fX];
        nX && nX !== CX && (CX.position > nX.position || (CX.prev ? CX.prev.next = CX.next : XX.next = CX.next, CX.next ? CX.next.prev = CX.prev : XX.tail = CX.prev, CX.prev = XX.tail, CX.next = void 0, XX.tail.next = CX, XX.tail = CX, CX.position = XX.nextPosition++))
      }
      enqueueChangeTree(XX) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX.changesNode) || (XX.changesNode = this._appendToList(this.changes, XX))
      }
      enqueueUnreliable(XX) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX.unreliableChangesNode) || (XX.unreliableChangesNode = this._appendToList(this.unreliableChanges, XX))
      }
      _appendToList(XX, RX) {
        const CX = this._nodePool;
        let fX;
        return CX.length > 0 ? (fX = CX.pop(), fX.changeTree = RX, fX.next = void 0, fX.prev = void 0) : fX = {
          changeTree: RX,
          next: void 0,
          prev: void 0,
          position: 0
        }, XX.next ? (fX.prev = XX.tail, XX.tail.next = fX, XX.tail = fX) : (XX.nextPosition = 0, XX.next = fX, XX.tail = fX), fX.position = XX.nextPosition++, fX
      }
      releaseNode(XX) {
        XX.changeTree = void 0, XX.prev = void 0, XX.next = void 0, this._nodePool.push(XX)
      }
      removeFromQueue(XX) {
        return this._removeNode(this.changes, XX, XX.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(XX) {
        return this._removeNode(this.unreliableChanges, XX, XX.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(XX, RX, CX, fX) {
        return !(!CX || CX.changeTree !== RX) && (CX.prev ? CX.prev.next = CX.next : XX.next = CX.next, CX.next ? CX.next.prev = CX.prev : XX.tail = CX.prev, RX[fX] = void 0, this.releaseNode(CX), !0)
      }
    }

    function xf(XX, RX) {
      if (-1 === RX || RX >= XX.length) return !1;
      const CX = XX.length - 1;
      for (let fX = RX; fX < CX; fX++) XX[fX] = XX[fX + 1];
      return XX.length = CX, !0
    }

    function yf(XX, RX, CX) {
      const fX = ~CX,
        aX = XX.changeTrees;
      for (const nX in aX) {
        const XX = aX[nX],
          CX = XX.visibleViews;
        void 0 !== CX && RX < CX.length && (CX[RX] &= fX);
        const AX = XX.subscribedViews;
        void 0 !== AX && RX < AX.length && (AX[RX] &= fX);
        const oX = XX.tagViews;
        void 0 !== oX && oX.forEach((XX => {
          RX < XX.length && (XX[RX] &= fX)
        }))
      }
    }
    const kf = new FinalizationRegistry((XX => {
      let {
        root: RX,
        id: CX,
        slot: fX,
        bit: aX
      } = XX;
      yf(RX, fX, aX), RX.activeViews.delete(CX);
      for (const nX of RX.streamTrees) nX._dropView(CX);
      RX.releaseViewId(CX)
    }));

    function mf(XX) {
      if (void 0 === XX) return "undefined";
      if (null === XX) return "null";
      const RX = typeof XX;
      return "string" === RX ? JSON.stringify(XX.length > 30 ? `${XX.slice(0,30)}\u2026` : XX) : "object" !== RX && "function" !== RX ? `${RX} ${String(XX)}` : Array.isArray(XX) ? `Array(${XX.length})` : XX.constructor?.name ?? "Object"
    }
    class vf {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = XX, XX && (this.items = [])
      }
      _bindRoot(XX) {
        void 0 === this._root && (this._root = XX, this.id = XX.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), XX.registerView(this), kf.register(this, {
          root: XX,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), yf(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), kf.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(XX) {
        const RX = XX.visibleViews,
          CX = this._slot;
        return void 0 !== RX && CX < RX.length && 0 !== (RX[CX] & this._bit)
      }
      markVisible(XX) {
        const RX = this._slot;
        let CX = XX.visibleViews;
        for (void 0 === CX && (CX = XX.visibleViews = []); CX.length <= RX;) CX.push(0);
        CX[RX] |= this._bit
      }
      unmarkVisible(XX) {
        const RX = XX.visibleViews;
        if (void 0 === RX) return;
        const CX = this._slot;
        CX < RX.length && (RX[CX] &= ~this._bit)
      }
      isSubscribed(XX) {
        const RX = XX.subscribedViews,
          CX = this._slot;
        return void 0 !== RX && CX < RX.length && 0 !== (RX[CX] & this._bit)
      }
      _setSubscribed(XX) {
        const RX = this._slot;
        let CX = XX.subscribedViews;
        for (void 0 === CX && (CX = XX.subscribedViews = []); CX.length <= RX;) CX.push(0);
        CX[RX] |= this._bit
      }
      _clearSubscribed(XX) {
        const RX = XX.subscribedViews;
        if (void 0 === RX) return;
        const CX = this._slot;
        CX < RX.length && (RX[CX] &= ~this._bit)
      }
      hasTagOnTree(XX, RX) {
        const CX = XX.tagViews;
        if (void 0 === CX) return !1;
        const fX = this._slot,
          aX = this._bit;
        for (let nX = RX; 0 !== nX; nX &= nX - 1) {
          const XX = CX.get(nX & -nX);
          if (void 0 !== XX && fX < XX.length && 0 !== (XX[fX] & aX)) return !0
        }
        return !1
      }
      addTag(XX, RX) {
        if (RX === ef) return;
        let CX = XX.tagViews;
        void 0 === CX && (CX = XX.tagViews = new Map);
        const fX = this._slot,
          aX = this._bit;
        for (let nX = RX; nX > 0; nX &= nX - 1) {
          const XX = nX & -nX;
          let RX = CX.get(XX);
          for (void 0 === RX && (RX = [], CX.set(XX, RX)); RX.length <= fX;) RX.push(0);
          RX[fX] |= aX
        }
      }
      removeTag(XX, RX) {
        if (RX === ef) return;
        const CX = XX.tagViews;
        if (void 0 === CX) return;
        const fX = this._slot,
          aX = ~this._bit;
        for (let nX = RX; nX > 0; nX &= nX - 1) {
          const XX = CX.get(nX & -nX);
          void 0 !== XX && fX < XX.length && (XX[fX] &= aX)
        }
      }
      removeAllTagsOnTree(XX) {
        const RX = XX.tagViews;
        if (void 0 === RX) return;
        const CX = this._slot,
          fX = ~this._bit;
        RX.forEach((XX => {
          CX < XX.length && (XX[CX] &= fX)
        }))
      }
      add(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef,
          CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(XX, RX, CX, !1)
      }
      _addImmediate(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef;
        this._add(XX, RX, !0, !0)
      }
      _add(XX, RX, CX, fX) {
        const nX = XX?.[NX];
        if (!nX) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${mf(XX)}`), !1;
        const AX = nX.parent;
        if (!AX && 0 !== XX[oX]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${nX.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== nX.root && this._bindRoot(nX.root);
        const iX = AX?.[NX];
        if (!fX && iX?.isStreamCollection) return UR(AX, this.id, nX.parentIndex), !0;
        const LX = XX.constructor[Symbol.metadata],
          cX = this.isVisible(nX);
        if (!this.iterable || !CX || cX && -1 !== this.items.indexOf(XX) || this.items.push(XX), this.markVisible(nX), CX && AX && this.addParentOf(nX, RX), !fX && nX.isStreamCollection) return !0;
        if (RX === ef && nX.isNew) return this._markSubtreeVisible(nX, RX), !1;
        let dX = this.changes.get(XX[oX]);
        void 0 === dX && (dX = new Map, this.changes.set(XX[oX], dX));
        let hX = !1;
        const PX = nX.encDescriptor.tags;
        if (nX.forEachChild(((XX, CX) => {
            const fX = PX[CX];
            if (void 0 !== fX) {
              if (!(fX === ef || RX !== ef && 0 !== (fX & RX))) return
            }
            this.add(XX.ref, RX, !1) && (hX = !0)
          })), RX !== ef) {
          this.addTag(nX, RX);
          const XX = LX?.[VX];
          if (void 0 !== XX)
            for (let CX = RX; CX > 0; CX &= CX - 1) XX[CX & -CX]?.forEach((XX => {
              nX.getChange(XX) !== aX.DELETE && dX.set(XX, aX.ADD)
            }))
        }
        if ((RX === ef || !cX) && (!nX.isNew || hX))
          if (nX.isArray && "string" !== typeof nX.refTarget[eX]) nX.refTarget.items.length > 0 && (dX.set(-1, aX.ADD), hX = !0);
          else {
            const XX = nX.encDescriptor.tags;
            nX.forEachLive((CX => {
              const fX = XX[CX];
              (void 0 === fX || fX === ef || RX !== ef && 0 !== (fX & RX)) && (dX.set(CX, aX.ADD), hX = !0)
            }))
          } return hX
      }
      _markSubtreeVisible(XX, RX) {
        const CX = XX.encDescriptor.tags;
        XX.forEachChild(((XX, fX) => {
          const aX = CX[fX];
          if (void 0 !== aX) {
            if (!(aX === ef || RX !== ef && 0 !== (aX & RX))) return
          }
          XX.isNew ? (this.markVisible(XX), this._markSubtreeVisible(XX, RX)) : this._add(XX.ref, RX, !1, !1)
        }))
      }
      addParentOf(XX, RX) {
        const CX = XX.parent[NX],
          fX = XX.parentIndex;
        this.isVisible(CX) || this.markVisible(CX);
        const nX = CX.parent?.[NX];
        if (nX && this.addParentOf(CX, RX), CX.hasFilteredFields && CX.getChange(fX) !== aX.DELETE) {
          let nX = this.changes.get(CX.ref[oX]);
          void 0 === nX && (nX = new Map, this.changes.set(CX.ref[oX], nX));
          const AX = CX.encDescriptor.tags[fX];
          void 0 !== AX && AX !== ef && 0 !== (AX & RX) && this.addTag(CX, RX), nX.set(CX.isArray ? XX : fX, aX.ADD)
        }
      }
      _touchAncestorsOf(XX) {
        let RX = XX.parent?.[NX];
        if (void 0 === RX) return;
        const CX = [];
        for (; void 0 !== RX;) {
          if (RX.hasFilteredFields) {
            const XX = RX.ref[oX];
            if (this.changes.has(XX)) break;
            CX.push(RX)
          }
          RX = RX.parent?.[NX]
        }
        for (let fX = CX.length - 1; fX >= 0; fX--) this.changes.set(CX[fX].ref[oX], new Map)
      }
      remove(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef,
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = XX?.[NX];
        if (!fX) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${mf(XX)}`), this;
        const nX = fX.parent?.[NX];
        if (nX?.isStreamCollection) return this.unmarkVisible(fX), this.iterable && !CX && xf(this.items, this.items.indexOf(XX)),
          function(XX, RX, CX, fX, nX) {
            const AX = XX._stream;
            if (void 0 === AX) return !1;
            const oX = AX.pendingByView.get(RX);
            if (oX?.has(fX)) return oX.delete(fX), !1;
            const iX = AX.sentByView.get(RX);
            if (iX?.has(fX)) {
              iX.delete(fX);
              let XX = nX.get(CX);
              return void 0 === XX && (XX = new Map, nX.set(CX, XX)), XX.set(fX, aX.DELETE), !0
            }
          }(fX.parent, this.id, fX.parent[oX], fX.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(fX), this;
        if (fX.isStreamCollection) {
          this.unmarkVisible(fX), this.iterable && !CX && xf(this.items, this.items.indexOf(XX));
          const RX = fX.ref,
            nX = RX._stream;
          if (void 0 !== nX) {
            nX.pendingByView.get(this.id)?.clear();
            const XX = nX.sentByView.get(this.id);
            if (void 0 !== XX && XX.size > 0) {
              const CX = RX[oX];
              let fX = this.changes.get(CX);
              void 0 === fX && (fX = new Map, this.changes.set(CX, fX));
              for (const RX of XX) fX.set(RX, aX.DELETE);
              XX.clear()
            }
          }
          return this
        }
        this.unmarkVisible(fX), this.iterable && !CX && xf(this.items, this.items.indexOf(XX));
        const AX = fX.ref,
          iX = AX.constructor[Symbol.metadata],
          LX = AX[oX];
        this._touchAncestorsOf(fX);
        let cX = this.changes.get(LX);
        if (void 0 === cX && (cX = new Map, this.changes.set(LX, cX)), RX === ef) {
          const XX = fX.parent;
          if (XX && !sR.isValidInstance(XX) && fX.isFiltered) {
            const RX = nX.isArray ? fX : fX.parentIndex,
              CX = XX[oX];
            let AX = this.changes.get(CX);
            void 0 === AX ? (AX = new Map, this.changes.set(CX, AX)) : AX.get(RX) === aX.ADD && this._dropPendingEntries(fX), AX.set(RX, aX.DELETE), this._recursiveDeleteVisibleChangeTree(fX)
          } else iX?.[BX]?.forEach((XX => this._removeViewField(fX, cX, XX)))
        } else {
          const XX = iX?.[VX];
          if (void 0 !== XX)
            for (let CX = RX; CX > 0; CX &= CX - 1) XX[CX & -CX]?.forEach((XX => this._removeViewField(fX, cX, XX)))
        }
        return void 0 === RX ? this.removeAllTagsOnTree(fX) : this.removeTag(fX, RX), this
      }
      has(XX) {
        return this.isVisible(XX[NX])
      }
      hasTag(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef;
        return this.hasTagOnTree(XX[NX], RX)
      }
      subscribe(XX, RX) {
        const CX = XX?.[NX];
        if (!CX) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${mf(XX)}`), this;
        if (void 0 === this._root && void 0 !== CX.root && this._bindRoot(CX.root), void 0 !== RX)
          if (CX.isStreamCollection) {
            const CX = JR(XX);
            null === RX ? CX.priorityByView?.delete(this.id) : (CX.priorityByView ??= new Map).set(this.id, RX)
          } else {
            const RX = XX?.constructor?.name ?? "collection",
              fX = CX.parent;
            if (void 0 === fX) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${RX} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const XX = fX?.constructor?.[Symbol.metadata]?.[CX.parentIndex]?.name,
                aX = XX ? `${fX.constructor.name}#${XX}` : RX;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${aX} is a ${RX}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(CX)) return this;
        const fX = void 0 !== CX.parent && !this.isVisible(CX);
        if (fX ? (this.addParentOf(CX, ef), this._add(XX, ef, !1, !1)) : this.markVisible(CX), this._setSubscribed(CX), CX.isStreamCollection) {
          const RX = XX;
          CX.forEachChild(((XX, CX) => {
            UR(RX, this.id, CX)
          }))
        } else fX || CX.forEachChild((XX => {
          this.markVisible(XX)
        }));
        return this
      }
      unsubscribe(XX) {
        const RX = XX?.[NX];
        if (!RX) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${mf(XX)}`), this;
        if (!this.isSubscribed(RX)) return this;
        this._clearSubscribed(RX);
        const CX = RX.ref[oX];
        if (RX.isStreamCollection) {
          const RX = XX._stream;
          if (void 0 !== RX) {
            RX.pendingByView.get(this.id)?.clear();
            const XX = RX.sentByView.get(this.id);
            if (void 0 !== XX && XX.size > 0) {
              let RX = this.changes.get(CX);
              void 0 === RX && (RX = new Map, this.changes.set(CX, RX));
              for (const CX of XX) RX.set(CX, aX.DELETE);
              XX.clear()
            }
          }
        } else {
          const XX = RX.isArray;
          let fX = this.changes.get(CX);
          RX.forEachChild(((RX, nX) => {
            void 0 === fX && (fX = new Map, this.changes.set(CX, fX)), fX.set(XX ? RX : nX, aX.DELETE), this.unmarkVisible(RX)
          }))
        }
        return this.unmarkVisible(RX), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let XX = 0, RX = this.items.length; XX < RX; XX++) this.remove(this.items[XX], ef, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(XX) {
        let RX = this.isVisible(XX);
        if (!RX && XX.isVisibilitySharedWithParent)
          if (this.isVisible(XX.parent[NX])) this.markVisible(XX), RX = !0;
          else
            for (let CX = XX.extraParents; void 0 !== CX; CX = CX.next) {
              const fX = CX.ref[NX];
              if (fX.isFiltered && this.isVisible(fX)) {
                this.markVisible(XX), RX = !0;
                break
              }
            }
        return RX
      }
      _recursiveDeleteVisibleChangeTree(XX) {
        XX.forEachChild((XX => {
          this.unmarkVisible(XX), this._recursiveDeleteVisibleChangeTree(XX)
        }))
      }
      _dropPendingEntries(XX) {
        this.changes.delete(XX.ref[oX]), XX.forEachChild((XX => this._dropPendingEntries(XX)))
      }
      _removeViewField(XX, RX, CX) {
        const fX = RX.get(CX) === aX.ADD;
        RX.set(CX, aX.DELETE);
        const nX = XX.ref[XX.encDescriptor.names[CX]],
          AX = nX?.[NX];
        AX && (this.unmarkVisible(AX), this._recursiveDeleteVisibleChangeTree(AX), fX && this._dropPendingEntries(AX))
      }
    }

    function Kf(XX) {
      XX.structSwitchEmitted || (XX.shouldEmitSwitch && (XX.buffer[XX.it.offset++] = 255, RR.number(XX.buffer, XX.ref[oX], XX.it)), XX.structSwitchEmitted = !0)
    }

    function qf(XX, RX) {
      Df(XX, RX, aX.ADD)
    }

    function lf(XX, RX) {
      if (RX._fullSyncGen === XX.gen) return;
      RX._fullSyncGen = XX.gen;
      if (!XX.hasView || XX.view.isChangeTreeVisible(RX)) {
        const CX = RX.encDescriptor;
        XX.changeTree = RX, XX.ref = RX.ref, XX.encoder = CX.encoder, XX.filter = CX.filter, XX.metadata = CX.metadata, XX.treeIsFiltered = RX.isFiltered, XX.isSchema = CX.isSchema, XX.filterBitmask = CX.filterBitmask, XX.tags = CX.tags, XX.structSwitchEmitted = !1, XX.shouldEmitSwitch = XX.hasView || XX.it.offset > XX.initialOffset || RX !== XX.rootChangeTree, RX.isArray && RX.collDirty.size > 0 && (RX.flags |= 512), aC(RX, XX, qf)
      }
      bC(RX, XX, Yf)
    }

    function Yf(XX, RX, CX) {
      lf(XX, RX)
    }

    function Df(XX, RX, CX) {
      if (RX < 0) {
        if (XX.treeIsFiltered !== XX.emitFiltered) return;
        return Kf(XX), void(XX.buffer[XX.it.offset++] = 255 & Math.abs(RX))
      }
      if ((XX.isSchema ? XX.treeIsFiltered || (RX < 32 ? 0 !== (XX.filterBitmask & 1 << RX) : void 0 !== XX.tags[RX]) : XX.treeIsFiltered) !== XX.emitFiltered) return;
      const fX = XX.isEncodeAll ? aX.ADD : CX;
      void 0 !== fX && (void 0 === XX.filter || XX.filter(XX.ref, RX, XX.view)) && (Kf(XX), XX.encoder(XX.self, XX.buffer, XX.changeTree, RX, fX, XX.it, XX.isEncodeAll, XX.hasView, XX.metadata))
    }

    function If(XX, RX) {
      const CX = new Uint8Array(XX.length + RX.length);
      return CX.set(XX, 0), CX.set(RX, XX.length), CX
    }
    class wf {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(wf.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(XX, RX) {
        this.context = qR.cache(XX.constructor), this.root = RX ?? new Ff(this.context), this.setState(XX)
      }
      setState(XX) {
        this.state = XX, this.state[NX].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.offset;
        return this._encodeChannel(XX, RX, CX, fX, !1)
      }
      encodeUnreliable() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.offset;
        return this._encodeChannel(XX, RX, CX, fX, !0)
      }
      _encodeChannel(XX, RX, CX, fX, aX) {
        this.root.pendingFilterRefresh.length > 0 && AC(this.root);
        const nX = void 0 !== RX,
          AX = this.state[NX],
          oX = this._encodeCtx;
        oX.self = this, oX.buffer = CX, oX.it = XX, oX.view = RX, oX.isEncodeAll = !1, oX.hasView = nX, oX.emitFiltered = nX;
        let iX = aX ? this.root.unreliableChanges : this.root.changes;
        for (; iX = iX.next;) {
          const CX = iX.changeTree;
          if (nX && !RX.isChangeTreeVisible(CX)) continue;
          const LX = aX ? CX.unreliableRecorder : CX;
          if (!LX || !LX.has()) continue;
          const cX = CX.encDescriptor;
          oX.changeTree = CX, oX.ref = CX.ref, oX.encoder = cX.encoder, oX.filter = cX.filter, oX.metadata = cX.metadata, oX.treeIsFiltered = CX.isFiltered, oX.isSchema = cX.isSchema, oX.filterBitmask = cX.filterBitmask, oX.tags = cX.tags, oX.structSwitchEmitted = !1, oX.isRootTree = CX === AX, oX.shouldEmitSwitch = nX || XX.offset > fX || !oX.isRootTree, LX.forEachWithCtx(oX, Df)
        }
        return aX || nX || !this._isStreamBroadcastMode || this._emitStreamBroadcast(CX, XX), XX.offset > CX.byteLength ? (CX = this._resizeBuffer(CX, XX.offset), XX.offset = fX, this._encodeChannel(XX, RX, CX, fX, aX)) : CX.subarray(0, XX.offset)
      }
      encodeFullSync(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : XX.offset;
        this.root.pendingFilterRefresh.length > 0 && AC(this.root);
        const nX = void 0 !== fX,
          AX = this.state[NX],
          oX = this._encodeCtx;
        return oX.self = this, oX.buffer = RX, oX.it = XX, oX.view = fX, oX.isEncodeAll = !0, oX.hasView = nX, oX.emitFiltered = CX, oX.gen = ++this._fullSyncGen, oX.initialOffset = aX, oX.rootChangeTree = AX, lf(oX, AX), XX.offset > RX.byteLength ? (RX = this._resizeBuffer(RX, XX.offset), XX.offset = aX, this.encodeFullSync(XX, RX, CX, fX, aX)) : RX.subarray(0, XX.offset)
      }
      _resizeBuffer(XX, RX) {
        const CX = Math.ceil(RX / wf.BUFFER_SIZE) * wf.BUFFER_SIZE,
          fX = new Uint8Array(CX);
        return fX.set(XX), XX === this.sharedBuffer && (this.sharedBuffer = fX), fX
      }
      encodeAll() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(XX, RX, !1)
      }
      encodeAllView(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aX = CX.offset;
        return fX = this.encodeFullSync(CX, fX, !0, XX, aX), If(fX.subarray(0, RX), fX.subarray(aX, CX.offset))
      }
      ensureCapacity(XX, RX) {
        if (RX + wf.BUFFER_SIZE <= XX.byteLength) return XX;
        const CX = Math.ceil((RX + wf.BUFFER_SIZE) / wf.BUFFER_SIZE) * wf.BUFFER_SIZE,
          fX = new Uint8Array(CX);
        return fX.set(XX.subarray(0, RX)), XX === this.sharedBuffer && (this.sharedBuffer = fX), fX
      }
      encodeView(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          nX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const AX = CX.offset;
        this._emitStreamPriority(XX);
        for (const iX of XX.changes.keys()) {
          const RX = XX.changes.get(iX),
            nX = this.root.changeTrees[iX];
          if (void 0 === nX) {
            XX.changes.delete(iX);
            continue
          }
          if (0 === RX.size) continue;
          const AX = nX.encDescriptor,
            LX = AX.encoder,
            cX = AX.metadata,
            dX = nX.ref,
            PX = nX.refTarget;
          fX = this.ensureCapacity(fX, CX.offset), fX[CX.offset++] = 255, RR.number(fX, dX[oX], CX);
          for (const [iX, GX] of RX) {
            let RX;
            if (-1 === iX) {
              const XX = PX.tmpItems,
                RX = PX.deletedIndexes;
              for (let AX = 0; AX < XX.length; AX++) void 0 !== XX[AX] && !0 !== RX[AX] && LX(this, fX, nX, AX, aX.ADD, CX, !1, !0, cX);
              continue
            }
            if ("number" === typeof iX) RX = iX;
            else {
              const CX = iX.indexInParent(dX);
              if (void 0 === CX) continue;
              if (RX = CX, GX === aX.ADD && nX.getChange(RX) === aX.DELETE) {
                XX.changes.delete(iX.ref[oX]);
                continue
              }
            }
            LX(this, fX, nX, RX, void 0 !== PX[hX](RX) && GX || aX.DELETE, CX, !1, !0, cX)
          }
        }
        return XX.changes.clear(), fX = this.encode(CX, XX, fX), nX ? If(fX.subarray(0, RX), fX.subarray(AX, CX.offset)) : fX.subarray(AX, CX.offset)
      }
      encodeUnreliableView(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const aX = CX.offset;
        return fX = this.encodeUnreliable(CX, XX, fX, aX), If(fX.subarray(0, RX), fX.subarray(aX, CX.offset))
      }
      _emitStreamBroadcast(XX, RX) {
        const CX = this.root.streamTrees;
        for (const fX of CX) {
          const CX = fX,
            nX = CX[NX],
            AX = CX[oX];
          if (void 0 === AX) continue;
          const iX = CX._stream,
            LX = iX.broadcastDeletes,
            cX = iX.broadcastPending,
            dX = iX.sentBroadcast,
            PX = LX.size > 0,
            GX = cX.size > 0,
            eX = nX.encDescriptor,
            bX = eX.encoder,
            QX = eX.metadata;
          if (PX || GX) {
            if (XX[RX.offset++] = 255, RR.number(XX, AX, RX), PX) {
              for (const CX of LX) bX(this, XX, nX, CX, aX.DELETE, RX, !1, !1, QX);
              LX.clear()
            }
            const fX = iX.maxPerTick,
              GX = [];
            let eX = 0;
            const TX = [];
            for (const AX of cX) {
              if (eX >= fX) break;
              const oX = CX[hX](AX);
              void 0 !== oX ? (bX(this, XX, nX, AX, aX.ADD, RX, !1, !1, QX), dX.add(AX), GX.push(oX), TX.push(AX), eX++) : TX.push(AX)
            }
            for (const XX of TX) cX.delete(XX);
            for (const CX of GX) {
              const fX = CX[NX];
              if (void 0 === fX) continue;
              const nX = CX[oX];
              if (void 0 === nX) continue;
              XX[RX.offset++] = 255, RR.number(XX, nX, RX);
              const AX = fX.encDescriptor,
                iX = AX.encoder,
                LX = AX.metadata;
              fX.forEachLive((CX => {
                sR.hasUnreliableAtIndex(LX, CX) || iX(this, XX, fX, CX, aX.ADD, RX, !1, !1, LX)
              }))
            }
          }
          for (const fX of dX) {
            const aX = CX[hX](fX);
            if (void 0 === aX) continue;
            const nX = aX[NX];
            if (void 0 === nX || !nX.has()) continue;
            const AX = aX[oX];
            if (void 0 === AX) continue;
            XX[RX.offset++] = 255, RR.number(XX, AX, RX);
            const iX = nX.encDescriptor,
              LX = iX.encoder,
              cX = iX.metadata;
            nX.forEach(((CX, fX) => {
              CX < 0 || sR.hasUnreliableAtIndex(cX, CX) || LX(this, XX, nX, CX, fX, RX, !1, !1, cX)
            }))
          }
        }
      }
      _emitStreamPriority(XX) {
        const RX = this.root.streamTrees;
        if (0 === RX.size) return;
        const CX = XX.id;
        for (const fX of RX) {
          const RX = fX,
            nX = RX._stream,
            AX = nX.pendingByView.get(CX);
          if (void 0 === AX || 0 === AX.size) continue;
          const iX = nX.priorityByView?.get(CX),
            LX = void 0 !== iX,
            cX = nX.priority,
            dX = nX.maxPerTick,
            PX = [],
            GX = [];
          if (LX || void 0 !== cX) {
            const CX = [],
              fX = [];
            let aX = 0;
            for (const nX of AX) {
              const AX = RX[hX](nX);
              if (void 0 === AX) {
                GX.push(nX);
                continue
              }
              const oX = LX ? iX(AX) : cX(XX, AX);
              if (aX < dX) {
                let XX = aX++;
                for (; XX > 0 && fX[XX - 1] < oX;) fX[XX] = fX[XX - 1], CX[XX] = CX[XX - 1], XX--;
                fX[XX] = oX, CX[XX] = nX
              } else if (oX > fX[dX - 1]) {
                let XX = dX - 1;
                for (; XX > 0 && fX[XX - 1] < oX;) fX[XX] = fX[XX - 1], CX[XX] = CX[XX - 1], XX--;
                fX[XX] = oX, CX[XX] = nX
              }
            }
            for (let XX = 0; XX < aX; XX++) PX.push(CX[XX])
          } else
            for (const XX of AX) {
              if (PX.length >= dX) break;
              PX.push(XX)
            }
          for (const XX of GX) AX.delete(XX);
          const eX = PX.length;
          let bX = nX.sentByView.get(CX);
          void 0 === bX && (bX = new Set, nX.sentByView.set(CX, bX));
          for (let CX = 0; CX < eX; CX++) {
            const fX = PX[CX],
              nX = RX[hX](fX);
            if (void 0 === nX) {
              AX.delete(fX);
              continue
            }
            XX._addImmediate(nX);
            const iX = nX[NX];
            if (void 0 !== iX) {
              const RX = nX[oX];
              let CX = XX.changes.get(RX);
              void 0 === CX && (CX = new Map, XX.changes.set(RX, CX));
              const fX = iX.metadata;
              iX.forEachLive((XX => {
                sR.hasUnreliableAtIndex(fX, XX) || CX.set(XX, aX.ADD)
              }))
            }
            AX.delete(fX), bX.add(fX)
          }
        }
      }
      discardChanges() {
        const XX = this.root.changes;
        let RX = XX.next;
        const CX = this.root;
        for (; RX;) {
          const XX = RX.next;
          RX.changeTree.endEncode(), CX.releaseNode(RX), RX = XX
        }
        XX.next = void 0, XX.tail = void 0
      }
      discardUnreliableChanges() {
        const XX = this.root.unreliableChanges;
        let RX = XX.next;
        const CX = this.root;
        for (; RX;) {
          const XX = RX.next;
          RX.changeTree.endEncodeUnreliable(), CX.releaseNode(RX), RX = XX
        }
        XX.next = void 0, XX.tail = void 0
      }
      tryEncodeTypeId(XX, RX, CX, fX) {
        const aX = this.context.getTypeId(RX),
          nX = this.context.getTypeId(CX);
        void 0 !== nX ? aX !== nX && (XX[fX.offset++] = 213, RR.number(XX, nX, fX)) : console.warn(`@colyseus/schema WARNING: Class "${CX.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const XX = this.root;
        if (0 === XX.streamTrees.size) return !1;
        const RX = 0 === XX.activeViews.size;
        for (const CX of XX.streamTrees)
          if (RX ? MR(CX) : VR(CX, XX)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Hf extends Error {
      constructor(XX) {
        super(XX), this.name = "DecodingWarning"
      }
    }
    const sf = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Of {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(XX, RX), void 0 === RX[oX] ? (sf.value = XX, Object.defineProperty(RX, oX, sf)) : RX[oX] !== XX && (RX[oX] = XX), CX && (this.refCount[XX] = (this.refCount[XX] || 0) + 1), this.deletedRefs.has(XX) && this.deletedRefs.delete(XX)
      }
      removeRef(XX) {
        const RX = this.refCount[XX];
        if (void 0 !== RX)
          if (0 !== RX)(this.refCount[XX] = RX - 1) <= 0 && this.deletedRefs.add(XX);
          else try {
            const RX = this.refs.get(XX);
            throw new Hf(`trying to remove refId '${XX}' with 0 refCount (${RX.constructor.name}: ${JSON.stringify(RX)})`)
          } catch (oa) {
            console.warn(oa)
          } else try {
            throw new Hf("trying to remove refId that doesn't exist: " + XX)
          } catch (oa) {
            console.warn(oa)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((XX => {
          if (this.refCount[XX] > 0) return;
          const RX = this.refs.get(XX),
            CX = RX.constructor[Symbol.metadata];
          if (null != CX)
            for (const fX in CX) {
              const XX = RX[CX[fX].name];
              if ("object" === typeof XX && XX) {
                const RX = XX[oX];
                void 0 === RX || this.deletedRefs.has(RX) || this.removeRef(RX)
              }
            } else "function" === typeof RX[eX] && Array.from(RX.values()).forEach((XX => {
              const RX = XX[oX];
              void 0 === RX || this.deletedRefs.has(RX) || this.removeRef(RX)
            }));
          this.refs.delete(XX), delete this.refCount[XX], delete this.callbacks[XX]
        })), this.deletedRefs.clear()
      }
      addCallback(XX, RX, CX) {
        if (void 0 === XX) {
          const XX = "number" === typeof RX ? aX[RX] : RX;
          throw new Error(`Can't addCallback on '${XX}' (refId is undefined)`)
        }
        return this.callbacks[XX] || (this.callbacks[XX] = {}), this.callbacks[XX][RX] || (this.callbacks[XX][RX] = []), this.callbacks[XX][RX].push(CX), () => this.removeCallback(XX, RX, CX)
      }
      removeCallback(XX, RX, CX) {
        const fX = this.callbacks?.[XX]?.[RX]?.indexOf(CX);
        void 0 !== fX && -1 !== fX && xf(this.callbacks[XX][RX], fX)
      }
    }
    class gf {
      context;
      state;
      root;
      currentRefId = 0;
      IU;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(XX, RX) {
        this.setState(XX), this.context = RX || new qR(XX.constructor)
      }
      setState(XX) {
        this.state = XX, this.root = new Of, this.root.addRef(0, XX)
      }
      decode(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const aX = void 0 !== this.IU ? [] : null,
          nX = this.root,
          AX = XX.byteLength;
        let oX = CX.constructor[cX];
        for (this.currentRefId = 0; RX.offset < AX;) {
          if (XX[RX.offset] == fX) {
            RX.offset++, CX[uX]?.();
            const fX = TR.number(XX, RX),
              aX = nX.refs.get(fX);
            aX ? (CX = aX, oX = CX.constructor[cX], this.currentRefId = fX) : (console.error(`"refId" not found: ${fX}`, {
              previousRef: CX,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(XX, RX, AX));
            continue
          } - 1 !== oX(this, XX, RX, CX, aX) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(XX, RX, AX))
        }
        return CX[uX]?.(), null !== this.resyncVisited && function(XX, RX) {
          XX.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : qC(XX, XX.state, new Set, RX)
        }(this, aX), null !== aX && this.IU?.(aX), nX.garbageCollectDeletedRefs(), aX
      }
      decodeResync(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(XX, RX)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(XX, RX, CX) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const aX = {
          offset: RX.offset
        };
        for (; RX.offset < CX && (XX[RX.offset] !== fX || (aX.offset = RX.offset + 1, !this.root.refs.has(TR.number(XX, aX))));) RX.offset++
      }
      getInstanceType(XX, RX, CX) {
        let fX;
        if (213 === XX[RX.offset]) {
          RX.offset++;
          const CX = TR.number(XX, RX);
          fX = this.context.get(CX)
        }
        return fX || CX
      }
      createInstanceOfType(XX) {
        return XX.initializeForDecoder()
      }
      removeChildRefs(XX, RX) {
        const CX = "string" !== typeof XX[eX],
          fX = XX[oX];
        XX.forEach(((nX, AX) => {
          RX?.push({
            ref: XX,
            refId: fX,
            op: aX.DELETE,
            field: AX,
            value: void 0,
            previousValue: nX
          }), CX && this.root.removeRef(nX[oX])
        }))
      }
    }
    const Ef = Bf({
        min: Nf.float64(),
        max: Nf.float64(),
        bits: Nf.uint8(),
        mode: Nf.uint8()
      }, "QuantizedDescriptor"),
      tf = Bf({
        name: Nf.string(),
        type: Nf.string(),
        referencedType: Nf.number(),
        childPrimitive: Nf.string(),
        quantized: Nf.ref(Ef).optional()
      }, "ReflectionField"),
      rf = Bf({
        id: Nf.number(),
        extendsId: Nf.number(),
        fields: Nf.array(tf)
      }, "ReflectionType"),
      Xa = Bf({
        types: Nf.array(rf),
        rootType: Nf.number()
      }, "Reflection");

    function Ra(XX) {
      const RX = XX.root,
        CX = RX.callbacks,
        fX = new WeakMap;
      let nX;

      function AX(XX, CX) {
        let LX = CX.instance?.constructor[Symbol.metadata] || XX,
          cX = CX.instance && "function" === typeof CX.instance.forEach || XX && !Mf.is(XX);
        if (LX && !cX) {
          const XX = function(XX, aX, AX, iX) {
            return iX && void 0 !== CX.instance[aX] && !fX.has(nX) && AX(CX.instance[aX], void 0), RX.addCallback(XX[oX], aX, AX)
          };
          return new Proxy({
            listen: function(RX, aX) {
              let AX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (CX.instance) return XX(CX.instance, RX, aX, AX);
              {
                let oX = () => {};
                return CX.onInstanceAvailable(((CX, iX) => {
                  oX = XX(CX, RX, aX, AX && iX && !fX.has(nX))
                })), () => oX()
              }
            },
            onChange: function(XX) {
              return RX.addCallback(CX.instance[oX], aX.REPLACE, XX)
            },
            bindTo: function(XX, fX) {
              return fX || (fX = Object.keys(LX).map((XX => LX[XX].name))), RX.addCallback(CX.instance[oX], aX.REPLACE, (() => {
                fX.forEach((RX => XX[RX] = CX.instance[RX]))
              }))
            }
          }, {
            get(XX, RX) {
              const fX = LX[LX[RX]];
              if (fX) {
                const XX = CX.instance?.[RX],
                  aX = fX => {
                    const aX = iX(CX.instance).listen(RX, ((XX, RX) => {
                      fX(XX, !1), aX?.()
                    }), !1);
                    void 0 !== XX?.[oX] && fX(XX, !0)
                  };
                return AX(fX.type, {
                  instance: void 0 !== XX?.[oX] && XX,
                  parentInstance: CX.instance,
                  onInstanceAvailable: aX
                })
              }
              return XX[RX]
            },
            has: (XX, RX) => void 0 !== LX[RX],
            set(XX, RX, CX) {
              throw new Error("not allowed")
            },
            deleteProperty(XX, RX) {
              throw new Error("not allowed")
            }
          })
        } {
          const XX = function(XX, CX, AX) {
              return AX && XX.forEach(((XX, RX) => CX(XX, RX))), RX.addCallback(XX[oX], aX.ADD, ((XX, RX) => {
                fX.set(CX, !0), nX = CX, CX(XX, RX), fX.delete(CX), nX = void 0
              }))
            },
            AX = function(XX, CX) {
              return RX.addCallback(XX[oX], aX.DELETE, CX)
            },
            iX = function(XX, CX) {
              return RX.addCallback(XX[oX], aX.REPLACE, CX)
            };
          return new Proxy({
            dJ: function(RX) {
              let aX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (CX.instance) return XX(CX.instance, RX, aX && !fX.has(nX));
              if (CX.onInstanceAvailable) {
                let AX = () => {};
                return CX.onInstanceAvailable(((CX, oX) => {
                  AX = XX(CX, RX, aX && oX && !fX.has(nX))
                })), () => AX()
              }
            },
            hU: function(XX) {
              if (CX.instance) return AX(CX.instance, XX);
              if (CX.onInstanceAvailable) {
                let RX = () => {};
                return CX.onInstanceAvailable((CX => {
                  RX = AX(CX, XX)
                })), () => RX()
              }
            },
            onChange: function(XX) {
              if (CX.instance) return iX(CX.instance, XX);
              if (CX.onInstanceAvailable) {
                let RX = () => {};
                return CX.onInstanceAvailable((CX => {
                  RX = iX(CX, XX)
                })), () => RX()
              }
            }
          }, {
            get(XX, RX) {
              if (!XX[RX]) throw new Error(`Can't access '${RX}' through callback proxy. access the instance directly.`);
              return XX[RX]
            },
            has: (XX, RX) => void 0 !== XX[RX],
            set(XX, RX, CX) {
              throw new Error("not allowed")
            },
            deleteProperty(XX, RX) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function iX(XX) {
        return AX(void 0, {
          instance: XX
        })
      }
      return XX.IU = function(XX) {
        const RX = new Set;
        for (let fX = 0, nX = XX.length; fX < nX; fX++) {
          const nX = XX[fX],
            AX = nX.refId,
            iX = nX.ref,
            LX = CX[AX];
          if (LX) {
            if ((nX.op & aX.DELETE) === aX.DELETE && Mf.isSchema(nX.previousValue)) {
              const XX = CX[nX.previousValue[oX]]?.[aX.DELETE];
              for (let RX = XX?.length - 1; RX >= 0; RX--) XX[RX]()
            }
            if (Mf.isSchema(iX)) {
              if (!RX.has(AX)) {
                const XX = LX?.[aX.REPLACE];
                for (let RX = XX?.length - 1; RX >= 0; RX--) XX[RX]()
              }
              if (LX.hasOwnProperty(nX.field)) {
                const XX = LX[nX.field];
                for (let RX = XX?.length - 1; RX >= 0; RX--) XX[RX](nX.value, nX.previousValue)
              }
            } else {
              if ((nX.op & aX.DELETE) === aX.DELETE) {
                if (void 0 !== nX.previousValue) {
                  const XX = LX[aX.DELETE];
                  for (let RX = XX?.length - 1; RX >= 0; RX--) XX[RX](nX.previousValue, nX.dynamicIndex ?? nX.field)
                }
                if ((nX.op & aX.ADD) === aX.ADD) {
                  const XX = LX[aX.ADD];
                  for (let RX = XX?.length - 1; RX >= 0; RX--) XX[RX](nX.value, nX.dynamicIndex ?? nX.field)
                }
              } else if ((nX.op & aX.ADD) === aX.ADD && nX.previousValue !== nX.value) {
                const XX = LX[aX.ADD];
                for (let RX = XX?.length - 1; RX >= 0; RX--) XX[RX](nX.value, nX.dynamicIndex ?? nX.field)
              }
              if (nX.value !== nX.previousValue && (void 0 !== nX.value || void 0 !== nX.previousValue)) {
                const XX = LX[aX.REPLACE];
                for (let RX = XX?.length - 1; RX >= 0; RX--) XX[RX](nX.value, nX.dynamicIndex ?? nX.field)
              }
            }
            RX.add(AX)
          }
        }
      }, iX
    }

    function Ca(XX, RX) {
      XX.IU = RX
    }
    Xa.encode = function(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const CX = XX.context,
        fX = new Xa,
        aX = new wf(fX),
        nX = CX.schemas.get(XX.state.constructor);
      nX > 0 && (fX.rootType = nX);
      const AX = new Set,
        oX = {},
        iX = XX => {
          if (void 0 === XX.extendsId || AX.has(XX.extendsId)) {
            AX.add(XX.id), fX.types.push(XX);
            const RX = oX[XX.id];
            void 0 !== RX && (delete oX[XX.id], RX.forEach((XX => iX(XX))))
          } else void 0 === oX[XX.extendsId] && (oX[XX.extendsId] = []), oX[XX.extendsId].push(XX)
        };
      CX.schemas.forEach(((XX, RX) => {
        const fX = new rf;
        fX.id = Number(XX);
        const aX = Object.getPrototypeOf(RX);
        aX !== Mf && (fX.extendsId = CX.schemas.get(aX));
        const nX = RX[Symbol.metadata];
        if (nX !== aX[Symbol.metadata]) {
          const XX = nX[JX] ?? -1;
          for (let RX = 0; RX <= XX; RX++) {
            const XX = nX[RX];
            if (void 0 === XX) continue;
            const aX = XX.name;
            if (!Object.prototype.hasOwnProperty.call(nX, aX)) continue;
            const AX = new tf;
            let oX;
            if (AX.name = aX, "string" === typeof XX.type) oX = XX.type;
            else if (kR(XX.type)) {
              const RX = XX.type.quantized;
              oX = "quantized";
              const CX = new Ef;
              CX.min = RX.min, CX.max = RX.max, CX.bits = RX.bits, CX.mode = RX.wrap ? 1 : 0, AX.quantized = CX
            } else {
              let RX;
              Mf.is(XX.type) ? (oX = "ref", RX = XX.type) : (oX = Object.keys(XX.type)[0], "string" === typeof XX.type[oX] ? AX.childPrimitive = XX.type[oX] : RX = XX.type[oX]), AX.referencedType = RX ? CX.getTypeId(RX) : -1
            }
            AX.type = oX, fX.fields.push(AX)
          }
        }
        iX(fX)
      }));
      for (const LX in oX) oX[LX].forEach((XX => fX.types.push(XX)));
      return aX.encodeAll(RX).slice(0, RX.offset)
    }, Xa.decode = function(XX, RX) {
      const CX = new Xa;
      new gf(CX).decode(XX, RX);
      const fX = new qR;
      CX.types.forEach((XX => {
        const RX = fX.get(XX.extendsId) ?? Mf,
          CX = class extends RX {};
        qR.register(CX), fX.add(CX, XX.id)
      }), {});
      CX.types.forEach((XX => {
        const RX = fX.get(XX.id),
          aX = sR.initialize(RX),
          nX = [];
        let AX = XX;
        do {
          nX.push(AX), AX = CX.types.find((XX => XX.id === AX.extendsId))
        } while (AX);
        let oX = 0;
        nX.reverse().forEach((XX => {
          ((XX, RX, CX) => {
            RX.fields.forEach(((RX, aX) => {
              const nX = CX + aX;
              if (void 0 !== RX.quantized) {
                const CX = RX.quantized;
                sR.addField(XX, nX, RX.name, {
                  quantized: yR({
                    min: CX.min,
                    max: CX.max,
                    bits: CX.bits,
                    mode: 1 === CX.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== RX.referencedType) {
                const CX = RX.type,
                  aX = fX.get(RX.referencedType) ?? RX.childPrimitive;
                "ref" === CX ? sR.addField(XX, nX, RX.name, aX) : sR.addField(XX, nX, RX.name, {
                  [CX]: aX
                })
              } else sR.addField(XX, nX, RX.name, RX.type)
            }))
          })(aX, XX, oX), oX += XX.fields.length
        }))
      }));
      const aX = new(fX.get(CX.rootType || 0));
      return new gf(aX, fX)
    }, Xa.makeEncodable = function(XX) {
      const RX = XX[Symbol.metadata];
      if (!RX) return XX;
      const CX = RX[JX];
      if (void 0 === CX) return XX;
      for (let fX = 0; fX <= CX; fX++) {
        const CX = RX[fX];
        CX && sR.defineField(XX, RX, fX, CX.name, CX.type)
      }
      return Object.prototype.hasOwnProperty.call(XX, WX) && delete XX[WX], XX
    };
    class fa {
      Zd;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(XX) {
        this.Zd = XX, this.Zd.IU = this.IU.bind(this)
      }
      get callbacks() {
        return this.Zd.root.callbacks
      }
      get state() {
        return this.Zd.state
      }
      addCallback(XX, RX, CX) {
        return this.Zd.root.addCallback(XX, RX, CX)
      }
      addCallbackOrWaitCollectionAvailable(XX, RX, CX, fX) {
        let nX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AX = () => {};
        const iX = () => AX(),
          LX = XX[RX];
        if (LX && void 0 !== LX[oX]) return nX = nX && !1 === this.isTriggering, CX === aX.ADD && nX && LX.forEach(((XX, RX) => {
          fX(XX, RX)
        })), this.addCallback(LX[oX], CX, fX);
        {
          let aX;
          return aX = this.addCallback(XX[oX], RX, ((XX, RX) => {
            null !== XX && void 0 !== XX && (aX(), AX = this.addCallback(XX[oX], CX, fX))
          })), AX = aX, iX
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(XX, RX, CX) {
        let fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        fX = fX && !1 === this.isTriggering;
        const aX = XX[RX];
        return fX && null !== aX && void 0 !== aX && CX(aX, void 0), this.addCallback(XX[oX], RX, CX)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const XX = arguments.length <= 0 ? void 0 : arguments[0],
            RX = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(XX[oX], aX.REPLACE, RX)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aX.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aX.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      dJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aX.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aX.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      hU() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], aX.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], aX.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(XX, RX, CX) {
        let fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const nX = XX.constructor[Symbol.metadata];
        CX || (CX = Object.keys(nX).filter((XX => !isNaN(Number(XX)))).map((XX => nX[XX].name)));
        const AX = () => {
          for (const fX of CX) {
            const CX = XX[fX];
            void 0 !== CX && (RX[fX] = CX)
          }
        };
        return fX && AX(), this.addCallback(XX[oX], aX.REPLACE, AX)
      }
      IU(XX) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let RX = 0, CX = XX.length; RX < CX; RX++) {
          const CX = XX[RX],
            fX = CX.refId,
            nX = CX.ref,
            AX = this.callbacks[fX];
          if (AX) {
            if ((CX.op & aX.DELETE) === aX.DELETE && Mf.isSchema(CX.previousValue)) {
              const XX = CX.previousValue[oX],
                RX = this.callbacks[XX]?.[aX.DELETE];
              if (RX)
                for (let CX = RX.length - 1; CX >= 0; CX--) try {
                  RX[CX]()
                } catch (oa) {
                  console.error(oa)
                }
            }
            if (Mf.isSchema(nX)) {
              if (!this.uniqueRefIds.has(fX)) {
                const XX = AX[aX.REPLACE];
                if (XX)
                  for (let RX = XX.length - 1; RX >= 0; RX--) try {
                    XX[RX]()
                  } catch (oa) {
                    console.error(oa)
                  }
              }
              const XX = AX[CX.field];
              if (XX)
                for (let RX = XX.length - 1; RX >= 0; RX--) try {
                  XX[RX](CX.value, CX.previousValue)
                } catch (oa) {
                  console.error(oa)
                }
            } else {
              const XX = CX.dynamicIndex ?? CX.field;
              if ((CX.op & aX.DELETE) === aX.DELETE) {
                if (void 0 !== CX.previousValue) {
                  const RX = AX[aX.DELETE];
                  if (RX)
                    for (let fX = RX.length - 1; fX >= 0; fX--) try {
                      RX[fX](CX.previousValue, XX)
                    } catch (oa) {
                      console.error(oa)
                    }
                }
                if ((CX.op & aX.ADD) === aX.ADD) {
                  const RX = AX[aX.ADD];
                  if (RX)
                    for (let fX = RX.length - 1; fX >= 0; fX--) try {
                      RX[fX](CX.value, XX)
                    } catch (oa) {
                      console.error(oa)
                    }
                }
              } else if ((CX.op & aX.ADD) === aX.ADD && CX.previousValue !== CX.value) {
                const RX = AX[aX.ADD];
                if (RX)
                  for (let fX = RX.length - 1; fX >= 0; fX--) try {
                    RX[fX](CX.value, XX)
                  } catch (oa) {
                    console.error(oa)
                  }
              }
              if (CX.value !== CX.previousValue) {
                const RX = AX[aX.REPLACE];
                if (RX)
                  for (let fX = RX.length - 1; fX >= 0; fX--) try {
                    RX[fX](XX, CX.value)
                  } catch (oa) {
                    console.error(oa)
                  }
              }
            }
            this.uniqueRefIds.add(fX)
          }
        }
        this.isTriggering = !1
      }
    }
    const aa = {
      get(XX) {
        if (XX instanceof gf) return new fa(XX);
        if ("Zd" in XX.lT) return new fa(XX.lT.Zd);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(XX) {
        if (XX instanceof gf) return Ra(XX);
        if ("Zd" in XX.lT) return Ra(XX.lT.Zd);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (XX, RX) => Ca(XX, RX)
    };
    class na {
      _free = [];
      _factory;
      _maxSize;
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = XX, this._maxSize = RX.maxSize ?? 1 / 0;
        const CX = RX.preallocate ?? 0;
        for (let fX = 0; fX < CX; fX++) this._free.push(XX())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(XX) {
        Mf.reset(XX), this._free.length < this._maxSize && this._free.push(XX)
      }
      get size() {
        return this._free.length
      }
    }

    function Aa(XX) {
      return new na((() => new XX), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    SR("map", {
      constructor: af
    }), SR("array", {
      constructor: Cf
    }), SR("set", {
      constructor: Af
    }), SR("collection", {
      constructor: nf
    })
  },
  10321: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      __addDisposableResource: () => kX,
      __assign: () => nX,
      __asyncDelegator: () => ZX,
      __asyncGenerator: () => WX,
      __asyncValues: () => JX,
      __await: () => zX,
      __awaiter: () => GX,
      __classPrivateFieldGet: () => FX,
      __classPrivateFieldIn: () => yX,
      __classPrivateFieldSet: () => xX,
      __createBinding: () => eX,
      __decorate: () => oX,
      __disposeResources: () => vX,
      __esDecorate: () => LX,
      __exportStar: () => bX,
      __extends: () => aX,
      __generator: () => NX,
      __importDefault: () => UX,
      __importStar: () => MX,
      __makeTemplateObject: () => pX,
      __metadata: () => PX,
      __param: () => iX,
      __propKey: () => dX,
      __read: () => TX,
      __rest: () => AX,
      __rewriteRelativeImportExtension: () => KX,
      __runInitializers: () => cX,
      __setFunctionName: () => hX,
      __spread: () => uX,
      __spreadArray: () => SX,
      __spreadArrays: () => jX,
      __values: () => QX,
      default: () => qX
    });
    var fX = function(XX, RX) {
      return fX = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(XX, RX) {
        XX.__proto__ = RX
      } || function(XX, RX) {
        for (var CX in RX) Object.prototype.hasOwnProperty.call(RX, CX) && (XX[CX] = RX[CX])
      }, fX(XX, RX)
    };

    function aX(XX, RX) {
      if ("function" !== typeof RX && null !== RX) throw new TypeError("Class extends value " + String(RX) + " is not a constructor or null");

      function CX() {
        this.constructor = XX
      }
      fX(XX, RX), XX.prototype = null === RX ? Object.create(RX) : (CX.prototype = RX.prototype, new CX)
    }
    var nX = function() {
      return nX = Object.assign || function(XX) {
        for (var RX, CX = 1, fX = arguments.length; CX < fX; CX++)
          for (var aX in RX = arguments[CX]) Object.prototype.hasOwnProperty.call(RX, aX) && (XX[aX] = RX[aX]);
        return XX
      }, nX.apply(this, arguments)
    };

    function AX(XX, RX) {
      var CX = {};
      for (var fX in XX) Object.prototype.hasOwnProperty.call(XX, fX) && RX.indexOf(fX) < 0 && (CX[fX] = XX[fX]);
      if (null != XX && "function" === typeof Object.getOwnPropertySymbols) {
        var aX = 0;
        for (fX = Object.getOwnPropertySymbols(XX); aX < fX.length; aX++) RX.indexOf(fX[aX]) < 0 && Object.prototype.propertyIsEnumerable.call(XX, fX[aX]) && (CX[fX[aX]] = XX[fX[aX]])
      }
      return CX
    }

    function oX(XX, RX, CX, fX) {
      var aX, nX = arguments.length,
        AX = nX < 3 ? RX : null === fX ? fX = Object.getOwnPropertyDescriptor(RX, CX) : fX;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) AX = Reflect.decorate(XX, RX, CX, fX);
      else
        for (var oX = XX.length - 1; oX >= 0; oX--)(aX = XX[oX]) && (AX = (nX < 3 ? aX(AX) : nX > 3 ? aX(RX, CX, AX) : aX(RX, CX)) || AX);
      return nX > 3 && AX && Object.defineProperty(RX, CX, AX), AX
    }

    function iX(XX, RX) {
      return function(CX, fX) {
        RX(CX, fX, XX)
      }
    }

    function LX(XX, RX, CX, fX, aX, nX) {
      function AX(XX) {
        if (void 0 !== XX && "function" !== typeof XX) throw new TypeError("Function expected");
        return XX
      }
      for (var oX, iX = fX.kind, LX = "getter" === iX ? "get" : "setter" === iX ? "set" : "value", cX = !RX && XX ? fX.static ? XX : XX.prototype : null, dX = RX || (cX ? Object.getOwnPropertyDescriptor(cX, fX.name) : {}), hX = !1, PX = CX.length - 1; PX >= 0; PX--) {
        var GX = {};
        for (var NX in fX) GX[NX] = "access" === NX ? {} : fX[NX];
        for (var NX in fX.access) GX.access[NX] = fX.access[NX];
        GX.addInitializer = function(XX) {
          if (hX) throw new TypeError("Cannot add initializers after decoration has completed");
          nX.push(AX(XX || null))
        };
        var eX = (0, CX[PX])("accessor" === iX ? {
          get: dX.get,
          set: dX.set
        } : dX[LX], GX);
        if ("accessor" === iX) {
          if (void 0 === eX) continue;
          if (null === eX || "object" !== typeof eX) throw new TypeError("Object expected");
          (oX = AX(eX.get)) && (dX.get = oX), (oX = AX(eX.set)) && (dX.set = oX), (oX = AX(eX.init)) && aX.unshift(oX)
        } else(oX = AX(eX)) && ("field" === iX ? aX.unshift(oX) : dX[LX] = oX)
      }
      cX && Object.defineProperty(cX, fX.name, dX), hX = !0
    }

    function cX(XX, RX, CX) {
      for (var fX = arguments.length > 2, aX = 0; aX < RX.length; aX++) CX = fX ? RX[aX].call(XX, CX) : RX[aX].call(XX);
      return fX ? CX : void 0
    }

    function dX(XX) {
      return "symbol" === typeof XX ? XX : "".concat(XX)
    }

    function hX(XX, RX, CX) {
      return "symbol" === typeof RX && (RX = RX.description ? "[".concat(RX.description, "]") : ""), Object.defineProperty(XX, "name", {
        configurable: !0,
        value: CX ? "".concat(CX, " ", RX) : RX
      })
    }

    function PX(XX, RX) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(XX, RX)
    }

    function GX(XX, RX, CX, fX) {
      return new(CX || (CX = Promise))((function(aX, nX) {
        function AX(XX) {
          try {
            iX(fX.next(XX))
          } catch (RX) {
            nX(RX)
          }
        }

        function oX(XX) {
          try {
            iX(fX.throw(XX))
          } catch (RX) {
            nX(RX)
          }
        }

        function iX(XX) {
          var RX;
          XX.done ? aX(XX.value) : (RX = XX.value, RX instanceof CX ? RX : new CX((function(XX) {
            XX(RX)
          }))).then(AX, oX)
        }
        iX((fX = fX.apply(XX, RX || [])).next())
      }))
    }

    function NX(XX, RX) {
      var CX, fX, aX, nX = {
          label: 0,
          sent: function() {
            if (1 & aX[0]) throw aX[1];
            return aX[1]
          },
          trys: [],
          ops: []
        },
        AX = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return AX.next = oX(0), AX.throw = oX(1), AX.return = oX(2), "function" === typeof Symbol && (AX[Symbol.iterator] = function() {
        return this
      }), AX;

      function oX(oX) {
        return function(iX) {
          return function(oX) {
            if (CX) throw new TypeError("Generator is already executing.");
            for (; AX && (AX = 0, oX[0] && (nX = 0)), nX;) try {
              if (CX = 1, fX && (aX = 2 & oX[0] ? fX.return : oX[0] ? fX.throw || ((aX = fX.return) && aX.call(fX), 0) : fX.next) && !(aX = aX.call(fX, oX[1])).done) return aX;
              switch (fX = 0, aX && (oX = [2 & oX[0], aX.value]), oX[0]) {
                case 0:
                case 1:
                  aX = oX;
                  break;
                case 4:
                  return nX.label++, {
                    value: oX[1],
                    done: !1
                  };
                case 5:
                  nX.label++, fX = oX[1], oX = [0];
                  continue;
                case 7:
                  oX = nX.ops.pop(), nX.trys.pop();
                  continue;
                default:
                  if (!(aX = (aX = nX.trys).length > 0 && aX[aX.length - 1]) && (6 === oX[0] || 2 === oX[0])) {
                    nX = 0;
                    continue
                  }
                  if (3 === oX[0] && (!aX || oX[1] > aX[0] && oX[1] < aX[3])) {
                    nX.label = oX[1];
                    break
                  }
                  if (6 === oX[0] && nX.label < aX[1]) {
                    nX.label = aX[1], aX = oX;
                    break
                  }
                  if (aX && nX.label < aX[2]) {
                    nX.label = aX[2], nX.ops.push(oX);
                    break
                  }
                  aX[2] && nX.ops.pop(), nX.trys.pop();
                  continue
              }
              oX = RX.call(XX, nX)
            } catch (iX) {
              oX = [6, iX], fX = 0
            } finally {
              CX = aX = 0
            }
            if (5 & oX[0]) throw oX[1];
            return {
              value: oX[0] ? oX[1] : void 0,
              done: !0
            }
          }([oX, iX])
        }
      }
    }
    var eX = Object.create ? function(XX, RX, CX, fX) {
      void 0 === fX && (fX = CX);
      var aX = Object.getOwnPropertyDescriptor(RX, CX);
      aX && !("get" in aX ? !RX.__esModule : aX.writable || aX.configurable) || (aX = {
        enumerable: !0,
        get: function() {
          return RX[CX]
        }
      }), Object.defineProperty(XX, fX, aX)
    } : function(XX, RX, CX, fX) {
      void 0 === fX && (fX = CX), XX[fX] = RX[CX]
    };

    function bX(XX, RX) {
      for (var CX in XX) "default" === CX || Object.prototype.hasOwnProperty.call(RX, CX) || eX(RX, XX, CX)
    }

    function QX(XX) {
      var RX = "function" === typeof Symbol && Symbol.iterator,
        CX = RX && XX[RX],
        fX = 0;
      if (CX) return CX.call(XX);
      if (XX && "number" === typeof XX.length) return {
        next: function() {
          return XX && fX >= XX.length && (XX = void 0), {
            value: XX && XX[fX++],
            done: !XX
          }
        }
      };
      throw new TypeError(RX ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function TX(XX, RX) {
      var CX = "function" === typeof Symbol && XX[Symbol.iterator];
      if (!CX) return XX;
      var fX, aX, nX = CX.call(XX),
        AX = [];
      try {
        for (;
          (void 0 === RX || RX-- > 0) && !(fX = nX.next()).done;) AX.push(fX.value)
      } catch (oX) {
        aX = {
          error: oX
        }
      } finally {
        try {
          fX && !fX.done && (CX = nX.return) && CX.call(nX)
        } finally {
          if (aX) throw aX.error
        }
      }
      return AX
    }

    function uX() {
      for (var XX = [], RX = 0; RX < arguments.length; RX++) XX = XX.concat(TX(arguments[RX]));
      return XX
    }

    function jX() {
      for (var XX = 0, RX = 0, CX = arguments.length; RX < CX; RX++) XX += arguments[RX].length;
      var fX = Array(XX),
        aX = 0;
      for (RX = 0; RX < CX; RX++)
        for (var nX = arguments[RX], AX = 0, oX = nX.length; AX < oX; AX++, aX++) fX[aX] = nX[AX];
      return fX
    }

    function SX(XX, RX, CX) {
      if (CX || 2 === arguments.length)
        for (var fX, aX = 0, nX = RX.length; aX < nX; aX++) !fX && aX in RX || (fX || (fX = Array.prototype.slice.call(RX, 0, aX)), fX[aX] = RX[aX]);
      return XX.concat(fX || Array.prototype.slice.call(RX))
    }

    function zX(XX) {
      return this instanceof zX ? (this.v = XX, this) : new zX(XX)
    }

    function WX(XX, RX, CX) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var fX, aX = CX.apply(XX, RX || []),
        nX = [];
      return fX = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), AX("next"), AX("throw"), AX("return", (function(XX) {
        return function(RX) {
          return Promise.resolve(RX).then(XX, LX)
        }
      })), fX[Symbol.asyncIterator] = function() {
        return this
      }, fX;

      function AX(XX, RX) {
        aX[XX] && (fX[XX] = function(RX) {
          return new Promise((function(CX, fX) {
            nX.push([XX, RX, CX, fX]) > 1 || oX(XX, RX)
          }))
        }, RX && (fX[XX] = RX(fX[XX])))
      }

      function oX(XX, RX) {
        try {
          (CX = aX[XX](RX)).value instanceof zX ? Promise.resolve(CX.value.v).then(iX, LX) : cX(nX[0][2], CX)
        } catch (fX) {
          cX(nX[0][3], fX)
        }
        var CX
      }

      function iX(XX) {
        oX("next", XX)
      }

      function LX(XX) {
        oX("throw", XX)
      }

      function cX(XX, RX) {
        XX(RX), nX.shift(), nX.length && oX(nX[0][0], nX[0][1])
      }
    }

    function ZX(XX) {
      var RX, CX;
      return RX = {}, fX("next"), fX("throw", (function(XX) {
        throw XX
      })), fX("return"), RX[Symbol.iterator] = function() {
        return this
      }, RX;

      function fX(fX, aX) {
        RX[fX] = XX[fX] ? function(RX) {
          return (CX = !CX) ? {
            value: zX(XX[fX](RX)),
            done: !1
          } : aX ? aX(RX) : RX
        } : aX
      }
    }

    function JX(XX) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var RX, CX = XX[Symbol.asyncIterator];
      return CX ? CX.call(XX) : (XX = QX(XX), RX = {}, fX("next"), fX("throw"), fX("return"), RX[Symbol.asyncIterator] = function() {
        return this
      }, RX);

      function fX(CX) {
        RX[CX] = XX[CX] && function(RX) {
          return new Promise((function(fX, aX) {
            (function(XX, RX, CX, fX) {
              Promise.resolve(fX).then((function(RX) {
                XX({
                  value: RX,
                  done: CX
                })
              }), RX)
            })(fX, aX, (RX = XX[CX](RX)).done, RX.value)
          }))
        }
      }
    }

    function pX(XX, RX) {
      return Object.defineProperty ? Object.defineProperty(XX, "raw", {
        value: RX
      }) : XX.raw = RX, XX
    }
    var BX = Object.create ? function(XX, RX) {
        Object.defineProperty(XX, "default", {
          enumerable: !0,
          value: RX
        })
      } : function(XX, RX) {
        XX.default = RX
      },
      VX = function(XX) {
        return VX = Object.getOwnPropertyNames || function(XX) {
          var RX = [];
          for (var CX in XX) Object.prototype.hasOwnProperty.call(XX, CX) && (RX[RX.length] = CX);
          return RX
        }, VX(XX)
      };

    function MX(XX) {
      if (XX && XX.__esModule) return XX;
      var RX = {};
      if (null != XX)
        for (var CX = VX(XX), fX = 0; fX < CX.length; fX++) "default" !== CX[fX] && eX(RX, XX, CX[fX]);
      return BX(RX, XX), RX
    }

    function UX(XX) {
      return XX && XX.__esModule ? XX : {
        default: XX
      }
    }

    function FX(XX, RX, CX, fX) {
      if ("a" === CX && !fX) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof RX ? XX !== RX || !fX : !RX.has(XX)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === CX ? fX : "a" === CX ? fX.call(XX) : fX ? fX.value : RX.get(XX)
    }

    function xX(XX, RX, CX, fX, aX) {
      if ("m" === fX) throw new TypeError("Private method is not writable");
      if ("a" === fX && !aX) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof RX ? XX !== RX || !aX : !RX.has(XX)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === fX ? aX.call(XX, CX) : aX ? aX.value = CX : RX.set(XX, CX), CX
    }

    function yX(XX, RX) {
      if (null === RX || "object" !== typeof RX && "function" !== typeof RX) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof XX ? RX === XX : XX.has(RX)
    }

    function kX(XX, RX, CX) {
      if (null !== RX && void 0 !== RX) {
        if ("object" !== typeof RX && "function" !== typeof RX) throw new TypeError("Object expected.");
        var fX, aX;
        if (CX) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          fX = RX[Symbol.asyncDispose]
        }
        if (void 0 === fX) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          fX = RX[Symbol.dispose], CX && (aX = fX)
        }
        if ("function" !== typeof fX) throw new TypeError("Object not disposable.");
        aX && (fX = function() {
          try {
            aX.call(this)
          } catch (XX) {
            return Promise.reject(XX)
          }
        }), XX.stack.push({
          value: RX,
          dispose: fX,
          async: CX
        })
      } else CX && XX.stack.push({
        async: !0
      });
      return RX
    }
    var mX = "function" === typeof SuppressedError ? SuppressedError : function(XX, RX, CX) {
      var fX = new Error(CX);
      return fX.name = "SuppressedError", fX.error = XX, fX.suppressed = RX, fX
    };

    function vX(XX) {
      function RX(RX) {
        XX.error = XX.hasError ? new mX(RX, XX.error, "An error was suppressed during disposal.") : RX, XX.hasError = !0
      }
      var CX, fX = 0;
      return function aX() {
        for (; CX = XX.stack.pop();) try {
          if (!CX.async && 1 === fX) return fX = 0, XX.stack.push(CX), Promise.resolve().then(aX);
          if (CX.dispose) {
            var nX = CX.dispose.call(CX.value);
            if (CX.async) return fX |= 2, Promise.resolve(nX).then(aX, (function(XX) {
              return RX(XX), aX()
            }))
          } else fX |= 1
        } catch (AX) {
          RX(AX)
        }
        if (1 === fX) return XX.hasError ? Promise.reject(XX.error) : Promise.resolve();
        if (XX.hasError) throw XX.error
      }()
    }

    function KX(XX, RX) {
      return "string" === typeof XX && /^\.\.?\//.test(XX) ? XX.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(XX, CX, fX, aX, nX) {
        return CX ? RX ? ".jsx" : ".js" : !fX || aX && nX ? fX + aX + "." + nX.toLowerCase() + "js" : XX
      })) : XX
    }
    const qX = {
      __extends: aX,
      __assign: nX,
      __rest: AX,
      __decorate: oX,
      __param: iX,
      __esDecorate: LX,
      __runInitializers: cX,
      __propKey: dX,
      __setFunctionName: hX,
      __metadata: PX,
      __awaiter: GX,
      __generator: NX,
      __createBinding: eX,
      __exportStar: bX,
      __values: QX,
      __read: TX,
      __spread: uX,
      __spreadArrays: jX,
      __spreadArray: SX,
      __await: zX,
      __asyncGenerator: WX,
      __asyncDelegator: ZX,
      __asyncValues: JX,
      __makeTemplateObject: pX,
      __importStar: MX,
      __importDefault: UX,
      __classPrivateFieldGet: FX,
      __classPrivateFieldSet: xX,
      __classPrivateFieldIn: yX,
      __addDisposableResource: kX,
      __disposeResources: vX,
      __rewriteRelativeImportExtension: KX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);