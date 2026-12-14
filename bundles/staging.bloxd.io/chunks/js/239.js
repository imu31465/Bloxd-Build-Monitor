export const id = 239;
export const ids = [239];
export const modules = {
  12494: (YY, QY) => {
    QY.discordURLBuilder = function(YY) {
      var QY;
      const bY = (null === (QY = null === window || void 0 === window ? void 0 : window.location) || void 0 === QY ? void 0 : QY.hostname) || "localhost",
        lY = YY.hostname.split("."),
        HY = !YY.hostname.includes("trycloudflare.com") && !YY.hostname.includes("discordsays.com") && lY.length > 2 ? `/${lY[0]}` : "";
      return YY.pathname.startsWith("/.proxy") ? `${YY.protocol}//${bY}${HY}${YY.pathname}${YY.search}` : `${YY.protocol}//${bY}/.proxy/colyseus${HY}${YY.pathname}${YY.search}`
    }
  },
  12478: (YY, QY, bY) => {
    var lY, HY, vY, qY, BY = bY(12404),
      VY = bY(12487),
      yY = bY(12445);
    lY = new WeakMap, HY = new WeakMap, vY = new WeakMap, qY = new WeakMap, QY.Auth = class {
      constructor(YY) {
        this.http = YY, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, lY.set(this, !1), HY.set(this, void 0), vY.set(this, void 0), qY.set(this, yY.createNanoEvents()), VY.getItem(this.settings.key, (YY => this.token = YY))
      }
      set token(YY) {
        this.http.authToken = YY
      }
      get token() {
        return this.http.authToken
      }
      onChange(YY) {
        const QY = BY.__classPrivateFieldGet(this, qY, "f").on("change", YY);
        return BY.__classPrivateFieldGet(this, lY, "f") || BY.__classPrivateFieldSet(this, HY, new Promise(((YY, QY) => {
          this.getUserData().then((YY => {
            this.emitChange(Object.assign(Object.assign({}, YY), {
              token: this.token
            }))
          })).catch((YY => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            YY()
          }))
        })), "f"), BY.__classPrivateFieldSet(this, lY, !0, "f"), QY
      }
      getUserData() {
        return BY.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(YY, QY, bY) {
        return BY.__awaiter(this, void 0, void 0, (function*() {
          const lY = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: YY,
              password: QY,
              options: bY
            }
          })).data;
          return this.emitChange(lY), lY
        }))
      }
      signInWithEmailAndPassword(YY, QY) {
        return BY.__awaiter(this, void 0, void 0, (function*() {
          const bY = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: YY,
              password: QY
            }
          })).data;
          return this.emitChange(bY), bY
        }))
      }
      signInAnonymously(YY) {
        return BY.__awaiter(this, void 0, void 0, (function*() {
          const QY = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: YY
            }
          })).data;
          return this.emitChange(QY), QY
        }))
      }
      sendPasswordResetEmail(YY) {
        return BY.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: YY
            }
          })).data
        }))
      }
      signInWithProvider(YY) {
        return BY.__awaiter(this, arguments, void 0, (function*(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((bY, lY) => {
            const HY = QY.width || 480,
              qY = QY.height || 768,
              VY = this.token ? `?token=${this.token}` : "",
              yY = `Login with ${YY[0].toUpperCase()+YY.substring(1)}`,
              pY = this.http.client.getHttpEndpoint(`${QY.prefix||`${this.settings.path}/provider`}/${YY}${VY}`),
              ZY = screen.width / 2 - HY / 2,
              fY = screen.height / 2 - qY / 2;
            BY.__classPrivateFieldSet(this, vY, window.open(pY, yY, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + HY + ", height=" + qY + ", top=" + fY + ", left=" + ZY), "f");
            const CY = YY => {
                void 0 === YY.data.user && void 0 === YY.data.token || (clearInterval(oY), BY.__classPrivateFieldGet(this, vY, "f").close(), BY.__classPrivateFieldSet(this, vY, void 0, "f"), window.removeEventListener("message", CY), void 0 !== YY.data.error ? lY(YY.data.error) : (bY(YY.data), this.emitChange(YY.data)))
              },
              oY = setInterval((() => {
                BY.__classPrivateFieldGet(this, vY, "f") && !BY.__classPrivateFieldGet(this, vY, "f").closed || (BY.__classPrivateFieldSet(this, vY, void 0, "f"), lY("iQ"), window.removeEventListener("message", CY))
              }), 200);
            window.addEventListener("message", CY)
          }))
        }))
      }
      signOut() {
        return BY.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(YY) {
        void 0 !== YY.token && (this.token = YY.token, null === YY.token ? VY.removeItem(this.settings.key) : VY.setItem(this.settings.key, YY.token)), BY.__classPrivateFieldGet(this, qY, "f").emit("change", YY)
      }
    }
  },
  12401: (YY, QY, bY) => {
    var lY, HY = bY(12404),
      vY = bY(12408),
      qY = bY(12413),
      BY = bY(12469),
      VY = bY(12478),
      yY = bY(12494);
    class pY extends Error {
      constructor(YY, QY) {
        super(YY), this.code = QY, this.name = "MatchMakeError", Object.setPrototypeOf(this, pY.prototype)
      }
    }
    const ZY = "undefined" !== typeof window && "undefined" !== typeof(null === (lY = null === window || void 0 === window ? void 0 : window.location) || void 0 === lY ? void 0 : lY.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class fY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZY,
          QY = arguments.length > 1 ? arguments[1] : void 0;
        var bY, lY;
        if ("string" === typeof YY) {
          const QY = YY.startsWith("/") ? new URL(YY, ZY) : new URL(YY),
            bY = "https:" === QY.protocol || "wss:" === QY.protocol,
            lY = Number(QY.port || (bY ? 443 : 80));
          this.settings = {
            hostname: QY.hostname,
            pathname: QY.pathname,
            port: lY,
            secure: bY,
            searchParams: QY.searchParams.toString() || void 0
          }
        } else void 0 === YY.port && (YY.port = YY.secure ? 443 : 80), void 0 === YY.pathname && (YY.pathname = ""), this.settings = YY;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new BY.HTTP(this, (null === QY || void 0 === QY ? void 0 : QY.headers) || {}), this.auth = new VY.Auth(this.http), this.urlBuilder = null === QY || void 0 === QY ? void 0 : QY.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (lY = null === (bY = null === window || void 0 === window ? void 0 : window.location) || void 0 === bY ? void 0 : bY.hostname) || void 0 === lY ? void 0 : lY.includes("discordsays.com")) && (this.urlBuilder = yY.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(YY) {
        return HY.__awaiter(this, arguments, void 0, (function*(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bY = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", YY, QY, bY)
        }))
      }
      create(YY) {
        return HY.__awaiter(this, arguments, void 0, (function*(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bY = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", YY, QY, bY)
        }))
      }
      join(YY) {
        return HY.__awaiter(this, arguments, void 0, (function*(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bY = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", YY, QY, bY)
        }))
      }
      joinById(YY) {
        return HY.__awaiter(this, arguments, void 0, (function*(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bY = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", YY, QY, bY)
        }))
      }
      reconnect(YY, QY) {
        return HY.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof YY && "string" === typeof QY) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [bY, lY] = YY.split(":");
          if (!bY || !lY) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", bY, {
            reconnectionToken: lY
          }, QY)
        }))
      }
      consumeSeatReservation(YY, QY, bY) {
        return HY.__awaiter(this, void 0, void 0, (function*() {
          const lY = this.createRoom(YY.room.name, QY);
          lY.roomId = YY.room.roomId, lY.sessionId = YY.sessionId;
          const qY = {
            sessionId: lY.sessionId
          };
          YY.reconnectionToken && (qY.reconnectionToken = YY.reconnectionToken);
          const BY = bY || lY;
          return lY.connect(this.buildEndpoint(YY.room, qY, YY.protocol), YY.devMode && (() => HY.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${lY.roomId}'...`);
            let bY = 0;
            const vY = () => HY.__awaiter(this, void 0, void 0, (function*() {
              bY++;
              try {
                yield this.consumeSeatReservation(YY, QY, BY), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${lY.roomId}'`)
              } catch (HY) {
                bY < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${bY} out of 8)`), setTimeout(vY, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(vY, 2e3)
          }))), BY, YY, this.http.headers), new Promise(((YY, QY) => {
            const bY = (YY, bY) => QY(new vY.ServerError(YY, bY));
            BY.onError.once(bY), BY.onJoin.once((() => {
              BY.onError.remove(bY), setTimeout((() => {
                try {
                  const YY = [248, 231, 238, 152, 242, 25, 102, 32, 117, 153, 68, 122, 209, 26, 46, 234, 47, 204, 186, 247];
                  YY && BY.rG(128, new Uint8Array(YY))
                } catch {}
              }), 3e3), YY(BY)
            }))
          }))
        }))
      }
      createMatchMakeRequest(YY, QY) {
        return HY.__awaiter(this, arguments, void 0, (function*(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            lY = arguments.length > 3 ? arguments[3] : void 0,
            HY = arguments.length > 4 ? arguments[4] : void 0;
          const vY = (yield this.http.post(`matchmake/${YY}/${QY}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(bY)
          })).data;
          if (vY.error) throw new pY(vY.error, vY.code);
          return "reconnect" === YY && (vY.reconnectionToken = bY.reconnectionToken), yield this.consumeSeatReservation(vY, lY, HY)
        }))
      }
      createRoom(YY, QY) {
        return new qY.Rf(YY, QY)
      }
      buildEndpoint(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          lY = this.settings.searchParams || "";
        this.http.authToken && (QY._authToken = this.http.authToken);
        for (const qY in QY) QY.hasOwnProperty(qY) && (lY += (lY ? "&" : "") + `${qY}=${QY[qY]}`);
        "h3" === bY && (bY = "http");
        let HY = this.settings.secure ? `${bY}s://` : `${bY}://`;
        YY.publicAddress ? HY += `${YY.publicAddress}` : HY += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const vY = `${HY}/${YY.processId}/${YY.roomId}?${lY}`;
        return this.urlBuilder ? this.urlBuilder(new URL(vY)) : vY
      }
      getHttpEndpoint() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const QY = YY.startsWith("/") ? YY : `/${YY}`;
        let bY = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${QY}`;
        return this.settings.searchParams && (bY += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(bY)) : bY
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    fY.VERSION = "0.16.22", QY.Client = fY, QY.MatchMakeError = pY
  },
  12416: (YY, QY, bY) => {
    var lY = bY(12419),
      HY = bY(12426);
    QY.Connection = class {
      constructor(YY) {
        if (this.events = {}, "h3" === YY) this.transport = new lY.H3TransportTransport(this.events);
        else this.transport = new HY.WebSocketTransport(this.events)
      }
      connect(YY, QY) {
        this.transport.connect.call(this.transport, YY, QY)
      }
      send(YY) {
        this.transport.send(YY)
      }
      sendUnreliable(YY) {
        this.transport.sendUnreliable(YY)
      }
      close(YY, QY) {
        this.transport.close(YY, QY)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12469: (YY, QY, bY) => {
    var lY = bY(12408);

    function HY(YY) {
      var QY = Object.create(null);
      return YY && Object.keys(YY).forEach((function(bY) {
        if ("default" !== bY) {
          var lY = Object.getOwnPropertyDescriptor(YY, bY);
          Object.defineProperty(QY, bY, lY.get ? lY : {
            enumerable: !0,
            get: function() {
              return YY[bY]
            }
          })
        }
      })), QY.default = YY, Object.freeze(QY)
    }
    var vY = HY(bY(12474));
    QY.HTTP = class {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = YY, this.headers = QY
      }
      get(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", YY, QY)
      }
      post(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", YY, QY)
      }
      del(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", YY, QY)
      }
      put(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", YY, QY)
      }
      request(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return vY[YY](this.client.getHttpEndpoint(QY), this.getOptions(bY)).catch((YY => {
          var QY;
          if (YY.aborted) throw new lY.AbortError("Request aborted");
          const bY = YY.statusCode,
            HY = (null === (QY = YY.data) || void 0 === QY ? void 0 : QY.error) || YY.statusMessage || YY.message;
          if (!bY && !HY) throw YY;
          throw new lY.ServerError(bY, HY)
        }))
      }
      getOptions(YY) {
        return YY.headers = Object.assign({}, this.headers, YY.headers), this.authToken && (YY.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (YY.withCredentials = !0), YY
      }
    }
  },
  12430: (YY, QY) => {
    var bY, lY;
    QY.Protocol = void 0, (bY = QY.Protocol || (QY.Protocol = {}))[bY.HANDSHAKE = 9] = "HANDSHAKE", bY[bY.JOIN_ROOM = 10] = "JOIN_ROOM", bY[bY.ERROR = 11] = "ERROR", bY[bY.LEAVE_ROOM = 12] = "LEAVE_ROOM", bY[bY.ROOM_DATA = 13] = "ROOM_DATA", bY[bY.ROOM_STATE = 14] = "ROOM_STATE", bY[bY.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", bY[bY.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", bY[bY.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", QY.ErrorCode = void 0, (lY = QY.ErrorCode || (QY.ErrorCode = {}))[lY.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", lY[lY.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", lY[lY.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", lY[lY.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", lY[lY.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", lY[lY.AUTH_FAILED = 4215] = "AUTH_FAILED", lY[lY.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  12413: (YY, QY, bY) => {
    var lY = bY(12416),
      HY = bY(12430),
      vY = bY(12436),
      qY = bY(12445),
      BY = bY(12449),
      VY = bY(12423),
      yY = bY(12454),
      pY = bY(12408),
      ZY = bY(12462);
    class fY {
      constructor(YY, QY) {
        this.onStateChange = BY.createSignal(), this.onError = BY.createSignal(), this.dD = BY.createSignal(), this.onJoin = BY.createSignal(), this.hasJoined = !1, this.onMessageHandlers = qY.createNanoEvents(), this.roomId = null, this.name = YY, this.packr = new ZY.Packr, this.packr.encode(void 0), QY && (this.lK = new(vY.getSerializer("schema")), this.rootSchema = QY, this.lK.state = new QY), this.onError(((YY, QY) => {
          var bY;
          return null === (bY = console.warn) || void 0 === bY ? void 0 : bY.call(console, `colyseus.js - onError => (${YY}) ${QY}`)
        })), this.dD((() => this.RZ()))
      }
      connect(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          HY = arguments.length > 3 ? arguments[3] : void 0,
          vY = arguments.length > 4 ? arguments[4] : void 0;
        const qY = new lY.Connection(HY.protocol);
        if (bY.connection = qY, qY.events.onmessage = fY.prototype.onMessageCallback.bind(bY), qY.events.onclose = function(YY) {
            var lY;
            if (!bY.hasJoined) return null === (lY = console.warn) || void 0 === lY || lY.call(console, `Room connection was closed unexpectedly (${YY.code}): ${YY.reason}`), void bY.onError.invoke(YY.code, YY.reason);
            YY.code === pY.CloseCode.DEVMODE_RESTART && QY ? QY() : (bY.dD.invoke(YY.code, YY.reason), bY.destroy())
          }, qY.events.onerror = function(YY) {
            var QY;
            null === (QY = console.warn) || void 0 === QY || QY.call(console, `Room, onError (${YY.code}): ${YY.reason}`), bY.onError.invoke(YY.code, YY.reason)
          }, "h3" === HY.protocol) {
          const QY = new URL(YY);
          qY.connect(QY.origin, HY)
        } else qY.connect(YY, vY)
      }
      leave() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((QY => {
          this.dD((YY => QY(YY))), this.connection ? YY ? (this.packr.buffer[0] = HY.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.dD.invoke(pY.CloseCode.CONSENTED)
        }))
      }
      XZ(YY, QY) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(YY), QY)
      }
      send(YY, QY) {
        const bY = {
          offset: 1
        };
        this.packr.buffer[0] = HY.Protocol.ROOM_DATA, "string" === typeof YY ? VY.encode.string(this.packr.buffer, YY, bY) : VY.encode.number(this.packr.buffer, YY, bY), this.packr.position = 0;
        const lY = void 0 !== QY ? this.packr.pack(QY, 2048 + bY.offset) : this.packr.buffer.subarray(0, bY.offset);
        this.connection.send(lY)
      }
      sendUnreliable(YY, QY) {
        const bY = {
          offset: 1
        };
        this.packr.buffer[0] = HY.Protocol.ROOM_DATA, "string" === typeof YY ? VY.encode.string(this.packr.buffer, YY, bY) : VY.encode.number(this.packr.buffer, YY, bY), this.packr.position = 0;
        const lY = void 0 !== QY ? this.packr.pack(QY, 2048 + bY.offset) : this.packr.buffer.subarray(0, bY.offset);
        this.connection.sendUnreliable(lY)
      }
      rG(YY, QY) {
        const bY = {
          offset: 1
        };
        if (this.packr.buffer[0] = HY.Protocol.ROOM_DATA_BYTES, "string" === typeof YY ? VY.encode.string(this.packr.buffer, YY, bY) : VY.encode.number(this.packr.buffer, YY, bY), QY.byteLength + bY.offset > this.packr.buffer.byteLength) {
          const YY = new Uint8Array(bY.offset + QY.byteLength);
          YY.set(this.packr.buffer), this.packr.useBuffer(YY)
        }
        this.packr.buffer.set(QY, bY.offset), this.connection.send(this.packr.buffer.subarray(0, bY.offset + QY.byteLength))
      }
      get state() {
        return this.lK.getState()
      }
      RZ() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.dD.clear(), this.onMessageHandlers.events = {}, this.lK instanceof yY.xI && (this.lK.vZ.root.callbacks = {})
      }
      onMessageCallback(YY) {
        const QY = new Uint8Array(YY.data),
          bY = {
            offset: 1
          },
          lY = QY[0];
        if (lY === HY.Protocol.JOIN_ROOM) {
          const YY = VY.decode.utf8Read(QY, bY, QY[bY.offset++]);
          if (this.serializerId = VY.decode.utf8Read(QY, bY, QY[bY.offset++]), !this.lK) {
            const YY = vY.getSerializer(this.serializerId);
            this.lK = new YY
          }
          QY.byteLength > bY.offset && this.lK.handshake && this.lK.handshake(QY, bY), this.reconnectionToken = `${this.roomId}:${YY}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = HY.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (lY === HY.Protocol.ERROR) {
          const YY = VY.decode.number(QY, bY),
            lY = VY.decode.string(QY, bY);
          this.onError.invoke(YY, lY)
        } else if (lY === HY.Protocol.LEAVE_ROOM) this.leave();
        else if (lY === HY.Protocol.ROOM_STATE) this.lK.setState(QY, bY), this.onStateChange.invoke(this.lK.getState());
        else if (lY === HY.Protocol.ROOM_STATE_PATCH) this.lK.patch(QY, bY), this.onStateChange.invoke(this.lK.getState());
        else if (lY === HY.Protocol.ROOM_DATA) {
          const YY = VY.decode.stringCheck(QY, bY) ? VY.decode.string(QY, bY) : VY.decode.number(QY, bY),
            lY = QY.byteLength > bY.offset ? ZY.unpack(QY, {
              start: bY.offset
            }) : void 0;
          this.dispatchMessage(YY, lY)
        } else if (lY === HY.Protocol.ROOM_DATA_BYTES) {
          const YY = VY.decode.stringCheck(QY, bY) ? VY.decode.string(QY, bY) : VY.decode.number(QY, bY);
          this.dispatchMessage(YY, QY.subarray(bY.offset))
        }
      }
      dispatchMessage(YY, QY) {
        var bY;
        const lY = this.getMessageHandlerKey(YY);
        this.onMessageHandlers.events[lY] ? this.onMessageHandlers.emit(lY, QY) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", YY, QY) : null === (bY = console.warn) || void 0 === bY || bY.call(console, `colyseus.js: onMessage() not registered for type '${YY}'.`)
      }
      destroy() {
        this.lK && this.lK.teardown()
      }
      getMessageHandlerKey(YY) {
        switch (typeof YY) {
          case "string":
            return YY;
          case "number":
            return `i${YY}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    QY.Rf = fY
  },
  12487: (YY, QY, bY) => {
    var lY = bY(12404);
    let HY;

    function vY() {
      if (!HY) try {
        HY = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (YY) {}
      return HY || "undefined" === typeof globalThis.indexedDB || (HY = new qY), HY || (HY = {
        cache: {},
        setItem: function(YY, QY) {
          this.cache[YY] = QY
        },
        getItem: function(YY) {
          this.cache[YY]
        },
        removeItem: function(YY) {
          delete this.cache[YY]
        }
      }), HY
    }
    class qY {
      constructor() {
        this.dbPromise = new Promise((YY => {
          const QY = indexedDB.open("_colyseus_storage", 1);
          QY.onupgradeneeded = () => QY.result.createObjectStore("store"), QY.onsuccess = () => YY(QY.result)
        }))
      }
      tx(YY, QY) {
        return lY.__awaiter(this, void 0, void 0, (function*() {
          const bY = (yield this.dbPromise).transaction("store", YY).objectStore("store");
          return QY(bY)
        }))
      }
      setItem(YY, QY) {
        return this.tx("readwrite", (bY => bY.put(QY, YY))).then()
      }
      getItem(YY) {
        return lY.__awaiter(this, void 0, void 0, (function*() {
          const QY = yield this.tx("readonly", (QY => QY.get(YY)));
          return new Promise((YY => {
            QY.onsuccess = () => YY(QY.result)
          }))
        }))
      }
      removeItem(YY) {
        return this.tx("readwrite", (QY => QY.delete(YY))).then()
      }
    }
    QY.getItem = function(YY, QY) {
      const bY = vY().getItem(YY);
      "undefined" !== typeof Promise && bY instanceof Promise ? bY.then((YY => QY(YY))) : QY(bY)
    }, QY.removeItem = function(YY) {
      vY().removeItem(YY)
    }, QY.setItem = function(YY, QY) {
      vY().setItem(YY, QY)
    }
  },
  12445: (YY, QY) => {
    QY.createNanoEvents = () => ({
      emit(YY) {
        let QY = this.events[YY] || [];
        for (var bY = arguments.length, lY = new Array(bY > 1 ? bY - 1 : 0), HY = 1; HY < bY; HY++) lY[HY - 1] = arguments[HY];
        for (let vY = 0, qY = QY.length; vY < qY; vY++) QY[vY](...lY)
      },
      events: {},
      on(YY, QY) {
        var bY;
        return (null === (bY = this.events[YY]) || void 0 === bY ? void 0 : bY.push(QY)) || (this.events[YY] = [QY]), () => {
          var bY;
          this.events[YY] = null === (bY = this.events[YY]) || void 0 === bY ? void 0 : bY.filter((YY => QY !== YY))
        }
      }
    })
  },
  12449: (YY, QY) => {
    class bY {
      constructor() {
        this.handlers = []
      }
      register(YY) {
        return this.handlers.push(YY), this
      }
      invoke() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        this.handlers.forEach((YY => YY.apply(this, QY)))
      }
      invokeAsync() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return Promise.all(this.handlers.map((YY => YY.apply(this, QY))))
      }
      remove(YY) {
        const QY = this.handlers.indexOf(YY);
        this.handlers[QY] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    QY.EventEmitter = bY, QY.createSignal = function() {
      const YY = new bY;

      function QY(QY) {
        return YY.register(QY, null === this)
      }
      return QY.once = QY => {
        const bY = function() {
          for (var lY = arguments.length, HY = new Array(lY), vY = 0; vY < lY; vY++) HY[vY] = arguments[vY];
          QY.apply(this, HY), YY.remove(bY)
        };
        YY.register(bY)
      }, QY.remove = QY => YY.remove(QY), QY.invoke = function() {
        return YY.invoke(...arguments)
      }, QY.invokeAsync = function() {
        return YY.invokeAsync(...arguments)
      }, QY.clear = () => YY.clear(), QY
    }
  },
  12408: (YY, QY) => {
    var bY;
    QY.CloseCode = void 0, (bY = QY.CloseCode || (QY.CloseCode = {}))[bY.CONSENTED = 4e3] = "CONSENTED", bY[bY.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class lY extends Error {
      constructor(YY, QY) {
        super(QY), this.name = "ServerError", this.code = YY
      }
    }
    class HY extends Error {
      constructor(YY) {
        super(YY), this.name = "AbortError"
      }
    }
    QY.AbortError = HY, QY.ServerError = lY
  },
  12384: (YY, QY, bY) => {
    bY(12393);
    var lY = bY(12401),
      HY = bY(12430),
      vY = bY(12413),
      qY = bY(12478),
      BY = bY(12408),
      VY = bY(12454),
      yY = bY(12497),
      pY = bY(12436);
    pY.registerSerializer("schema", VY.xI), pY.registerSerializer("none", yY.NoneSerializer), QY.Client = lY.Client, QY.MatchMakeError = lY.MatchMakeError, Object.defineProperty(QY, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return HY.ErrorCode
      }
    }), Object.defineProperty(QY, "Protocol", {
      enumerable: !0,
      get: function() {
        return HY.Protocol
      }
    }), QY.Rf = vY.Rf, QY.Auth = qY.Auth, QY.ServerError = BY.ServerError, QY.xI = VY.xI, QY.getStateCallbacks = VY.getStateCallbacks, QY.registerSerializer = pY.registerSerializer
  },
  12393: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = YY => null !== YY && "object" === typeof YY && YY.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12497: (YY, QY) => {
    QY.NoneSerializer = class {
      setState(YY) {}
      getState() {
        return null
      }
      patch(YY) {}
      teardown() {}
      handshake(YY) {}
    }
  },
  12454: (YY, QY, bY) => {
    var lY = bY(12423);
    QY.xI = class {
      setState(YY, QY) {
        this.vZ.decode(YY, QY)
      }
      getState() {
        return this.state
      }
      patch(YY, QY) {
        return this.vZ.decode(YY, QY)
      }
      teardown() {
        this.vZ.root.clearRefs()
      }
      handshake(YY, QY) {
        this.state ? (lY.Reflection.decode(YY, QY), this.vZ = new lY.Decoder(this.state)) : (this.vZ = lY.Reflection.decode(YY, QY), this.state = this.vZ.state)
      }
    }, QY.getStateCallbacks = function(YY) {
      try {
        return lY.getDecoderStateCallbacks(YY.lK.vZ)
      } catch (QY) {
        return
      }
    }
  },
  12436: (YY, QY) => {
    const bY = {};
    QY.getSerializer = function(YY) {
      const QY = bY[YY];
      if (!QY) throw new Error("missing serializer: " + YY);
      return QY
    }, QY.registerSerializer = function(YY, QY) {
      bY[YY] = QY
    }
  },
  12419: (YY, QY, bY) => {
    var lY = bY(12404),
      HY = bY(12423);
    QY.H3TransportTransport = class {
      constructor(YY) {
        this.events = YY, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bY = QY.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(QY.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(YY, bY), this.wt.ready.then((YY => {
          console.log("WebTransport ready!", YY), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((YY => {
            this.reader = YY.value.readable.getReader(), this.writer = YY.value.writable.getWriter(), this.sendSeatReservation(QY.room.roomId, QY.sessionId, QY.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((YY => {
            console.error("failed to read incoming stream", YY), console.error("TODO: close the connection")
          }))
        })).catch((YY => {
          console.log("WebTransport not ready!", YY), this._close()
        })), this.wt.closed.then((YY => {
          console.log("WebTransport closed w/ success", YY), this.events.onclose({
            code: YY.closeCode,
            reason: YY.reason
          })
        })).catch((YY => {
          console.log("WebTransport closed w/ error", YY), this.events.onerror(YY), this.events.onclose({
            code: YY.closeCode,
            reason: YY.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(YY) {
        const QY = HY.encode.number(this.lengthPrefixBuffer, YY.length, {
            offset: 0
          }),
          bY = new Uint8Array(QY + YY.length);
        bY.set(this.lengthPrefixBuffer.subarray(0, QY), 0), bY.set(YY, QY), this.writer.write(bY)
      }
      sendUnreliable(YY) {
        const QY = HY.encode.number(this.lengthPrefixBuffer, YY.length, {
            offset: 0
          }),
          bY = new Uint8Array(QY + YY.length);
        bY.set(this.lengthPrefixBuffer.subarray(0, QY), 0), bY.set(YY, QY), this.unreliableWriter.write(bY)
      }
      close(YY, QY) {
        try {
          this.wt.close({
            closeCode: YY,
            reason: QY
          })
        } catch (bY) {
          console.error(bY)
        }
      }
      readIncomingData() {
        return lY.__awaiter(this, void 0, void 0, (function*() {
          let YY;
          for (; this.isOpen;) {
            try {
              YY = yield this.reader.read();
              const QY = YY.value,
                bY = {
                  offset: 0
                };
              do {
                const YY = HY.decode.number(QY, bY);
                this.events.onmessage({
                  data: QY.subarray(bY.offset, bY.offset + YY)
                }), bY.offset += YY
              } while (bY.offset < QY.length)
            } catch (QY) {
              -1 === QY.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", QY);
              break
            }
            if (YY.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return lY.__awaiter(this, void 0, void 0, (function*() {
          let YY;
          for (; this.isOpen;) {
            try {
              YY = yield this.unreliableReader.read();
              const QY = YY.value,
                bY = {
                  offset: 0
                };
              do {
                const YY = HY.decode.number(QY, bY);
                this.events.onmessage({
                  data: QY.subarray(bY.offset, bY.offset + YY)
                }), bY.offset += YY
              } while (bY.offset < QY.length)
            } catch (QY) {
              -1 === QY.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", QY);
              break
            }
            if (YY.done) break
          }
        }))
      }
      sendSeatReservation(YY, QY, bY) {
        const lY = {
            offset: 0
          },
          vY = [];
        HY.encode.string(vY, YY, lY), HY.encode.string(vY, QY, lY), bY && HY.encode.string(vY, bY, lY), this.writer.write(new Uint8Array(vY).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  12426: (YY, QY, bY) => {
    var lY = bY(12428);
    const HY = globalThis.WebSocket || lY;
    QY.WebSocketTransport = class {
      constructor(YY) {
        this.events = YY
      }
      send(YY) {
        this.ws.send(YY)
      }
      sendUnreliable(YY) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(YY, QY) {
        try {
          this.ws = new HY(YY, {
            headers: QY,
            protocols: this.protocols
          })
        } catch (bY) {
          this.ws = new HY(YY, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(YY, QY) {
        this.ws.close(YY, QY)
      }
      get isOpen() {
        return this.ws.readyState === HY.OPEN
      }
    }
  },
  12428: YY => {
    YY.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12474: (YY, QY, bY) => {
    function lY(YY, QY) {
      QY.headers = YY.headers || {}, QY.statusMessage = YY.statusText, QY.statusCode = YY.status, QY.data = YY.response
    }

    function HY(YY, QY, bY) {
      return new Promise((function(HY, vY) {
        bY = bY || {};
        var qY, BY, VY, yY = new XMLHttpRequest,
          pY = bY.body,
          ZY = bY.headers || {};
        for (qY in bY.timeout && (yY.timeout = bY.timeout), yY.ontimeout = yY.onerror = function(YY) {
            YY.timeout = "timeout" == YY.type, vY(YY)
          }, yY.onabort = function(YY) {
            YY.aborted = !0, vY(YY)
          }, yY.open(YY, QY.href || QY), yY.onload = function() {
            for (VY = yY.getAllResponseHeaders().trim().split(/[\r\n]+/), lY(yY, yY); BY = VY.shift();) BY = BY.split(": "), yY.headers[BY.shift().toLowerCase()] = BY.join(": ");
            if ((BY = yY.headers["content-type"]) && ~BY.indexOf("application/json")) try {
              yY.data = JSON.parse(yY.data, bY.reviver)
            } catch (YY) {
              return lY(yY, YY), vY(YY)
            }(yY.status >= 400 ? vY : HY)(yY)
          }, typeof FormData < "u" && pY instanceof FormData || pY && "object" == typeof pY && (ZY["content-type"] = "application/json", pY = JSON.stringify(pY)), yY.withCredentials = !!bY.withCredentials, ZY) yY.setRequestHeader(qY, ZY[qY]);
        yY.send(pY), bY.signal && bY.signal.addEventListener("abort", (function() {
          yY.abort()
        }))
      }))
    }
    bY.r(QY), bY.d(QY, {
      del: () => VY,
      get: () => vY,
      patch: () => BY,
      post: () => qY,
      put: () => yY,
      send: () => HY
    });
    var vY = HY.bind(HY, "GET"),
      qY = HY.bind(HY, "POST"),
      BY = HY.bind(HY, "PATCH"),
      VY = HY.bind(HY, "DELETE"),
      yY = HY.bind(HY, "PUT")
  },
  12462: (YY, QY, bY) => {
    var lY, HY, vY;
    bY.r(QY), bY.d(QY, {
      ALWAYS: () => aQ,
      C1: () => AY,
      DECIMAL_FIT: () => TQ,
      DECIMAL_ROUND: () => XQ,
      Decoder: () => VQ,
      Encoder: () => nQ,
      FLOAT32_OPTIONS: () => CQ,
      NEVER: () => MQ,
      Packr: () => iQ,
      RESERVE_START_SPACE: () => JQ,
      RESET_BUFFER_MODE: () => SQ,
      REUSE_BUFFER_MODE: () => RQ,
      Unpackr: () => cY,
      addExtension: () => EQ,
      clearSource: () => qQ,
      decode: () => fQ,
      decodeIter: () => kQ,
      encode: () => sQ,
      encodeIter: () => Yb,
      isNativeAccelerationEnabled: () => UY,
      mapsAsObjects: () => bb,
      pack: () => IQ,
      roundFloat32: () => DQ,
      unpack: () => pQ,
      unpackMultiple: () => ZQ,
      useRecords: () => Qb
    });
    try {
      lY = new TextDecoder
    } catch (lb) {}
    var qY = 0;
    const BY = [];
    var VY, yY, pY, ZY, fY, CY = BY,
      oY = 0,
      FY = {},
      xY = 0,
      KY = 0,
      eY = [],
      DY = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class GY {}
    const AY = new GY;
    AY.name = "MessagePack 0xC1";
    var LY, mY, PY, rY = !1,
      jY = 2;
    try {
      new Function("")
    } catch (lb) {
      jY = 1 / 0
    }
    class cY {
      constructor(YY) {
        YY && (!1 === YY.useRecords && void 0 === YY.mapsAsObjects && (YY.mapsAsObjects = !0), YY.sequential && !1 !== YY.trusted && (YY.trusted = !0, YY.structures || 0 == YY.useRecords || (YY.structures = [], YY.maxSharedStructures || (YY.maxSharedStructures = 0))), YY.structures ? YY.structures.sharedLength = YY.structures.length : YY.getStructures && ((YY.structures = []).uninitialized = !0, YY.structures.sharedLength = 0), YY.int64AsNumber && (YY.int64AsType = "number")), Object.assign(this, YY)
      }
      unpack(YY, QY) {
        if (HY) return vQ((() => (qQ(), this ? this.unpack(YY, QY) : cY.prototype.unpack.call(DY, YY, QY))));
        YY.buffer || YY.constructor !== ArrayBuffer || (YY = "undefined" !== typeof Buffer ? Buffer.from(YY) : new Uint8Array(YY)), "object" === typeof QY ? (vY = QY.end || YY.length, qY = QY.start || 0) : (qY = 0, vY = QY > -1 ? QY : YY.length), oY = 0, KY = 0, yY = null, CY = BY, pY = null, HY = YY;
        try {
          fY = YY.dataView || (YY.dataView = new DataView(YY.buffer, YY.byteOffset, YY.byteLength))
        } catch (lb) {
          if (HY = null, YY instanceof Uint8Array) throw lb;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (YY && "object" == typeof YY ? YY.constructor.name : typeof YY))
        }
        if (this instanceof cY) {
          if (FY = this, this.structures) return VY = this.structures, hY(QY);
          (!VY || VY.length > 0) && (VY = [])
        } else FY = DY, (!VY || VY.length > 0) && (VY = []);
        return hY(QY)
      }
      unpackMultiple(YY, QY) {
        let bY, lY = 0;
        try {
          rY = !0;
          let HY = YY.length,
            vY = this ? this.unpack(YY, HY) : yQ.unpack(YY, HY);
          if (!QY) {
            for (bY = [vY]; qY < HY;) lY = qY, bY.push(hY());
            return bY
          }
          if (!1 === QY(vY, lY, qY)) return;
          for (; qY < HY;)
            if (lY = qY, !1 === QY(hY(), lY, qY)) return
        } catch (lb) {
          throw lb.lastPosition = lY, lb.values = bY, lb
        } finally {
          rY = !1, qQ()
        }
      }
      _mergeStructures(YY, QY) {
        mY && (YY = mY.call(this, YY)), YY = YY || [], Object.isFrozen(YY) && (YY = YY.map((YY => YY.slice(0))));
        for (let bY = 0, lY = YY.length; bY < lY; bY++) {
          let QY = YY[bY];
          QY && (QY.isShared = !0, bY >= 32 && (QY.highByte = bY - 32 >> 5))
        }
        YY.sharedLength = YY.length;
        for (let bY in QY || [])
          if (bY >= 0) {
            let lY = YY[bY],
              HY = QY[bY];
            HY && (lY && ((YY.restoreStructures || (YY.restoreStructures = []))[bY] = lY), YY[bY] = HY)
          } return this.structures = YY
      }
      decode(YY, QY) {
        return this.unpack(YY, QY)
      }
    }

    function hY(YY) {
      try {
        if (!FY.trusted && !rY) {
          let YY = VY.sharedLength || 0;
          YY < VY.length && (VY.length = YY)
        }
        let QY;
        if (FY.randomAccessStructure && HY[qY] < 64 && HY[qY] >= 32 && LY ? (QY = LY(HY, qY, vY, FY), HY = null, YY && YY.lazy || !QY || (QY = QY.toJSON()), qY = vY) : QY = dY(), pY && (qY = pY.postBundlePosition, pY = null), rY && (VY.restoreStructures = null), qY == vY) VY && VY.restoreStructures && wY(), VY = null, HY = null, ZY && (ZY = null);
        else {
          if (qY > vY) throw new Error("Unexpected end of MessagePack data");
          if (!rY) {
            let YY;
            try {
              YY = JSON.stringify(QY, ((YY, QY) => "bigint" === typeof QY ? `${QY}n` : QY)).slice(0, 100)
            } catch (lb) {
              YY = "(JSON view not available " + lb + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + YY)
          }
        }
        return QY
      } catch (lb) {
        throw VY && VY.restoreStructures && wY(), qQ(), (lb instanceof RangeError || lb.message.startsWith("Unexpected end of buffer") || qY > vY) && (lb.incomplete = !0), lb
      }
    }

    function wY() {
      for (let YY in VY.restoreStructures) VY[YY] = VY.restoreStructures[YY];
      VY.restoreStructures = null
    }

    function dY() {
      let YY = HY[qY++];
      if (YY < 160) {
        if (YY < 128) {
          if (YY < 64) return YY;
          {
            let QY = VY[63 & YY] || FY.getStructures && uY()[63 & YY];
            return QY ? (QY.read || (QY.read = zY(QY, 63 & YY)), QY.read()) : YY
          }
        }
        if (YY < 144) {
          if (YY -= 128, FY.mapsAsObjects) {
            let QY = {};
            for (let bY = 0; bY < YY; bY++) {
              let YY = JY();
              "__proto__" === YY && (YY = "__proto_"), QY[YY] = dY()
            }
            return QY
          } {
            let QY = new Map;
            for (let bY = 0; bY < YY; bY++) QY.set(dY(), dY());
            return QY
          }
        } {
          YY -= 144;
          let QY = new Array(YY);
          for (let bY = 0; bY < YY; bY++) QY[bY] = dY();
          return FY.freezeData ? Object.freeze(QY) : QY
        }
      }
      if (YY < 192) {
        let QY = YY - 160;
        if (KY >= qY) return yY.slice(qY - xY, (qY += QY) - xY);
        if (0 == KY && vY < 140) {
          let YY = QY < 16 ? aY(QY) : MY(QY);
          if (null != YY) return YY
        }
        return OY(QY)
      } {
        let QY;
        switch (YY) {
          case 192:
            return null;
          case 193:
            return pY ? (QY = dY(), QY > 0 ? pY[1].slice(pY.position1, pY.position1 += QY) : pY[0].slice(pY.position0, pY.position0 -= QY)) : AY;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (QY = HY[qY++], void 0 === QY) throw new Error("Unexpected end of buffer");
            return TY(QY);
          case 197:
            return QY = fY.getUint16(qY), qY += 2, TY(QY);
          case 198:
            return QY = fY.getUint32(qY), qY += 4, TY(QY);
          case 199:
            return RY(HY[qY++]);
          case 200:
            return QY = fY.getUint16(qY), qY += 2, RY(QY);
          case 201:
            return QY = fY.getUint32(qY), qY += 4, RY(QY);
          case 202:
            if (QY = fY.getFloat32(qY), FY.useFloat32 > 2) {
              let YY = BQ[(127 & HY[qY]) << 1 | HY[qY + 1] >> 7];
              return qY += 4, (YY * QY + (QY > 0 ? .5 : -.5) | 0) / YY
            }
            return qY += 4, QY;
          case 203:
            return QY = fY.getFloat64(qY), qY += 8, QY;
          case 204:
            return HY[qY++];
          case 205:
            return QY = fY.getUint16(qY), qY += 2, QY;
          case 206:
            return QY = fY.getUint32(qY), qY += 4, QY;
          case 207:
            return "number" === FY.int64AsType ? (QY = 4294967296 * fY.getUint32(qY), QY += fY.getUint32(qY + 4)) : "string" === FY.int64AsType ? QY = fY.getBigUint64(qY).toString() : "auto" === FY.int64AsType ? (QY = fY.getBigUint64(qY), QY <= BigInt(2) << BigInt(52) && (QY = Number(QY))) : QY = fY.getBigUint64(qY), qY += 8, QY;
          case 208:
            return fY.getInt8(qY++);
          case 209:
            return QY = fY.getInt16(qY), qY += 2, QY;
          case 210:
            return QY = fY.getInt32(qY), qY += 4, QY;
          case 211:
            return "number" === FY.int64AsType ? (QY = 4294967296 * fY.getInt32(qY), QY += fY.getUint32(qY + 4)) : "string" === FY.int64AsType ? QY = fY.getBigInt64(qY).toString() : "auto" === FY.int64AsType ? (QY = fY.getBigInt64(qY), QY >= BigInt(-2) << BigInt(52) && QY <= BigInt(2) << BigInt(52) && (QY = Number(QY))) : QY = fY.getBigInt64(qY), qY += 8, QY;
          case 212:
            if (QY = HY[qY++], 114 == QY) return YQ(63 & HY[qY++]);
            {
              let YY = eY[QY];
              if (YY) return YY.read ? (qY++, YY.read(dY())) : YY.noBuffer ? (qY++, YY()) : YY(HY.subarray(qY, ++qY));
              throw new Error("Unknown extension " + QY)
            }
          case 213:
            return QY = HY[qY], 114 == QY ? (qY++, YQ(63 & HY[qY++], HY[qY++])) : RY(2);
          case 214:
            return RY(4);
          case 215:
            return RY(8);
          case 216:
            return RY(16);
          case 217:
            return QY = HY[qY++], KY >= qY ? yY.slice(qY - xY, (qY += QY) - xY) : WY(QY);
          case 218:
            return QY = fY.getUint16(qY), KY >= (qY += 2) ? yY.slice(qY - xY, (qY += QY) - xY) : tY(QY);
          case 219:
            return QY = fY.getUint32(qY), KY >= (qY += 4) ? yY.slice(qY - xY, (qY += QY) - xY) : EY(QY);
          case 220:
            return QY = fY.getUint16(qY), qY += 2, IY(QY);
          case 221:
            return QY = fY.getUint32(qY), qY += 4, IY(QY);
          case 222:
            return QY = fY.getUint16(qY), qY += 2, sY(QY);
          case 223:
            return QY = fY.getUint32(qY), qY += 4, sY(QY);
          default:
            if (YY >= 224) return YY - 256;
            if (void 0 === YY) {
              let YY = new Error("Unexpected end of MessagePack data");
              throw YY.incomplete = !0, YY
            }
            throw new Error("Unknown MessagePack token " + YY)
        }
      }
    }
    const gY = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function zY(YY, QY) {
      function bY() {
        if (bY.count++ > jY) {
          let bY = YY.read = new Function("r", "return function(){return " + (FY.freezeData ? "Object.freeze" : "") + "({" + YY.map((YY => "__proto__" === YY ? "__proto_:r()" : gY.test(YY) ? YY + ":r()" : "[" + JSON.stringify(YY) + "]:r()")).join(",") + "})}")(dY);
          return 0 === YY.highByte && (YY.read = iY(QY, YY.read)), bY()
        }
        let lY = {};
        for (let QY = 0, bY = YY.length; QY < bY; QY++) {
          let bY = YY[QY];
          "__proto__" === bY && (bY = "__proto_"), lY[bY] = dY()
        }
        return FY.freezeData ? Object.freeze(lY) : lY
      }
      return bY.count = 0, 0 === YY.highByte ? iY(QY, bY) : bY
    }
    const iY = (YY, QY) => function() {
      let bY = HY[qY++];
      if (0 === bY) return QY();
      let lY = YY < 32 ? -(YY + (bY << 5)) : YY + (bY << 5),
        vY = VY[lY] || uY()[lY];
      if (!vY) throw new Error("Record id is not defined for " + lY);
      return vY.read || (vY.read = zY(vY, YY)), vY.read()
    };

    function uY() {
      let YY = vQ((() => (HY = null, FY.getStructures())));
      return VY = FY._mergeStructures(YY, VY)
    }
    var OY = NY,
      WY = NY,
      tY = NY,
      EY = NY;
    let UY = !1;

    function NY(YY) {
      let QY;
      if (YY < 16 && (QY = aY(YY))) return QY;
      if (YY > 64 && lY) return lY.decode(HY.subarray(qY, qY += YY));
      const bY = qY + YY,
        vY = [];
      for (QY = ""; qY < bY;) {
        const YY = HY[qY++];
        if (0 === (128 & YY)) vY.push(YY);
        else if (192 === (224 & YY)) {
          const QY = 63 & HY[qY++];
          vY.push((31 & YY) << 6 | QY)
        } else if (224 === (240 & YY)) {
          const QY = 63 & HY[qY++],
            bY = 63 & HY[qY++];
          vY.push((31 & YY) << 12 | QY << 6 | bY)
        } else if (240 === (248 & YY)) {
          let QY = (7 & YY) << 18 | (63 & HY[qY++]) << 12 | (63 & HY[qY++]) << 6 | 63 & HY[qY++];
          QY > 65535 && (QY -= 65536, vY.push(QY >>> 10 & 1023 | 55296), QY = 56320 | 1023 & QY), vY.push(QY)
        } else vY.push(YY);
        vY.length >= 4096 && (QY += nY.apply(String, vY), vY.length = 0)
      }
      return vY.length > 0 && (QY += nY.apply(String, vY)), QY
    }

    function IY(YY) {
      let QY = new Array(YY);
      for (let bY = 0; bY < YY; bY++) QY[bY] = dY();
      return FY.freezeData ? Object.freeze(QY) : QY
    }

    function sY(YY) {
      if (FY.mapsAsObjects) {
        let QY = {};
        for (let bY = 0; bY < YY; bY++) {
          let YY = JY();
          "__proto__" === YY && (YY = "__proto_"), QY[YY] = dY()
        }
        return QY
      } {
        let QY = new Map;
        for (let bY = 0; bY < YY; bY++) QY.set(dY(), dY());
        return QY
      }
    }
    var nY = String.fromCharCode;

    function MY(YY) {
      let QY = qY,
        bY = new Array(YY);
      for (let lY = 0; lY < YY; lY++) {
        const YY = HY[qY++];
        if ((128 & YY) > 0) return void(qY = QY);
        bY[lY] = YY
      }
      return nY.apply(String, bY)
    }

    function aY(YY) {
      if (YY < 4) {
        if (YY < 2) {
          if (0 === YY) return "";
          {
            let YY = HY[qY++];
            return (128 & YY) > 1 ? void(qY -= 1) : nY(YY)
          }
        } {
          let QY = HY[qY++],
            bY = HY[qY++];
          if ((128 & QY) > 0 || (128 & bY) > 0) return void(qY -= 2);
          if (YY < 3) return nY(QY, bY);
          let lY = HY[qY++];
          return (128 & lY) > 0 ? void(qY -= 3) : nY(QY, bY, lY)
        }
      } {
        let QY = HY[qY++],
          bY = HY[qY++],
          lY = HY[qY++],
          vY = HY[qY++];
        if ((128 & QY) > 0 || (128 & bY) > 0 || (128 & lY) > 0 || (128 & vY) > 0) return void(qY -= 4);
        if (YY < 6) {
          if (4 === YY) return nY(QY, bY, lY, vY);
          {
            let YY = HY[qY++];
            return (128 & YY) > 0 ? void(qY -= 5) : nY(QY, bY, lY, vY, YY)
          }
        }
        if (YY < 8) {
          let BY = HY[qY++],
            VY = HY[qY++];
          if ((128 & BY) > 0 || (128 & VY) > 0) return void(qY -= 6);
          if (YY < 7) return nY(QY, bY, lY, vY, BY, VY);
          let yY = HY[qY++];
          return (128 & yY) > 0 ? void(qY -= 7) : nY(QY, bY, lY, vY, BY, VY, yY)
        } {
          let BY = HY[qY++],
            VY = HY[qY++],
            yY = HY[qY++],
            pY = HY[qY++];
          if ((128 & BY) > 0 || (128 & VY) > 0 || (128 & yY) > 0 || (128 & pY) > 0) return void(qY -= 8);
          if (YY < 10) {
            if (8 === YY) return nY(QY, bY, lY, vY, BY, VY, yY, pY);
            {
              let YY = HY[qY++];
              return (128 & YY) > 0 ? void(qY -= 9) : nY(QY, bY, lY, vY, BY, VY, yY, pY, YY)
            }
          }
          if (YY < 12) {
            let ZY = HY[qY++],
              fY = HY[qY++];
            if ((128 & ZY) > 0 || (128 & fY) > 0) return void(qY -= 10);
            if (YY < 11) return nY(QY, bY, lY, vY, BY, VY, yY, pY, ZY, fY);
            let CY = HY[qY++];
            return (128 & CY) > 0 ? void(qY -= 11) : nY(QY, bY, lY, vY, BY, VY, yY, pY, ZY, fY, CY)
          } {
            let ZY = HY[qY++],
              fY = HY[qY++],
              CY = HY[qY++],
              oY = HY[qY++];
            if ((128 & ZY) > 0 || (128 & fY) > 0 || (128 & CY) > 0 || (128 & oY) > 0) return void(qY -= 12);
            if (YY < 14) {
              if (12 === YY) return nY(QY, bY, lY, vY, BY, VY, yY, pY, ZY, fY, CY, oY);
              {
                let YY = HY[qY++];
                return (128 & YY) > 0 ? void(qY -= 13) : nY(QY, bY, lY, vY, BY, VY, yY, pY, ZY, fY, CY, oY, YY)
              }
            } {
              let FY = HY[qY++],
                xY = HY[qY++];
              if ((128 & FY) > 0 || (128 & xY) > 0) return void(qY -= 14);
              if (YY < 15) return nY(QY, bY, lY, vY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY);
              let KY = HY[qY++];
              return (128 & KY) > 0 ? void(qY -= 15) : nY(QY, bY, lY, vY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY, KY)
            }
          }
        }
      }
    }

    function XY() {
      let YY, QY = HY[qY++];
      if (QY < 192) YY = QY - 160;
      else switch (QY) {
        case 217:
          YY = HY[qY++];
          break;
        case 218:
          YY = fY.getUint16(qY), qY += 2;
          break;
        case 219:
          YY = fY.getUint32(qY), qY += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return NY(YY)
    }

    function TY(YY) {
      return FY.copyBuffers ? Uint8Array.prototype.slice.call(HY, qY, qY += YY) : HY.subarray(qY, qY += YY)
    }

    function RY(YY) {
      let QY = HY[qY++];
      if (eY[QY]) {
        let bY;
        return eY[QY](HY.subarray(qY, bY = qY += YY), (YY => {
          qY = YY;
          try {
            return dY()
          } finally {
            qY = bY
          }
        }))
      }
      throw new Error("Unknown extension type " + QY)
    }
    var SY = new Array(4096);

    function JY() {
      let YY = HY[qY++];
      if (!(YY >= 160 && YY < 192)) return qY--, kY(dY());
      if (YY -= 160, KY >= qY) return yY.slice(qY - xY, (qY += YY) - xY);
      if (!(0 == KY && vY < 180)) return OY(YY);
      let QY, bY = 4095 & (YY << 5 ^ (YY > 1 ? fY.getUint16(qY) : YY > 0 ? HY[qY] : 0)),
        lY = SY[bY],
        BY = qY,
        VY = qY + YY - 3,
        pY = 0;
      if (lY && lY.bytes == YY) {
        for (; BY < VY;) {
          if (QY = fY.getUint32(BY), QY != lY[pY++]) {
            BY = 1879048192;
            break
          }
          BY += 4
        }
        for (VY += 3; BY < VY;)
          if (QY = HY[BY++], QY != lY[pY++]) {
            BY = 1879048192;
            break
          } if (BY === VY) return qY = BY, lY.string;
        VY -= 3, BY = qY
      }
      for (lY = [], SY[bY] = lY, lY.bytes = YY; BY < VY;) QY = fY.getUint32(BY), lY.push(QY), BY += 4;
      for (VY += 3; BY < VY;) QY = HY[BY++], lY.push(QY);
      let ZY = YY < 16 ? aY(YY) : MY(YY);
      return lY.string = null != ZY ? ZY : OY(YY)
    }

    function kY(YY) {
      if ("string" === typeof YY) return YY;
      if ("number" === typeof YY || "boolean" === typeof YY || "bigint" === typeof YY) return YY.toString();
      if (null == YY) return YY + "";
      if (FY.allowArraysInMapKeys && Array.isArray(YY) && YY.flat().every((YY => ["string", "number", "boolean", "bigint"].includes(typeof YY)))) return YY.flat().toString();
      throw new Error("Invalid property type for record: " + typeof YY)
    }
    const YQ = (YY, QY) => {
      let bY = dY().map(kY),
        lY = YY;
      void 0 !== QY && (YY = YY < 32 ? -((QY << 5) + YY) : (QY << 5) + YY, bY.highByte = QY);
      let HY = VY[YY];
      return HY && (HY.isShared || rY) && ((VY.restoreStructures || (VY.restoreStructures = []))[YY] = HY), VY[YY] = bY, bY.read = zY(bY, lY), bY.read()
    };
    eY[0] = () => {}, eY[0].noBuffer = !0, eY[66] = YY => {
      let QY = YY.length,
        bY = BigInt(128 & YY[0] ? YY[0] - 256 : YY[0]);
      for (let lY = 1; lY < QY; lY++) bY <<= BigInt(8), bY += BigInt(YY[lY]);
      return bY
    };
    let QQ = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    eY[101] = () => {
      let YY = dY();
      return (QQ[YY[0]] || Error)(YY[1], {
        cause: YY[2]
      })
    }, eY[105] = YY => {
      if (!1 === FY.structuredClone) throw new Error("Structured clone extension is disabled");
      let QY = fY.getUint32(qY - 4);
      ZY || (ZY = new Map);
      let bY, lY = HY[qY];
      bY = lY >= 144 && lY < 160 || 220 == lY || 221 == lY ? [] : {};
      let vY = {
        target: bY
      };
      ZY.set(QY, vY);
      let BY = dY();
      return vY.used ? Object.assign(bY, BY) : (vY.target = BY, BY)
    }, eY[112] = YY => {
      if (!1 === FY.structuredClone) throw new Error("Structured clone extension is disabled");
      let QY = fY.getUint32(qY - 4),
        bY = ZY.get(QY);
      return bY.used = !0, bY.target
    }, eY[115] = () => new Set(dY());
    const bQ = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((YY => YY + "Array"));
    let lQ = "object" === typeof globalThis ? globalThis : window;
    eY[116] = YY => {
      let QY = YY[0],
        bY = bQ[QY];
      if (!bY) {
        if (16 === QY) {
          let QY = new ArrayBuffer(YY.length - 1);
          return new Uint8Array(QY).set(YY.subarray(1)), QY
        }
        throw new Error("Could not find typed array for code " + QY)
      }
      return new lQ[bY](Uint8Array.prototype.slice.call(YY, 1).buffer)
    }, eY[120] = () => {
      let YY = dY();
      return new RegExp(YY[0], YY[1])
    };
    const HQ = [];

    function vQ(YY) {
      PY && PY();
      let QY = vY,
        bY = qY,
        lY = oY,
        BY = xY,
        eY = KY,
        DY = yY,
        GY = CY,
        AY = ZY,
        LY = pY,
        mY = new Uint8Array(HY.slice(0, vY)),
        jY = VY,
        cY = VY.slice(0, VY.length),
        hY = FY,
        wY = rY,
        dY = YY();
      return vY = QY, qY = bY, oY = lY, xY = BY, KY = eY, yY = DY, CY = GY, ZY = AY, pY = LY, HY = mY, rY = wY, (VY = jY).splice(0, VY.length, ...cY), FY = hY, fY = new DataView(HY.buffer, HY.byteOffset, HY.byteLength), dY
    }

    function qQ() {
      HY = null, ZY = null, VY = null
    }
    eY[98] = YY => {
      let QY = (YY[0] << 24) + (YY[1] << 16) + (YY[2] << 8) + YY[3],
        bY = qY;
      return qY += QY - YY.length, pY = HQ, (pY = [XY(), XY()]).position0 = 0, pY.position1 = 0, pY.postBundlePosition = qY, qY = bY, dY()
    }, eY[255] = YY => 4 == YY.length ? new Date(1e3 * (16777216 * YY[0] + (YY[1] << 16) + (YY[2] << 8) + YY[3])) : 8 == YY.length ? new Date(((YY[0] << 22) + (YY[1] << 14) + (YY[2] << 6) + (YY[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & YY[3]) + 16777216 * YY[4] + (YY[5] << 16) + (YY[6] << 8) + YY[7])) : 12 == YY.length ? new Date(((YY[0] << 24) + (YY[1] << 16) + (YY[2] << 8) + YY[3]) / 1e6 + 1e3 * ((128 & YY[4] ? -281474976710656 : 0) + 1099511627776 * YY[6] + 4294967296 * YY[7] + 16777216 * YY[8] + (YY[9] << 16) + (YY[10] << 8) + YY[11])) : new Date("invalid");
    const BQ = new Array(147);
    for (let Hb = 0; Hb < 256; Hb++) BQ[Hb] = +("1e" + Math.floor(45.15 - .30103 * Hb));
    const VQ = cY;
    var yQ = new cY({
      useRecords: !1
    });
    const pQ = yQ.unpack,
      ZQ = yQ.unpackMultiple,
      fQ = yQ.unpack,
      CQ = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let oQ, FQ, xQ, KQ = new Float32Array(1),
      eQ = new Uint8Array(KQ.buffer, 0, 4);

    function DQ(YY) {
      KQ[0] = YY;
      let QY = BQ[(127 & eQ[3]) << 1 | eQ[2] >> 7];
      return (QY * YY + (YY > 0 ? .5 : -.5) | 0) / QY
    }
    try {
      oQ = new TextEncoder
    } catch (lb) {}
    const GQ = "undefined" !== typeof Buffer,
      AQ = GQ ? function(YY) {
        return Buffer.allocUnsafeSlow(YY)
      } : Uint8Array,
      LQ = GQ ? Buffer : Uint8Array,
      mQ = GQ ? 4294967296 : 2144337920;
    let PQ, rQ, jQ, cQ, hQ, wQ = 0,
      dQ = null;
    const gQ = /[\u0080-\uFFFF]/,
      zQ = Symbol("record-id");
    class iQ extends cY {
      constructor(YY) {
        let QY, bY, lY, HY;
        super(YY), this.offset = 0;
        let vY = LQ.prototype.utf8Write ? function(YY, QY) {
            return PQ.utf8Write(YY, QY, PQ.byteLength - QY)
          } : !(!oQ || !oQ.encodeInto) && function(YY, QY) {
            return oQ.encodeInto(YY, PQ.subarray(QY)).written
          },
          qY = this;
        YY || (YY = {});
        let BY = YY && YY.sequential,
          VY = YY.structures || YY.saveStructures,
          yY = YY.maxSharedStructures;
        if (null == yY && (yY = VY ? 32 : 0), yY > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        YY.structuredClone && void 0 == YY.moreTypes && (this.moreTypes = !0);
        let pY = YY.maxOwnStructures;
        null == pY && (pY = VY ? 32 : 64), this.structures || 0 == YY.useRecords || (this.structures = []);
        let ZY = yY > 32 || pY + yY > 64,
          fY = yY + 64,
          CY = yY + pY + 64;
        if (CY > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let oY = [],
          FY = 0,
          xY = 0;
        this.pack = this.encode = function(YY, vY) {
          if (PQ || (PQ = new AQ(8192), jQ = PQ.dataView || (PQ.dataView = new DataView(PQ.buffer, 0, 8192)), wQ = 0), cQ = PQ.length - 10, cQ - wQ < 2048 ? (PQ = new AQ(PQ.length), jQ = PQ.dataView || (PQ.dataView = new DataView(PQ.buffer, 0, PQ.length)), cQ = PQ.length - 10, wQ = 0) : wQ = wQ + 7 & 2147483640, QY = wQ, vY & JQ && (wQ += 255 & vY), HY = qY.structuredClone ? new Map : null, qY.bundleStrings && "string" !== typeof YY ? (dQ = [], dQ.size = 1 / 0) : dQ = null, lY = qY.structures, lY) {
            lY.uninitialized && (lY = qY._mergeStructures(qY.getStructures()));
            let YY = lY.sharedLength || 0;
            if (YY > yY) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + lY.sharedLength);
            if (!lY.transitions) {
              lY.transitions = Object.create(null);
              for (let QY = 0; QY < YY; QY++) {
                let YY = lY[QY];
                if (!YY) continue;
                let bY, HY = lY.transitions;
                for (let QY = 0, lY = YY.length; QY < lY; QY++) {
                  let lY = YY[QY];
                  bY = HY[lY], bY || (bY = HY[lY] = Object.create(null)), HY = bY
                }
                HY[zQ] = QY + 64
              }
              this.lastNamedStructuresLength = YY
            }
            BY || (lY.nextId = YY + 64)
          }
          let VY;
          bY && (bY = !1);
          try {
            qY.randomAccessStructure && YY && YY.constructor && YY.constructor === Object ? cY(YY) : DY(YY);
            let bY = dQ;
            if (dQ && tQ(QY, DY, 0), HY && HY.idsToInsert) {
              let YY = HY.idsToInsert.sort(((YY, QY) => YY.offset > QY.offset ? 1 : -1)),
                lY = YY.length,
                vY = -1;
              for (; bY && lY > 0;) {
                let HY = YY[--lY].offset + QY;
                HY < bY.stringsPosition + QY && -1 === vY && (vY = 0), HY > bY.position + QY ? vY >= 0 && (vY += 6) : (vY >= 0 && (jQ.setUint32(bY.position + QY, jQ.getUint32(bY.position + QY) + vY), vY = -1), bY = bY.previous, lY++)
              }
              vY >= 0 && bY && jQ.setUint32(bY.position + QY, jQ.getUint32(bY.position + QY) + vY), wQ += 6 * YY.length, wQ > cQ && PY(wQ), qY.offset = wQ;
              let BY = function(YY, QY) {
                let bY, lY = 6 * QY.length,
                  HY = YY.length - lY;
                for (; bY = QY.pop();) {
                  let QY = bY.offset,
                    vY = bY.id;
                  YY.copyWithin(QY + lY, QY, HY), lY -= 6;
                  let qY = QY + lY;
                  YY[qY++] = 214, YY[qY++] = 105, YY[qY++] = vY >> 24, YY[qY++] = vY >> 16 & 255, YY[qY++] = vY >> 8 & 255, YY[qY++] = 255 & vY, HY = QY
                }
                return YY
              }(PQ.subarray(QY, wQ), YY);
              return HY = null, BY
            }
            return qY.offset = wQ, vY & RQ ? (PQ.start = QY, PQ.end = wQ, PQ) : PQ.subarray(QY, wQ)
          } catch (lb) {
            throw VY = lb, lb
          } finally {
            if (lY && (KY(), bY && qY.saveStructures)) {
              let bY = lY.sharedLength || 0,
                HY = PQ.subarray(QY, wQ),
                BY = UQ(lY, qY);
              if (!VY) return !1 === qY.saveStructures(BY, BY.isCompatible) ? qY.pack(YY, vY) : (qY.lastNamedStructuresLength = bY, PQ.length > 1073741824 && (PQ = null), HY)
            }
            PQ.length > 1073741824 && (PQ = null), vY & SQ && (wQ = QY)
          }
        };
        const KY = () => {
            xY < 10 && xY++;
            let YY = lY.sharedLength || 0;
            if (lY.length > YY && !BY && (lY.length = YY), FY > 1e4) lY.transitions = null, xY = 0, FY = 0, oY.length > 0 && (oY = []);
            else if (oY.length > 0 && !BY) {
              for (let YY = 0, QY = oY.length; YY < QY; YY++) oY[YY][zQ] = 0;
              oY = []
            }
          },
          eY = YY => {
            var QY = YY.length;
            QY < 16 ? PQ[wQ++] = 144 | QY : QY < 65536 ? (PQ[wQ++] = 220, PQ[wQ++] = QY >> 8, PQ[wQ++] = 255 & QY) : (PQ[wQ++] = 221, jQ.setUint32(wQ, QY), wQ += 4);
            for (let bY = 0; bY < QY; bY++) DY(YY[bY])
          },
          DY = YY => {
            wQ > cQ && (PQ = PY(wQ));
            var bY, lY = typeof YY;
            if ("string" === lY) {
              let lY, HY = YY.length;
              if (dQ && HY >= 4 && HY < 4096) {
                if ((dQ.size += HY) > 21760) {
                  let YY, bY, lY = (dQ[0] ? 3 * dQ[0].length + dQ[1].length : 0) + 10;
                  wQ + lY > cQ && (PQ = PY(wQ + lY)), dQ.position ? (bY = dQ, PQ[wQ] = 200, wQ += 3, PQ[wQ++] = 98, YY = wQ - QY, wQ += 4, tQ(QY, DY, 0), jQ.setUint16(YY + QY - 3, wQ - QY - YY)) : (PQ[wQ++] = 214, PQ[wQ++] = 98, YY = wQ - QY, wQ += 4), dQ = ["", ""], dQ.previous = bY, dQ.size = 0, dQ.position = YY
                }
                let bY = gQ.test(YY);
                return dQ[bY ? 0 : 1] += YY, PQ[wQ++] = 193, void DY(bY ? -HY : HY)
              }
              lY = HY < 32 ? 1 : HY < 256 ? 2 : HY < 65536 ? 3 : 5;
              let qY = 3 * HY;
              if (wQ + qY > cQ && (PQ = PY(wQ + qY)), HY < 64 || !vY) {
                let QY, vY, qY, BY = wQ + lY;
                for (QY = 0; QY < HY; QY++) vY = YY.charCodeAt(QY), vY < 128 ? PQ[BY++] = vY : vY < 2048 ? (PQ[BY++] = vY >> 6 | 192, PQ[BY++] = 63 & vY | 128) : 55296 === (64512 & vY) && 56320 === (64512 & (qY = YY.charCodeAt(QY + 1))) ? (vY = 65536 + ((1023 & vY) << 10) + (1023 & qY), QY++, PQ[BY++] = vY >> 18 | 240, PQ[BY++] = vY >> 12 & 63 | 128, PQ[BY++] = vY >> 6 & 63 | 128, PQ[BY++] = 63 & vY | 128) : (PQ[BY++] = vY >> 12 | 224, PQ[BY++] = vY >> 6 & 63 | 128, PQ[BY++] = 63 & vY | 128);
                bY = BY - wQ - lY
              } else bY = vY(YY, wQ + lY);
              bY < 32 ? PQ[wQ++] = 160 | bY : bY < 256 ? (lY < 2 && PQ.copyWithin(wQ + 2, wQ + 1, wQ + 1 + bY), PQ[wQ++] = 217, PQ[wQ++] = bY) : bY < 65536 ? (lY < 3 && PQ.copyWithin(wQ + 3, wQ + 2, wQ + 2 + bY), PQ[wQ++] = 218, PQ[wQ++] = bY >> 8, PQ[wQ++] = 255 & bY) : (lY < 5 && PQ.copyWithin(wQ + 5, wQ + 3, wQ + 3 + bY), PQ[wQ++] = 219, jQ.setUint32(wQ, bY), wQ += 4), wQ += bY
            } else if ("number" === lY)
              if (YY >>> 0 === YY) YY < 32 || YY < 128 && !1 === this.useRecords || YY < 64 && !this.randomAccessStructure ? PQ[wQ++] = YY : YY < 256 ? (PQ[wQ++] = 204, PQ[wQ++] = YY) : YY < 65536 ? (PQ[wQ++] = 205, PQ[wQ++] = YY >> 8, PQ[wQ++] = 255 & YY) : (PQ[wQ++] = 206, jQ.setUint32(wQ, YY), wQ += 4);
              else if ((YY | 0) === YY) YY >= -32 ? PQ[wQ++] = 256 + YY : YY >= -128 ? (PQ[wQ++] = 208, PQ[wQ++] = YY + 256) : YY >= -32768 ? (PQ[wQ++] = 209, jQ.setInt16(wQ, YY), wQ += 2) : (PQ[wQ++] = 210, jQ.setInt32(wQ, YY), wQ += 4);
            else {
              let QY;
              if ((QY = this.useFloat32) > 0 && YY < 4294967296 && YY >= -2147483648) {
                let bY;
                if (PQ[wQ++] = 202, jQ.setFloat32(wQ, YY), QY < 4 || ((bY = YY * BQ[(127 & PQ[wQ]) << 1 | PQ[wQ + 1] >> 7]) | 0) === bY) return void(wQ += 4);
                wQ--
              }
              PQ[wQ++] = 203, jQ.setFloat64(wQ, YY), wQ += 8
            } else if ("object" === lY || "function" === lY)
              if (YY) {
                if (HY) {
                  let bY = HY.get(YY);
                  if (bY) {
                    if (!bY.id) {
                      let YY = HY.idsToInsert || (HY.idsToInsert = []);
                      bY.id = YY.push(bY)
                    }
                    return PQ[wQ++] = 214, PQ[wQ++] = 112, jQ.setUint32(wQ, bY.id), void(wQ += 4)
                  }
                  HY.set(YY, {
                    offset: wQ - QY
                  })
                }
                let vY = YY.constructor;
                if (vY === Object) mY(YY);
                else if (vY === Array) eY(YY);
                else if (vY === Map)
                  if (this.mapAsEmptyObject) PQ[wQ++] = 128;
                  else {
                    (bY = YY.size) < 16 ? PQ[wQ++] = 128 | bY : bY < 65536 ? (PQ[wQ++] = 222, PQ[wQ++] = bY >> 8, PQ[wQ++] = 255 & bY) : (PQ[wQ++] = 223, jQ.setUint32(wQ, bY), wQ += 4);
                    for (let [QY, bY] of YY) DY(QY), DY(bY)
                  }
                else {
                  for (let QY = 0, bY = FQ.length; QY < bY; QY++) {
                    if (YY instanceof xQ[QY]) {
                      let bY = FQ[QY];
                      if (bY.write) {
                        bY.type && (PQ[wQ++] = 212, PQ[wQ++] = bY.type, PQ[wQ++] = 0);
                        let QY = bY.write.call(this, YY);
                        return void(QY === YY ? Array.isArray(YY) ? eY(YY) : mY(YY) : DY(QY))
                      }
                      let lY, HY = PQ,
                        vY = jQ,
                        qY = wQ;
                      PQ = null;
                      try {
                        lY = bY.pack.call(this, YY, (YY => (PQ = HY, HY = null, wQ += YY, wQ > cQ && PY(wQ), {
                          target: PQ,
                          targetView: jQ,
                          position: wQ - YY
                        })), DY)
                      } finally {
                        HY && (PQ = HY, jQ = vY, wQ = qY, cQ = PQ.length - 10)
                      }
                      return void(lY && (lY.length + wQ > cQ && PY(lY.length + wQ), wQ = WQ(lY, PQ, wQ, bY.type)))
                    }
                  }
                  if (Array.isArray(YY)) eY(YY);
                  else {
                    if (YY.toJSON) {
                      const QY = YY.toJSON();
                      if (QY !== YY) return DY(QY)
                    }
                    if ("function" === lY) return DY(this.writeFunction && this.writeFunction(YY));
                    mY(YY)
                  }
                }
              } else PQ[wQ++] = 192;
            else if ("boolean" === lY) PQ[wQ++] = YY ? 195 : 194;
            else if ("bigint" === lY) {
              if (YY < BigInt(1) << BigInt(63) && YY >= -(BigInt(1) << BigInt(63))) PQ[wQ++] = 211, jQ.setBigInt64(wQ, YY);
              else if (YY < BigInt(1) << BigInt(64) && YY > 0) PQ[wQ++] = 207, jQ.setBigUint64(wQ, YY);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return DY(YY.toString());
                  if (this.useBigIntExtension && YY < BigInt(2) ** BigInt(1023) && YY > -(BigInt(2) ** BigInt(1023))) {
                    PQ[wQ++] = 199, wQ++, PQ[wQ++] = 66;
                    let QY, bY = [];
                    do {
                      let lY = YY & BigInt(255);
                      QY = (lY & BigInt(128)) === (YY < BigInt(0) ? BigInt(128) : BigInt(0)), bY.push(lY), YY >>= BigInt(8)
                    } while (YY !== BigInt(0) && YY !== BigInt(-1) || !QY);
                    PQ[wQ - 2] = bY.length;
                    for (let YY = bY.length; YY > 0;) PQ[wQ++] = Number(bY[--YY]);
                    return
                  }
                  throw new RangeError(YY + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                PQ[wQ++] = 203, jQ.setFloat64(wQ, Number(YY))
              }
              wQ += 8
            } else {
              if ("undefined" !== lY) throw new Error("Unknown type: " + lY);
              this.encodeUndefinedAsNil ? PQ[wQ++] = 192 : (PQ[wQ++] = 212, PQ[wQ++] = 0, PQ[wQ++] = 0)
            }
          },
          GY = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? YY => {
            let QY;
            if (this.skipValues) {
              QY = [];
              for (let bY in YY) "function" === typeof YY.hasOwnProperty && !YY.hasOwnProperty(bY) || this.skipValues.includes(YY[bY]) || QY.push(bY)
            } else QY = Object.keys(YY);
            let bY, lY = QY.length;
            if (lY < 16 ? PQ[wQ++] = 128 | lY : lY < 65536 ? (PQ[wQ++] = 222, PQ[wQ++] = lY >> 8, PQ[wQ++] = 255 & lY) : (PQ[wQ++] = 223, jQ.setUint32(wQ, lY), wQ += 4), this.coercibleKeyAsNumber)
              for (let HY = 0; HY < lY; HY++) {
                bY = QY[HY];
                let lY = Number(bY);
                DY(isNaN(lY) ? bY : lY), DY(YY[bY])
              } else
                for (let HY = 0; HY < lY; HY++) DY(bY = QY[HY]), DY(YY[bY])
          } : YY => {
            PQ[wQ++] = 222;
            let bY = wQ - QY;
            wQ += 2;
            let lY = 0;
            for (let QY in YY)("function" !== typeof YY.hasOwnProperty || YY.hasOwnProperty(QY)) && (DY(QY), DY(YY[QY]), lY++);
            if (lY > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            PQ[bY++ + QY] = lY >> 8, PQ[bY + QY] = 255 & lY
          },
          AY = !1 === this.useRecords ? GY : YY.progressiveRecords && !ZY ? YY => {
            let bY, HY, vY = lY.transitions || (lY.transitions = Object.create(null)),
              qY = wQ++ - QY;
            for (let BY in YY)
              if ("function" !== typeof YY.hasOwnProperty || YY.hasOwnProperty(BY)) {
                if (bY = vY[BY], bY) vY = bY;
                else {
                  let VY = Object.keys(YY),
                    yY = vY;
                  vY = lY.transitions;
                  let pY = 0;
                  for (let YY = 0, QY = VY.length; YY < QY; YY++) {
                    let QY = VY[YY];
                    bY = vY[QY], bY || (bY = vY[QY] = Object.create(null), pY++), vY = bY
                  }
                  qY + QY + 1 == wQ ? (wQ--, rY(vY, VY, pY)) : jY(vY, VY, qY, pY), HY = !0, vY = yY[BY]
                }
                DY(YY[BY])
              } if (!HY) {
              let bY = vY[zQ];
              bY ? PQ[qY + QY] = bY : jY(vY, Object.keys(YY), qY, 0)
            }
          } : YY => {
            let QY, bY = lY.transitions || (lY.transitions = Object.create(null)),
              HY = 0;
            for (let lY in YY)("function" !== typeof YY.hasOwnProperty || YY.hasOwnProperty(lY)) && (QY = bY[lY], QY || (QY = bY[lY] = Object.create(null), HY++), bY = QY);
            let vY = bY[zQ];
            vY ? vY >= 96 && ZY ? (PQ[wQ++] = 96 + (31 & (vY -= 96)), PQ[wQ++] = vY >> 5) : PQ[wQ++] = vY : rY(bY, bY.__keys__ || Object.keys(YY), HY);
            for (let lY in YY)("function" !== typeof YY.hasOwnProperty || YY.hasOwnProperty(lY)) && DY(YY[lY])
          },
          LY = "function" == typeof this.useRecords && this.useRecords,
          mY = LY ? YY => {
            LY(YY) ? AY(YY) : GY(YY)
          } : AY,
          PY = YY => {
            let bY;
            if (YY > 16777216) {
              if (YY - QY > mQ) throw new Error("Packed buffer would be larger than maximum buffer size");
              bY = Math.min(mQ, 4096 * Math.round(Math.max((YY - QY) * (YY > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else bY = 1 + (Math.max(YY - QY << 2, PQ.length - 1) >> 12) << 12;
            let lY = new AQ(bY);
            return jQ = lY.dataView || (lY.dataView = new DataView(lY.buffer, 0, bY)), YY = Math.min(YY, PQ.length), PQ.copy ? PQ.copy(lY, 0, QY, YY) : lY.set(PQ.slice(QY, YY)), wQ -= QY, QY = 0, cQ = lY.length - 10, PQ = lY
          },
          rY = (YY, QY, HY) => {
            let vY = lY.nextId;
            vY || (vY = 64), vY < fY && this.shouldShareStructure && !this.shouldShareStructure(QY) ? (vY = lY.nextOwnId, vY < CY || (vY = fY), lY.nextOwnId = vY + 1) : (vY >= CY && (vY = fY), lY.nextId = vY + 1);
            let qY = QY.highByte = vY >= 96 && ZY ? vY - 96 >> 5 : -1;
            YY[zQ] = vY, YY.__keys__ = QY, lY[vY - 64] = QY, vY < fY ? (QY.isShared = !0, lY.sharedLength = vY - 63, bY = !0, qY >= 0 ? (PQ[wQ++] = 96 + (31 & vY), PQ[wQ++] = qY) : PQ[wQ++] = vY) : (qY >= 0 ? (PQ[wQ++] = 213, PQ[wQ++] = 114, PQ[wQ++] = 96 + (31 & vY), PQ[wQ++] = qY) : (PQ[wQ++] = 212, PQ[wQ++] = 114, PQ[wQ++] = vY), HY && (FY += xY * HY), oY.length >= pY && (oY.shift()[zQ] = 0), oY.push(YY), DY(QY))
          },
          jY = (YY, bY, lY, HY) => {
            let vY = PQ,
              qY = wQ,
              BY = cQ,
              VY = QY;
            PQ = rQ, wQ = 0, QY = 0, PQ || (rQ = PQ = new AQ(8192)), cQ = PQ.length - 10, rY(YY, bY, HY), rQ = PQ;
            let yY = wQ;
            if (PQ = vY, wQ = qY, cQ = BY, QY = VY, yY > 1) {
              let YY = wQ + yY - 1;
              YY > cQ && PY(YY);
              let bY = lY + QY;
              PQ.copyWithin(bY + yY, bY + 1, wQ), PQ.set(rQ.slice(0, yY), bY), wQ = YY
            } else PQ[lY + QY] = rQ[0]
          },
          cY = YY => {
            let HY = hQ(YY, PQ, QY, wQ, lY, PY, ((YY, QY, lY) => {
              if (lY) return bY = !0;
              wQ = QY;
              let HY = PQ;
              return DY(YY), KY(), HY !== PQ ? {
                position: wQ,
                targetView: jQ,
                target: PQ
              } : wQ
            }), this);
            if (0 === HY) return mY(YY);
            wQ = HY
          }
      }
      useBuffer(YY) {
        PQ = YY, jQ = PQ.dataView || (PQ.dataView = new DataView(PQ.buffer, PQ.byteOffset, PQ.byteLength)), wQ = 0
      }
      set position(YY) {
        wQ = YY
      }
      get position() {
        return wQ
      }
      set buffer(YY) {
        PQ = YY
      }
      get buffer() {
        return PQ
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function uQ(YY, QY, bY, lY) {
      let HY = YY.byteLength;
      if (HY + 1 < 256) {
        var {
          target: vY,
          position: qY
        } = bY(4 + HY);
        vY[qY++] = 199, vY[qY++] = HY + 1
      } else if (HY + 1 < 65536) {
        var {
          target: vY,
          position: qY
        } = bY(5 + HY);
        vY[qY++] = 200, vY[qY++] = HY + 1 >> 8, vY[qY++] = HY + 1 & 255
      } else {
        var {
          target: vY,
          position: qY,
          targetView: BY
        } = bY(7 + HY);
        vY[qY++] = 201, BY.setUint32(qY, HY + 1), qY += 4
      }
      vY[qY++] = 116, vY[qY++] = QY, YY.buffer || (YY = new Uint8Array(YY)), vY.set(new Uint8Array(YY.buffer, YY.byteOffset, YY.byteLength), qY)
    }

    function OQ(YY, QY) {
      let bY = YY.byteLength;
      var lY, HY;
      if (bY < 256) {
        var {
          target: lY,
          position: HY
        } = QY(bY + 2);
        lY[HY++] = 196, lY[HY++] = bY
      } else if (bY < 65536) {
        var {
          target: lY,
          position: HY
        } = QY(bY + 3);
        lY[HY++] = 197, lY[HY++] = bY >> 8, lY[HY++] = 255 & bY
      } else {
        var {
          target: lY,
          position: HY,
          targetView: vY
        } = QY(bY + 5);
        lY[HY++] = 198, vY.setUint32(HY, bY), HY += 4
      }
      lY.set(YY, HY)
    }

    function WQ(YY, QY, bY, lY) {
      let HY = YY.length;
      switch (HY) {
        case 1:
          QY[bY++] = 212;
          break;
        case 2:
          QY[bY++] = 213;
          break;
        case 4:
          QY[bY++] = 214;
          break;
        case 8:
          QY[bY++] = 215;
          break;
        case 16:
          QY[bY++] = 216;
          break;
        default:
          HY < 256 ? (QY[bY++] = 199, QY[bY++] = HY) : HY < 65536 ? (QY[bY++] = 200, QY[bY++] = HY >> 8, QY[bY++] = 255 & HY) : (QY[bY++] = 201, QY[bY++] = HY >> 24, QY[bY++] = HY >> 16 & 255, QY[bY++] = HY >> 8 & 255, QY[bY++] = 255 & HY)
      }
      return QY[bY++] = lY, QY.set(YY, bY), bY += HY
    }

    function tQ(YY, QY, bY) {
      if (dQ.length > 0) {
        jQ.setUint32(dQ.position + YY, wQ + bY - dQ.position - YY), dQ.stringsPosition = wQ - YY;
        let lY = dQ;
        dQ = null, QY(lY[0]), QY(lY[1])
      }
    }

    function EQ(YY) {
      if (YY.Class) {
        if (!YY.pack && !YY.write) throw new Error("Extension has no pack or write function");
        if (YY.pack && !YY.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        xQ.unshift(YY.Class), FQ.unshift(YY)
      }! function(YY) {
        YY.unpack ? eY[YY.type] = YY.unpack : eY[YY.type] = YY
      }(YY)
    }

    function UQ(YY, QY) {
      return YY.isCompatible = YY => {
        let bY = !YY || (QY.lastNamedStructuresLength || 0) === YY.length;
        return bY || QY._mergeStructures(YY), bY
      }, YY
    }
    xQ = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, GY], FQ = [{
      pack(YY, QY, bY) {
        let lY = YY.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === YY.getMilliseconds()) && lY >= 0 && lY < 4294967296) {
          let {
            target: YY,
            targetView: bY,
            position: HY
          } = QY(6);
          YY[HY++] = 214, YY[HY++] = 255, bY.setUint32(HY, lY)
        } else if (lY > 0 && lY < 4294967296) {
          let {
            target: bY,
            targetView: HY,
            position: vY
          } = QY(10);
          bY[vY++] = 215, bY[vY++] = 255, HY.setUint32(vY, 4e6 * YY.getMilliseconds() + (lY / 1e3 / 4294967296 | 0)), HY.setUint32(vY + 4, lY)
        } else if (isNaN(lY)) {
          if (this.onInvalidDate) return QY(0), bY(this.onInvalidDate());
          let {
            target: YY,
            targetView: lY,
            position: HY
          } = QY(3);
          YY[HY++] = 212, YY[HY++] = 255, YY[HY++] = 255
        } else {
          let {
            target: bY,
            targetView: HY,
            position: vY
          } = QY(15);
          bY[vY++] = 199, bY[vY++] = 12, bY[vY++] = 255, HY.setUint32(vY, 1e6 * YY.getMilliseconds()), HY.setBigInt64(vY + 4, BigInt(Math.floor(lY)))
        }
      }
    }, {
      pack(YY, QY, bY) {
        if (this.setAsEmptyObject) return QY(0), bY({});
        let lY = Array.from(YY),
          {
            target: HY,
            position: vY
          } = QY(this.moreTypes ? 3 : 0);
        this.moreTypes && (HY[vY++] = 212, HY[vY++] = 115, HY[vY++] = 0), bY(lY)
      }
    }, {
      pack(YY, QY, bY) {
        let {
          target: lY,
          position: HY
        } = QY(this.moreTypes ? 3 : 0);
        this.moreTypes && (lY[HY++] = 212, lY[HY++] = 101, lY[HY++] = 0), bY([YY.name, YY.message, YY.cause])
      }
    }, {
      pack(YY, QY, bY) {
        let {
          target: lY,
          position: HY
        } = QY(this.moreTypes ? 3 : 0);
        this.moreTypes && (lY[HY++] = 212, lY[HY++] = 120, lY[HY++] = 0), bY([YY.source, YY.flags])
      }
    }, {
      pack(YY, QY) {
        this.moreTypes ? uQ(YY, 16, QY) : OQ(GQ ? Buffer.from(YY) : new Uint8Array(YY), QY)
      }
    }, {
      pack(YY, QY) {
        let bY = YY.constructor;
        bY !== LQ && this.moreTypes ? uQ(YY, bQ.indexOf(bY.name), QY) : OQ(YY, QY)
      }
    }, {
      pack(YY, QY) {
        let {
          target: bY,
          position: lY
        } = QY(1);
        bY[lY] = 193
      }
    }];
    let NQ = new iQ({
      useRecords: !1
    });
    const IQ = NQ.pack,
      sQ = NQ.pack,
      nQ = iQ,
      {
        NEVER: MQ,
        ALWAYS: aQ,
        DECIMAL_ROUND: XQ,
        DECIMAL_FIT: TQ
      } = CQ,
      RQ = 512,
      SQ = 1024,
      JQ = 2048;
    const kQ = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!YY || "object" !== typeof YY) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const bY = new cY(QY);
        let lY;
        const HY = YY => {
          let QY;
          lY && (YY = Buffer.concat([lY, YY]), lY = void 0);
          try {
            QY = bY.unpackMultiple(YY)
          } catch (HY) {
            if (!HY.incomplete) throw HY;
            lY = YY.slice(HY.lastPosition), QY = HY.values
          }
          return QY
        };
        return "function" === typeof YY[Symbol.iterator] ? function*() {
          for (const QY of YY) yield* HY(QY)
        }() : "function" === typeof YY[Symbol.asyncIterator] ? async function*() {
          for await (const QY of YY) yield* HY(QY)
        }(): void 0
      },
      Yb = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (YY && "object" === typeof YY) {
          if ("function" === typeof YY[Symbol.iterator]) return function*(YY, QY) {
            const bY = new iQ(QY);
            for (const lY of YY) yield bY.pack(lY)
          }(YY, QY);
          if ("function" === typeof YY.then || "function" === typeof YY[Symbol.asyncIterator]) return async function*(YY, QY) {
            const bY = new iQ(QY);
            for await (const lY of YY) yield bY.pack(lY)
          }(YY, QY);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Qb = !1,
      bb = !0
  },
  12423: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      $changes: () => FY,
      $childType: () => xY,
      $decoder: () => pY,
      $deleteByIndex: () => CY,
      $encoder: () => yY,
      $filter: () => ZY,
      $getByIndex: () => fY,
      $numFields: () => jY,
      $refId: () => BY,
      $track: () => VY,
      $values: () => AY,
      ArraySchema: () => bl,
      Callbacks: () => bH,
      ChangeTree: () => wb,
      CollectionSchema: () => vl,
      Decoder: () => Xl,
      Encoder: () => sl,
      FieldBuilder: () => Vl,
      MapSchema: () => Hl,
      Metadata: () => XQ,
      OPERATION: () => HY,
      Reflection: () => Jl,
      ReflectionField: () => Rl,
      ReflectionType: () => Sl,
      Root: () => dl,
      Schema: () => hl,
      SetSchema: () => ql,
      StateCallbackStrategy: () => QH,
      StateView: () => Ol,
      StreamSchema: () => Bl,
      TypeContext: () => UQ,
      createPool: () => HH,
      decode: () => DQ,
      decodeKeyValueOperation: () => Rb,
      decodeSchemaOperation: () => Tb,
      defineCustomTypes: () => mQ,
      defineTypes: () => rl,
      deprecated: () => ml,
      dumpChanges: () => cl,
      encode: () => QQ,
      encodeArray: () => tb,
      encodeIndexedEntry: () => Ob,
      encodeKeyValueOperation: () => Wb,
      encodeMapEntry: () => ub,
      encodeSchemaOperation: () => ib,
      SZ: () => Fl,
      fullStateOnly: () => Dl,
      getDecoderStateCallbacks: () => kl,
      getEncodeDescriptor: () => Yb,
      getRawChangesCallback: () => YH,
      isBuilder: () => yl,
      patchOnly: () => el,
      registerType: () => LQ,
      schema: () => jl,
      t: () => Cl,
      type: () => Gl,
      unreliable: () => Kl,
      view: () => xl
    });
    const lY = 255;
    var HY;

    function vY(YY) {
      Object.defineProperty(YY, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(YY) {
      YY[YY.ADD = 128] = "ADD", YY[YY.REPLACE = 0] = "REPLACE", YY[YY.DELETE = 64] = "DELETE", YY[YY.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", YY[YY.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", YY[YY.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", YY[YY.CLEAR = 10] = "CLEAR", YY[YY.REVERSE = 15] = "REVERSE", YY[YY.MOVE = 32] = "MOVE", YY[YY.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", YY[YY.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(HY || (HY = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const qY = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const YY = "colyseus.symbolRegistry",
        QY = qY[YY] || (qY[YY] = Object.create(null));
      Symbol.for = function(YY) {
        return QY[YY] || (QY[YY] = Symbol(YY))
      }, Symbol.keyFor = function(YY) {
        for (const bY in QY)
          if (QY[bY] === YY) return bY
      }
    }
    const BY = Symbol.for("$refId"),
      VY = "~track",
      yY = "~encoder",
      pY = "~decoder",
      ZY = "~filter",
      fY = "~getByIndex",
      CY = "~deleteByIndex",
      oY = "~resyncPrune",
      FY = Symbol.for("$changes"),
      xY = Symbol.for("$childType"),
      KY = Symbol.for("$proxyTarget"),
      eY = "~onEncodeEnd",
      DY = "~reset",
      GY = "~onDecodeEnd",
      AY = Symbol.for("$values"),
      LY = "~builder",
      mY = "~descriptors",
      PY = "~__encodeDescriptor",
      rY = "~encoders",
      jY = "~__numFields",
      cY = "~__refTypeFieldIndexes",
      hY = "~__viewFieldIndexes",
      wY = "$__fieldIndexesByViewTag",
      dY = "~__unreliableFieldIndexes",
      gY = "~__patchOnlyFieldIndexes",
      zY = "~__fullSyncSkipIndexes",
      iY = "~__fullStateOnlyFieldIndexes",
      uY = "~__streamFieldIndexes",
      OY = "~__streamPriorities";
    let WY;
    try {
      WY = new TextEncoder
    } catch (vH) {}
    const tY = new ArrayBuffer(8),
      EY = new Int32Array(tY),
      UY = new Float32Array(tY),
      NY = new Float64Array(tY),
      IY = new BigInt64Array(tY),
      sY = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(YY, QY) {
        for (var bY = 0, lY = 0, HY = 0, vY = YY.length; HY < vY; HY++)(bY = YY.charCodeAt(HY)) < 128 ? lY += 1 : bY < 2048 ? lY += 2 : bY < 55296 || bY >= 57344 ? lY += 3 : (HY++, lY += 4);
        return lY
      };

    function nY(YY, QY, bY) {
      for (var lY = 0, HY = 0, vY = QY.length; HY < vY; HY++)(lY = QY.charCodeAt(HY)) < 128 ? YY[bY.offset++] = lY : lY < 2048 ? (YY[bY.offset] = 192 | lY >> 6, YY[bY.offset + 1] = 128 | 63 & lY, bY.offset += 2) : lY < 55296 || lY >= 57344 ? (YY[bY.offset] = 224 | lY >> 12, YY[bY.offset + 1] = 128 | lY >> 6 & 63, YY[bY.offset + 2] = 128 | 63 & lY, bY.offset += 3) : (HY++, lY = 65536 + ((1023 & lY) << 10 | 1023 & QY.charCodeAt(HY)), YY[bY.offset] = 240 | lY >> 18, YY[bY.offset + 1] = 128 | lY >> 12 & 63, YY[bY.offset + 2] = 128 | lY >> 6 & 63, YY[bY.offset + 3] = 128 | 63 & lY, bY.offset += 4)
    }

    function MY(YY, QY, bY) {
      YY[bY.offset++] = 255 & QY
    }

    function aY(YY, QY, bY) {
      YY[bY.offset++] = 255 & QY, YY[bY.offset++] = QY >> 8 & 255
    }

    function XY(YY, QY, bY) {
      YY[bY.offset++] = 255 & QY, YY[bY.offset++] = QY >> 8 & 255
    }

    function TY(YY, QY, bY) {
      YY[bY.offset++] = 255 & QY, YY[bY.offset++] = QY >> 8 & 255, YY[bY.offset++] = QY >> 16 & 255, YY[bY.offset++] = QY >> 24 & 255
    }

    function RY(YY, QY, bY) {
      const lY = QY >> 24,
        HY = QY >> 16,
        vY = QY >> 8,
        qY = QY;
      YY[bY.offset++] = 255 & qY, YY[bY.offset++] = 255 & vY, YY[bY.offset++] = 255 & HY, YY[bY.offset++] = 255 & lY
    }

    function SY(YY, QY, bY) {
      const lY = Math.floor(QY / Math.pow(2, 32));
      RY(YY, QY >>> 0, bY), RY(YY, lY, bY)
    }

    function JY(YY, QY, bY) {
      const lY = QY / Math.pow(2, 32) | 0;
      RY(YY, QY >>> 0, bY), RY(YY, lY, bY)
    }

    function kY(YY, QY, bY) {
      UY[0] = QY, TY(YY, EY[0], bY)
    }

    function YQ(YY, QY, bY) {
      NY[0] = QY, TY(YY, EY[0], bY), TY(YY, EY[1], bY)
    }
    const QQ = {
        int8: MY,
        uint8: function(YY, QY, bY) {
          YY[bY.offset++] = 255 & QY
        },
        int16: aY,
        uint16: XY,
        int32: TY,
        uint32: RY,
        int64: SY,
        uint64: JY,
        bigint64: function(YY, QY, bY) {
          IY[0] = BigInt.asIntN(64, QY), TY(YY, EY[0], bY), TY(YY, EY[1], bY)
        },
        biguint64: function(YY, QY, bY) {
          IY[0] = BigInt.asIntN(64, QY), TY(YY, EY[0], bY), TY(YY, EY[1], bY)
        },
        float32: kY,
        float64: YQ,
        boolean: function(YY, QY, bY) {
          YY[bY.offset++] = QY ? 1 : 0
        },
        string: function(YY, QY, bY) {
          QY || (QY = "");
          let lY = sY(QY, "utf8"),
            HY = 0;
          if (lY < 32) YY[bY.offset++] = 160 | lY, HY = 1;
          else if (lY < 256) YY[bY.offset++] = 217, YY[bY.offset++] = lY, HY = 2;
          else if (lY < 65536) YY[bY.offset++] = 218, XY(YY, lY, bY), HY = 3;
          else {
            if (!(lY < 4294967296)) throw new Error("String too long");
            YY[bY.offset++] = 219, RY(YY, lY, bY), HY = 5
          }
          return nY(YY, QY, bY), HY + lY
        },
        number: function YY(QY, bY, lY) {
          return isNaN(bY) ? YY(QY, 0, lY) : isFinite(bY) ? bY !== (0 | bY) ? Math.abs(bY) <= 34028235e31 && (UY[0] = bY, Math.abs(Math.abs(UY[0]) - Math.abs(bY)) < 1e-4) ? (QY[lY.offset++] = 202, kY(QY, bY, lY), 5) : (QY[lY.offset++] = 203, YQ(QY, bY, lY), 9) : bY >= 0 ? bY < 128 ? (QY[lY.offset++] = 255 & bY, 1) : bY < 256 ? (QY[lY.offset++] = 204, QY[lY.offset++] = 255 & bY, 2) : bY < 65536 ? (QY[lY.offset++] = 205, XY(QY, bY, lY), 3) : bY < 4294967296 ? (QY[lY.offset++] = 206, RY(QY, bY, lY), 5) : (QY[lY.offset++] = 207, JY(QY, bY, lY), 9) : bY >= -32 ? (QY[lY.offset++] = 224 | bY + 32, 1) : bY >= -128 ? (QY[lY.offset++] = 208, MY(QY, bY, lY), 2) : bY >= -32768 ? (QY[lY.offset++] = 209, aY(QY, bY, lY), 3) : bY >= -2147483648 ? (QY[lY.offset++] = 210, TY(QY, bY, lY), 5) : (QY[lY.offset++] = 211, SY(QY, bY, lY), 9) : YY(QY, bY > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, lY)
        },
        utf8Write: nY,
        utf8Length: sY
      },
      bQ = new ArrayBuffer(8),
      lQ = new Int32Array(bQ),
      HQ = new Float32Array(bQ),
      vQ = new Float64Array(bQ),
      qQ = new BigUint64Array(bQ),
      BQ = new BigInt64Array(bQ);

    function VQ(YY, QY, bY) {
      bY > YY.length - QY.offset && (bY = YY.length - QY.offset);
      for (var lY = "", HY = 0, vY = QY.offset, qY = QY.offset + bY; vY < qY; vY++) {
        var BY = YY[vY];
        if (0 !== (128 & BY))
          if (192 !== (224 & BY))
            if (224 !== (240 & BY)) {
              if (240 !== (248 & BY)) {
                console.error("decode.utf8Read(): Invalid byte " + BY + " at offset " + vY + ". Skip to end of string: " + (QY.offset + bY));
                break
              }(HY = (7 & BY) << 18 | (63 & YY[++vY]) << 12 | (63 & YY[++vY]) << 6 | 63 & YY[++vY]) >= 65536 ? (HY -= 65536, lY += String.fromCharCode(55296 + (HY >>> 10), 56320 + (1023 & HY))) : lY += String.fromCharCode(HY)
            } else lY += String.fromCharCode((15 & BY) << 12 | (63 & YY[++vY]) << 6 | 63 & YY[++vY]);
        else lY += String.fromCharCode((31 & BY) << 6 | 63 & YY[++vY]);
        else lY += String.fromCharCode(BY)
      }
      return QY.offset += bY, lY
    }

    function yQ(YY, QY) {
      return pQ(YY, QY) << 24 >> 24
    }

    function pQ(YY, QY) {
      return YY[QY.offset++]
    }

    function ZQ(YY, QY) {
      return fQ(YY, QY) << 16 >> 16
    }

    function fQ(YY, QY) {
      return YY[QY.offset++] | YY[QY.offset++] << 8
    }

    function CQ(YY, QY) {
      return YY[QY.offset++] | YY[QY.offset++] << 8 | YY[QY.offset++] << 16 | YY[QY.offset++] << 24
    }

    function oQ(YY, QY) {
      return CQ(YY, QY) >>> 0
    }

    function FQ(YY, QY) {
      return lQ[0] = CQ(YY, QY), HQ[0]
    }

    function xQ(YY, QY) {
      return lQ[0] = CQ(YY, QY), lQ[1] = CQ(YY, QY), vQ[0]
    }

    function KQ(YY, QY) {
      const bY = oQ(YY, QY);
      return CQ(YY, QY) * Math.pow(2, 32) + bY
    }

    function eQ(YY, QY) {
      const bY = oQ(YY, QY);
      return oQ(YY, QY) * Math.pow(2, 32) + bY
    }
    const DQ = {
        utf8Read: VQ,
        int8: yQ,
        uint8: pQ,
        int16: ZQ,
        uint16: fQ,
        int32: CQ,
        uint32: oQ,
        float32: FQ,
        float64: xQ,
        int64: KQ,
        uint64: eQ,
        bigint64: function(YY, QY) {
          return lQ[0] = CQ(YY, QY), lQ[1] = CQ(YY, QY), BQ[0]
        },
        biguint64: function(YY, QY) {
          return lQ[0] = CQ(YY, QY), lQ[1] = CQ(YY, QY), qQ[0]
        },
        boolean: function(YY, QY) {
          return pQ(YY, QY) > 0
        },
        string: function(YY, QY) {
          const bY = YY[QY.offset++];
          let lY;
          return bY < 192 ? lY = 31 & bY : 217 === bY ? lY = pQ(YY, QY) : 218 === bY ? lY = fQ(YY, QY) : 219 === bY && (lY = oQ(YY, QY)), VQ(YY, QY, lY)
        },
        number: function(YY, QY) {
          const bY = YY[QY.offset++];
          return bY < 128 ? bY : 202 === bY ? FQ(YY, QY) : 203 === bY ? xQ(YY, QY) : 204 === bY ? pQ(YY, QY) : 205 === bY ? fQ(YY, QY) : 206 === bY ? oQ(YY, QY) : 207 === bY ? eQ(YY, QY) : 208 === bY ? yQ(YY, QY) : 209 === bY ? ZQ(YY, QY) : 210 === bY ? CQ(YY, QY) : 211 === bY ? KQ(YY, QY) : bY > 223 ? -1 * (255 - bY + 1) : void 0
        },
        stringCheck: function(YY, QY) {
          const bY = YY[QY.offset];
          return bY < 192 && bY > 160 || 217 === bY || 218 === bY || 219 === bY
        }
      },
      GQ = {},
      AQ = new Map;

    function LQ(YY, QY) {
      QY.constructor && (Object.prototype.hasOwnProperty.call(QY, "constructor") && null == QY.constructor[Symbol.metadata] && vY(QY.constructor), AQ.set(QY.constructor, YY), GQ[YY] = QY), QY.encode && (QQ[YY] = QY.encode), QY.decode && (DQ[YY] = QY.decode)
    }

    function mQ(YY) {
      for (const QY in YY) LQ(QY, YY[QY]);
      return YY => Gl(YY)
    }
    const PQ = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function rQ() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function jQ(YY) {
      return YY._stream ??= rQ()
    }

    function cQ(YY, QY, bY) {
      0 === QY.activeViews.size && jQ(YY).broadcastPending.add(bY)
    }

    function hQ(YY, QY, bY, lY) {
      const vY = YY._stream;
      if (void 0 === vY) return !0;
      let qY = !1;
      return vY.broadcastPending.delete(lY) ? qY = !0 : vY.sentBroadcast.delete(lY) && vY.broadcastDeletes.add(lY), QY.forEachActiveView((YY => {
        const QY = vY.pendingByView.get(YY.id);
        if (QY?.has(lY)) return QY.delete(lY), void(qY = !0);
        const BY = vY.sentByView.get(YY.id);
        if (BY?.has(lY)) {
          BY.delete(lY);
          let QY = YY.changes.get(bY);
          void 0 === QY && (QY = new Map, YY.changes.set(bY, QY)), QY.set(lY, HY.DELETE)
        }
      })), qY
    }

    function wQ(YY, QY) {
      const bY = YY._stream?.pendingByView;
      if (void 0 === bY) return !1;
      for (const [lY, HY] of bY)
        if (HY.size > 0 && void 0 !== QY.activeViews.get(lY)?.deref()) return !0;
      return !1
    }

    function dQ(YY) {
      const QY = YY._stream;
      return void 0 !== QY && (QY.broadcastPending.size > 0 || QY.broadcastDeletes.size > 0)
    }

    function gQ(YY, QY, bY) {
      const lY = jQ(YY);
      let HY = lY.pendingByView.get(QY);
      void 0 === HY && (HY = new Set, lY.pendingByView.set(QY, HY)), HY.add(bY)
    }

    function zQ(YY, QY) {
      const bY = YY._stream;
      void 0 !== bY && (bY.pendingByView.delete(QY), bY.sentByView.delete(QY), bY.priorityByView?.delete(QY))
    }
    const iQ = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function uQ(YY) {
      if (null == YY || "object" !== typeof YY) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: QY,
        max: bY
      } = YY;
      if ("number" !== typeof QY || "number" !== typeof bY || !(bY > QY) || !Number.isFinite(QY) || !Number.isFinite(bY)) throw new Error(`t.quantized(): require finite min < max (got min=${QY}, max=${bY}).`);
      const lY = YY.bits ?? 16;
      if (8 !== lY && 16 !== lY && 32 !== lY) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${lY}).`);
      const HY = YY.mode ?? "clamp";
      if ("clamp" !== HY && "wrap" !== HY) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(HY)}).`);
      const vY = "wrap" === HY,
        qY = Math.pow(2, lY);
      return {
        min: QY,
        max: bY,
        bits: lY,
        wrap: vY,
        wire: iQ[lY],
        range: bY - QY,
        span: vY ? qY : QY === -bY ? qY - 2 : qY - 1
      }
    }

    function OQ(YY) {
      return null !== YY && "object" === typeof YY && void 0 !== YY.quantized
    }

    function WQ(YY, QY) {
      if (YY.wrap) {
        if (!Number.isFinite(QY)) return 0;
        const bY = YY.range;
        let lY = (QY - YY.min) % bY;
        lY < 0 && (lY += bY);
        const HY = YY.span;
        return Math.floor(lY / bY * HY + .5) % HY
      }
      if (QY !== QY) return 0;
      const bY = QY < YY.min ? YY.min : QY > YY.max ? YY.max : QY;
      return Math.floor((bY - YY.min) / YY.range * YY.span + .5)
    }

    function tQ(YY, QY) {
      return YY.min + QY / YY.span * YY.range
    }

    function EQ(YY) {
      const QY = QQ[YY.wire];
      return (bY, lY, HY) => QY(bY, WQ(YY, lY), HY)
    }
    class UQ {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(YY) {
        const QY = Object.getPrototypeOf(YY);
        if (QY !== hl) {
          let bY = UQ.inheritedTypes.get(QY);
          bY || (bY = new Set, UQ.inheritedTypes.set(QY, bY)), bY.add(YY)
        }
      }
      static cache(YY) {
        let QY = UQ.cachedContexts.get(YY);
        return QY || (QY = new UQ(YY), UQ.cachedContexts.set(YY, QY)), QY
      }
      constructor(YY) {
        YY && this.discoverTypes(YY)
      }
      has(YY) {
        return this.schemas.has(YY)
      }
      get(YY) {
        return this.types[YY]
      }
      add(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(YY) && (this.types[QY] = YY, null == YY[Symbol.metadata] && XQ.initialize(YY), this.schemas.set(YY, QY), !0)
      }
      getTypeId(YY) {
        return this.schemas.get(YY)
      }
      discoverTypes(YY) {
        if (!this.add(YY)) return;
        UQ.inheritedTypes.get(YY)?.forEach((YY => {
          this.discoverTypes(YY)
        }));
        let QY = YY;
        for (;
          (QY = Object.getPrototypeOf(QY)) && QY !== hl && QY !== Function.prototype;) this.discoverTypes(QY);
        const bY = YY[Symbol.metadata];
        (bY[hY] || bY[uY]) && (this.hasFilters = !0);
        for (const lY in bY) {
          const YY = bY[lY].type;
          if ("string" !== typeof YY && !OQ(YY))
            if ("function" === typeof YY) this.discoverTypes(YY);
            else {
              const QY = Object.values(YY)[0];
              if ("string" === typeof QY) continue;
              this.discoverTypes(QY)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function NQ(YY) {
      const QY = sQ(YY);
      return QY ? {
        complexTypeKlass: GQ[QY],
        childType: YY[QY]
      } : {
        complexTypeKlass: !1,
        childType: YY
      }
    }

    function IQ(YY, QY) {
      const bY = nQ(YY),
        lY = sQ(bY),
        HY = lY && sQ(bY[lY]);
      if (HY) throw new Error(`${QY?`${QY}: `:""}@colyseus/schema: nested collections are not supported ("${lY}" of "${HY}"). Collections can only hold primitive types or Schema classes, wrap the inner ${HY} in a Schema class.`);
      return bY
    }

    function sQ(YY) {
      return "object" === typeof YY && null !== YY ? Object.keys(YY).find((YY => void 0 !== GQ[YY])) : void 0
    }

    function nQ(YY) {
      if ("object" !== typeof YY || null === YY) return YY;
      if (Array.isArray(YY)) return {
        array: nQ(YY[0])
      };
      const QY = function(YY) {
        const QY = Object.keys(YY),
          bY = QY.filter((YY => /\d+/.test(YY)));
        if (bY.length > 0 && bY.length === QY.length / 2 && YY[YY[bY[0]]] == bY[0]) return "number";
        if (QY.length > 0 && QY.every((QY => YY[QY] === QY))) return "string"
      }(YY);
      if (QY) return QY;
      if (OQ(YY)) return "string" === typeof YY.quantized.wire ? YY : {
        quantized: uQ(YY.quantized)
      };
      if (void 0 !== YY.type) return nQ(YY.type);
      const bY = sQ(YY);
      return bY && (YY[bY] = nQ(YY[bY])), YY
    }
    const MQ = [cY, dY, gY, zY, iY, uY, rY];

    function aQ(YY, QY, bY) {
      YY[QY] || Object.defineProperty(YY, QY, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), YY[QY].push(bY)
    }
    const XQ = {
        addField(YY, QY, bY, lY, HY) {
          if (QY >= 63) throw new Error(`Can't define field '${bY}'.\nSchema instances may only have up to 63 fields.`);
          YY[QY] = Object.assign(YY[QY] || {}, {
            type: lY,
            index: QY,
            name: bY
          }), Object.defineProperty(YY, mY, {
            value: YY[mY] || {},
            enumerable: !1,
            configurable: !0
          }), YY[mY][bY] = HY || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(YY, jY, {
            value: QY,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(YY, bY, {
            value: QY,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof YY[QY].type || OQ(YY[QY].type) || (void 0 === YY[cY] && Object.defineProperty(YY, cY, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), YY[cY].push(QY));
          const vY = YY[QY].type;
          if (vY && "object" === typeof vY && void 0 !== vY.stream) {
            if (void 0 !== vY.array) throw new Error(PQ);
            YY[QY].stream = !0, YY[uY] || Object.defineProperty(YY, uY, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), YY[uY].includes(QY) || YY[uY].push(QY);
            const HY = lY?.priority;
            "function" === typeof HY && XQ.setStreamPriority(YY, bY, HY)
          }
        },
        setTag(YY, QY, bY) {
          const lY = YY[QY];
          if (YY[lY].tag = bY, YY[hY] || (Object.defineProperty(YY, hY, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(YY, wY, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), YY[hY].push(lY), bY < 0) YY[wY][bY] || (YY[wY][bY] = []), YY[wY][bY].push(lY);
          else
            for (let HY = bY; HY > 0; HY &= HY - 1) {
              const QY = HY & -HY;
              YY[wY][QY] || (YY[wY][QY] = []), YY[wY][QY].push(lY)
            }
        },
        setUnreliable(YY, QY) {
          const bY = YY[QY];
          if ("string" !== typeof YY[bY].type) throw new Error(`@unreliable cannot be applied to ref-type field "${QY}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          YY[bY].unreliable = !0, YY[dY] || Object.defineProperty(YY, dY, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), YY[dY].push(bY)
        },
        setPatchOnly(YY, QY) {
          const bY = YY[QY];
          if (YY[bY].fullStateOnly) throw new Error(`field "${QY}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          YY[bY].patchOnly = !0, aQ(YY, gY, bY), aQ(YY, zY, bY)
        },
        setDeprecated(YY, QY) {
          const bY = YY[QY];
          YY[bY].deprecated = !0, aQ(YY, zY, bY), Object.defineProperty(YY, bY, {
            value: YY[bY],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(YY, QY) {
          const bY = YY[QY];
          if (YY[bY].patchOnly) throw new Error(`field "${QY}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          YY[bY].fullStateOnly = !0, aQ(YY, iY, bY)
        },
        setStream(YY, QY) {
          const bY = YY[QY];
          YY[bY].stream = !0, YY[uY] || Object.defineProperty(YY, uY, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), YY[uY].push(bY)
        },
        setStreamPriority(YY, QY, bY) {
          const lY = YY[QY];
          YY[OY] || Object.defineProperty(YY, OY, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), YY[OY][lY] = bY
        },
        getStreamPriority: (YY, QY) => YY?.[OY]?.[QY],
        defineField(YY, QY, bY, lY, HY) {
          const vY = IQ(HY, `${YY.name}.${lY}`),
            {
              complexTypeKlass: qY,
              childType: BY
            } = NQ(vY);
          XQ.addField(QY, bY, lY, vY, Ll(lY, bY, BY, qY)), QY[mY][lY] && Object.defineProperty(YY.prototype, lY, QY[mY][lY]), ("string" === typeof vY || OQ(vY)) && (QY[rY] || Object.defineProperty(QY, rY, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), QY[rY][bY] = "string" === typeof vY ? QQ[vY] : EQ(vY.quantized))
        },
        setFields(YY, QY) {
          const bY = YY.prototype.constructor;
          UQ.register(bY);
          const lY = Object.getPrototypeOf(bY),
            HY = lY && lY[Symbol.metadata],
            vY = XQ.initialize(bY);
          bY[VY] || (bY[VY] = hl[VY]), bY[yY] || (bY[yY] = hl[yY]), bY[pY] || (bY[pY] = hl[pY]), bY.prototype.toJSON || (bY.prototype.toJSON = hl.prototype.toJSON);
          let qY = vY[jY] ?? (HY && HY[jY]) ?? -1;
          qY++, vY[rY] || Object.defineProperty(vY, rY, {
            value: HY?.[rY] ? [...HY[rY]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const BY in QY) {
            if (void 0 !== vY[BY]) throw new Error(`@colyseus/schema: Duplicate '${BY}' definition on '${bY.name||"(anonymous)"}'.`);
            XQ.defineField(bY, vY, qY, BY, QY[BY]), qY++
          }
          return YY
        },
        isDeprecated: (YY, QY) => !0 === YY[QY].deprecated,
        initialize(YY) {
          const QY = Object.getPrototypeOf(YY),
            bY = QY[Symbol.metadata];
          let lY = YY[Symbol.metadata] ?? Object.create(null);
          if (QY !== hl && lY === bY && (lY = Object.create(null), bY)) {
            Object.setPrototypeOf(lY, bY), Object.defineProperty(lY, jY, {
              value: bY[jY],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== bY[hY] && (Object.defineProperty(lY, hY, {
              value: [...bY[hY]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(lY, wY, {
              value: {
                ...bY[wY]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const YY of MQ) {
              const QY = bY[YY];
              void 0 !== QY && Object.defineProperty(lY, YY, {
                value: [...QY],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(lY, mY, {
              value: {
                ...bY[mY]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(YY, Symbol.metadata, {
            value: lY,
            writable: !1,
            configurable: !0
          }), lY
        },
        isValidInstance: YY => YY.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(YY.constructor[Symbol.metadata], jY),
        getFields(YY) {
          const QY = YY[Symbol.metadata],
            bY = {};
          for (let lY = 0; lY <= QY[jY]; lY++) bY[QY[lY].name] = QY[lY].type;
          return bY
        },
        hasViewTagAtIndex: (YY, QY) => YY?.[hY]?.includes(QY),
        hasUnreliableAtIndex: (YY, QY) => YY?.[dY]?.includes(QY),
        hasPatchOnlyAtIndex: (YY, QY) => YY?.[gY]?.includes(QY),
        hasFullStateOnlyAtIndex: (YY, QY) => YY?.[iY]?.includes(QY),
        hasStreamAtIndex: (YY, QY) => YY?.[uY]?.includes(QY)
      },
      TQ = (YY, QY, bY) => YY(QY, bY);
    class RQ {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(YY) {
        this.ops = new Uint8Array(Math.max(YY + 1, 1))
      }
      record(YY, QY) {
        const bY = this.ops[YY];
        0 === bY ? this.ops[YY] = QY : (bY === HY.DELETE || bY === HY.ADD && QY === HY.DELETE_AND_ADD) && (this.ops[YY] = HY.DELETE_AND_ADD), YY < 32 ? this.dirtyLow |= 1 << YY : this.dirtyHigh |= 1 << YY - 32
      }
      recordDelete(YY, QY) {
        this.ops[YY] = QY, YY < 32 ? this.dirtyLow |= 1 << YY : this.dirtyHigh |= 1 << YY - 32
      }
      recordRaw(YY, QY) {
        this.record(YY, QY)
      }
      operationAt(YY) {
        const QY = this.ops[YY];
        return 0 === QY ? void 0 : QY
      }
      setOperationAt(YY, QY) {
        this.ops[YY] = QY
      }
      forEach(YY) {
        this.forEachWithCtx(YY, TQ)
      }
      forEachWithCtx(YY, QY) {
        let bY = this.dirtyLow,
          lY = this.dirtyHigh;
        const HY = this.ops;
        for (; 0 !== bY;) {
          const lY = bY & -bY,
            vY = 31 - Math.clz32(lY);
          bY ^= lY, QY(YY, vY, HY[vY])
        }
        for (; 0 !== lY;) {
          const bY = lY & -lY,
            vY = 31 - Math.clz32(bY) + 32;
          lY ^= bY, QY(YY, vY, HY[vY])
        }
      }
      size() {
        return JQ(this.dirtyLow) + JQ(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class SQ {
      IU = new Map;
      pureOps = [];
      record(YY, QY) {
        const bY = this.IU.get(YY);
        void 0 === bY ? this.IU.set(YY, QY) : (bY === HY.DELETE || bY === HY.ADD && QY === HY.DELETE_AND_ADD) && this.IU.set(YY, HY.DELETE_AND_ADD)
      }
      recordDelete(YY, QY) {
        this.IU.set(YY, QY)
      }
      recordRaw(YY, QY) {
        this.IU.set(YY, QY)
      }
      recordPure(YY) {
        this.pureOps.push([this.IU.size, YY])
      }
      operationAt(YY) {
        return this.IU.get(YY)
      }
      setOperationAt(YY, QY) {
        this.IU.has(YY) && this.IU.set(YY, QY)
      }
      forEach(YY) {
        this.forEachWithCtx(YY, TQ)
      }
      forEachWithCtx(YY, QY) {
        const bY = this.pureOps;
        if (bY.length > 0) {
          let lY = 0,
            HY = 0;
          for (const [vY, qY] of this.IU) {
            for (; lY < bY.length && bY[lY][0] <= HY;) {
              const HY = bY[lY++][1];
              QY(YY, -HY, HY)
            }
            QY(YY, vY, qY), HY++
          }
          for (; lY < bY.length;) {
            const HY = bY[lY++][1];
            QY(YY, -HY, HY)
          }
        } else
          for (const [lY, HY] of this.IU) QY(YY, lY, HY)
      }
      size() {
        return this.IU.size + this.pureOps.length
      }
      has() {
        return this.IU.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.IU.clear(), this.pureOps.length = 0
      }
      shift(YY) {
        const QY = new Map;
        for (const [bY, lY] of this.IU) QY.set(bY + YY, lY);
        this.IU = QY
      }
    }

    function JQ(YY) {
      return 16843009 * ((YY = (858993459 & (YY -= YY >>> 1 & 1431655765)) + (YY >>> 2 & 858993459)) + (YY >>> 4) & 252645135) >>> 24
    }

    function kQ(YY) {
      if (void 0 === YY) return 0;
      let QY = 0;
      for (let bY = 0, lY = YY.length; bY < lY; bY++) {
        const lY = YY[bY];
        lY < 32 && (QY |= 1 << lY)
      }
      return QY
    }

    function Yb(YY) {
      const QY = YY.constructor;
      if (Object.prototype.hasOwnProperty.call(QY, PY)) return QY[PY];
      const bY = QY[Symbol.metadata],
        lY = XQ.isValidInstance(YY),
        HY = (bY?.[hY]?.length ?? 0) > 0,
        vY = function(YY) {
          const QY = [],
            bY = [],
            lY = [],
            HY = [],
            vY = YY?.[jY];
          if (void 0 === vY) return {
            names: QY,
            types: bY,
            tags: lY,
            encoders: HY
          };
          const qY = YY[rY];
          for (let BY = 0; BY <= vY; BY++) {
            const vY = YY[BY];
            void 0 !== vY ? (QY[BY] = vY.name, bY[BY] = vY.type, lY[BY] = vY.tag, HY[BY] = qY?.[BY]) : (QY[BY] = void 0, bY[BY] = void 0, lY[BY] = void 0, HY[BY] = void 0)
          }
          return {
            names: QY,
            types: bY,
            tags: lY,
            encoders: HY
          }
        }(bY),
        qY = lY && !HY ? void 0 : QY[ZY],
        BY = {
          encoder: QY[yY],
          filter: qY,
          metadata: bY,
          isSchema: lY,
          filterBitmask: lY ? kQ(bY?.[hY]) : 0,
          hasAnyFullStateOnly: (bY?.[iY]?.length ?? 0) > 0,
          hasAnyUnreliable: (bY?.[dY]?.length ?? 0) > 0,
          hasAnyStream: (bY?.[uY]?.length ?? 0) > 0,
          hasAnyView: HY,
          fullStateOnlyBitmask: kQ(bY?.[iY]),
          unreliableBitmask: kQ(bY?.[dY]),
          streamBitmask: kQ(bY?.[uY]),
          names: vY.names,
          types: vY.types,
          tags: vY.tags,
          encoders: vY.encoders
        };
      return Object.defineProperty(QY, PY, {
        value: BY,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), BY
    }

    function Qb(YY, QY) {
      if (void 0 !== YY.parentRef && QY(YY.parentRef, YY._parentIndex)) return !0;
      for (let bY = YY.extraParents; void 0 !== bY; bY = bY.next)
        if (QY(bY.ref, bY.index)) return !0;
      return !1
    }
    const bb = (YY, QY) => {
        YY.isFieldUnreliable(QY) ? YY.ensureUnreliableRecorder().record(QY, HY.ADD) : YY.record(QY, HY.ADD)
      },
      lb = (YY, QY) => YY(QY);

    function Hb(YY, QY, bY) {
      const lY = YY.refTarget;
      if (void 0 !== lY[xY]) {
        if (YY.isPatchOnly) return;
        if (Array.isArray(lY.items)) {
          const YY = lY.items;
          for (let lY = 0, HY = YY.length; lY < HY; lY++) void 0 !== YY[lY] && bY(QY, lY)
        } else if (void 0 !== lY.journal)
          for (const [YY, HY] of lY.journal.keyByIndex) lY.$items.has(HY) && bY(QY, YY);
        else if (void 0 !== lY.$items)
          for (const YY of lY.$items.keys()) bY(QY, YY)
      } else {
        const HY = YY.metadata;
        if (!HY) return;
        const vY = HY[jY] ?? -1,
          qY = HY[zY],
          BY = YY.encDescriptor.names;
        for (let YY = 0; YY <= vY; YY++) {
          const HY = BY[YY];
          if (void 0 === HY) continue;
          if (qY && qY.includes(YY)) continue;
          const vY = lY[HY];
          void 0 !== vY && null !== vY && bY(QY, YY)
        }
      }
    }

    function vb(YY, QY, bY, lY) {
      ! function(YY, QY, bY) {
        if (!QY) return;
        const lY = QY[FY],
          HY = !lY._isSchema;
        let vY;
        HY ? (QY = lY.parent, bY = lY.parentIndex, vY = QY?.[FY].metadata) : vY = lY.metadata;
        const qY = (vY?.[gY]?.includes(bY) ? Pb : 0) | (vY?.[iY]?.includes(bY) ? rb : 0),
          BY = lY.flags & hb | qY,
          VY = YY.flags;
        YY.flags = VY | BY;
        BY & ~VY & rb && (YY.reset(), YY.unreliableRecorder?.reset());
        const yY = YY.root?.types;
        if (!yY?.hasFilters) return;
        const pY = vY?.[hY]?.includes(bY) ?? !1,
          ZY = vY?.[uY]?.includes(bY) ?? !1,
          fY = lY.isFiltered || pY || ZY;
        if (YY.isFiltered = fY, ZY && !HY) {
          YY.isStreamCollection = !0;
          const QY = jQ(YY.ref);
          if (void 0 === QY.priority) {
            const YY = XQ.getStreamPriority(vY, bY);
            void 0 !== YY && (QY.priority = YY)
          }
          YY.root?.registerStream(YY.ref)
        }
        if (fY) {
          const QY = Bb(YY);
          YY.isVisibilitySharedWithParent = lY.isFiltered && QY && !ZY && (!pY || HY && vY[bY].tag !== ol)
        }
      }(YY, QY, bY), YY.isFullStateOnly || (YY.has() && YY.root?.enqueueChangeTree(YY), YY.unreliableRecorder?.has() && YY.root?.enqueueUnreliable(YY), YY.has() || YY.unreliableRecorder?.has() || YY.root?.enqueueChangeTree(YY))
    }

    function qb(YY) {
      const QY = YY.pendingFilterRefresh;
      for (let bY = 0; bY < QY.length; bY++) {
        const YY = QY[bY];
        0 !== (YY.flags & cb) && Vb(YY)
      }
      QY.length = 0
    }

    function Bb(YY) {
      return YY._isSchema || "string" !== typeof YY.refTarget[xY]
    }

    function Vb(YY) {
      YY.flags &= ~cb;
      const QY = YY.root;
      if (void 0 === QY || void 0 === YY.parentRef) return;
      const bY = Bb(YY);
      let lY = Cb(YY, YY.parentRef, YY._parentIndex, bY);
      for (let vY = YY.extraParents; void 0 !== vY && lY !== fb; vY = vY.next) lY |= Cb(YY, vY.ref, vY.index, bY);
      if (0 === lY) return;
      YY.isVisibilitySharedWithParent = 0 !== (lY & Zb);
      const HY = 0 === (lY & pb);
      HY !== YY.isFiltered && (YY.isFiltered = HY, HY || YY.isFullStateOnly || (YY.forEachLiveWithCtx(YY, bb), YY.has() && QY.enqueueChangeTree(YY), YY.unreliableRecorder?.has() && QY.enqueueUnreliable(YY)), YY.forEachChildWithCtx(YY, ob))
    }
    const yb = 1,
      pb = 2,
      Zb = 4,
      fb = yb | pb | Zb;

    function Cb(YY, QY, bY, lY) {
      const HY = QY[FY];
      if (HY.root !== YY.root || ! function(YY, QY, bY) {
          const lY = QY.refTarget;
          if (QY.isArray) {
            const QY = lY.items,
              HY = QY[bY];
            if (void 0 !== HY && HY[FY] === YY) return !0;
            for (let bY = 0, lY = QY.length; bY < lY; bY++) {
              const lY = QY[bY];
              if (void 0 !== lY && lY[FY] === YY) return !0
            }
            return !1
          }
          const HY = QY.getValue(bY);
          return void 0 !== HY && HY[FY] === YY
        }(YY, HY, bY)) return 0;
      HY.flags & cb && Vb(HY);
      let vY = yb;
      if (HY._isSchema) {
        void 0 !== HY.encDescriptor.tags[bY] || HY.isFieldStream(bY) || (HY.isFiltered ? lY && (vY |= Zb) : vY |= pb)
      } else if (HY.isFiltered) {
        if (lY && !HY.isStreamCollection) {
          const YY = HY.parent?.[FY];
          (YY?._isSchema ? YY.encDescriptor.tags[HY.parentIndex] : void 0) !== ol && (vY |= Zb)
        }
      } else vY |= pb;
      return vY
    }
    const ob = (YY, QY, bY) => {
      Vb(QY)
    };

    function Fb(YY, QY, bY, lY) {
      if (YY.addParent(QY, lY), !bY) return;
      const HY = bY.add(YY);
      bY !== YY.root && (YY.root = bY, vb(YY, QY, lY));
      const vY = QY?.[FY];
      if (void 0 !== vY && void 0 !== vY.subscribedViews && void 0 !== QY[xY] && function(YY, QY, bY, lY) {
          const HY = YY.subscribedViews;
          if (void 0 === HY) return;
          const vY = YY.isStreamCollection,
            qY = vY ? YY.ref : void 0,
            BY = vY ? void 0 : bY[FY];
          for (let VY = 0, yY = HY.length; VY < yY; VY++) {
            let YY = HY[VY];
            for (; 0 !== YY;) {
              const bY = YY & -YY;
              YY ^= bY;
              const yY = 32 * VY + (31 - Math.clz32(bY)),
                pY = lY.activeViews.get(yY),
                ZY = pY?.deref();
              void 0 !== ZY ? vY ? gQ(qY, yY, QY) : void 0 !== BY && ZY.markVisible(BY) : HY[VY] &= ~bY
            }
          }
        }(vY, lY, YY.ref, bY), HY) {
        let QY = Db[Gb];
        void 0 === QY && (QY = {
          parentRef: void 0,
          root: void 0
        }, Db[Gb] = QY), QY.parentRef = YY.ref, QY.root = bY, Gb++, Kb(YY, QY, Ab), Gb--
      }
    }

    function xb(YY, QY, bY) {
      YY(QY, bY)
    }

    function Kb(YY, QY, bY) {
      const lY = YY.refTarget;
      if (lY[xY]) {
        if ("string" !== typeof lY[xY]) {
          const YY = lY.items;
          if (void 0 !== YY)
            for (let lY = 0, HY = YY.length; lY < HY; lY++) {
              const HY = YY[lY];
              HY && bY(QY, HY[FY], lY)
            } else {
              const YY = lY.$items,
                HY = lY._collectionIndexes;
              for (const lY of YY.keys()) {
                const vY = YY.get(lY);
                vY && bY(QY, vY[FY], HY?.[lY] ?? lY)
              }
            }
        }
      } else {
        const HY = YY.metadata,
          vY = HY?.[cY];
        if (!vY) return;
        const qY = YY.encDescriptor.names;
        for (let YY = 0, BY = vY.length; YY < BY; YY++) {
          const HY = vY[YY],
            BY = lY[qY[HY]];
          BY && bY(QY, BY[FY], HY)
        }
      }
    }

    function eb(YY, QY, bY) {
      QY.root !== YY ? QY.setRoot(YY) : YY.add(QY)
    }
    const Db = [];
    let Gb = 0;

    function Ab(YY, QY, bY) {
      if (QY.root === YY.root) return YY.root.add(QY), void YY.root.moveNextToParent(QY);
      QY.setParent(YY.parentRef, YY.root, bY)
    }

    function Lb(YY, QY, bY) {
      const lY = (3 & bY) << 3;
      return bY < 4 ? YY >>> lY & 255 : QY >>> lY & 255
    }
    const mb = (YY, QY, bY) => YY(QY, bY);
    const Pb = 16,
      rb = 32,
      jb = 128,
      cb = 256,
      hb = Pb | rb;
    class wb {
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
      set isFiltered(YY) {
        this.flags = YY ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(YY) {
        this.flags = YY ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(YY) {
        this.flags = YY ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(YY) {
        this.flags = YY ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Pb)
      }
      set isPatchOnly(YY) {
        this.flags = YY ? this.flags | Pb : this.flags & ~Pb
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & rb)
      }
      set isFullStateOnly(YY) {
        this.flags = YY ? this.flags | rb : this.flags & ~rb
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(YY) {
        this.flags = YY ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & jb)
      }
      set needsRestage(YY) {
        this.flags = YY ? this.flags | jb : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new RQ(this.metadata?.[jY] ?? 0) : new SQ), this.unreliableRecorder
      }
      isFieldUnreliable(YY) {
        const QY = this.encDescriptor;
        return !!QY.hasAnyUnreliable && (YY < 32 ? 0 !== (QY.unreliableBitmask & 1 << YY) : XQ.hasUnreliableAtIndex(this.metadata, YY))
      }
      isFieldFullStateOnly(YY) {
        if (this.isFullStateOnly) return !0;
        const QY = this.encDescriptor;
        return !!QY.hasAnyFullStateOnly && (YY < 32 ? 0 !== (QY.fullStateOnlyBitmask & 1 << YY) : XQ.hasFullStateOnlyAtIndex(this.metadata, YY))
      }
      isFieldStream(YY) {
        const QY = this.encDescriptor;
        return !!QY.hasAnyStream && (YY < 32 ? 0 !== (QY.streamBitmask & 1 << YY) : XQ.hasStreamAtIndex(this.metadata, YY))
      }
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
        this.ref = YY, this.refTarget = QY;
        const bY = Yb(YY);
        this.encDescriptor = bY, this.metadata = bY.metadata;
        const lY = bY.isSchema;
        if (this._isSchema = lY, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, lY) {
          const YY = this.metadata?.[jY] ?? 0;
          YY > 7 && (this.ops = new Uint8Array(YY + 1))
        } else this.collDirty = new Map
      }
      _opAt(YY) {
        const QY = this.ops;
        if (void 0 !== QY) return QY[YY];
        const bY = (3 & YY) << 3;
        return YY < 4 ? this.opsLow >>> bY & 255 : this.opsHigh >>> bY & 255
      }
      _opPut(YY, QY) {
        const bY = this.ops;
        if (void 0 !== bY) return void(bY[YY] = QY);
        const lY = (3 & YY) << 3,
          HY = ~(255 << lY);
        YY < 4 ? this.opsLow = this.opsLow & HY | QY << lY : this.opsHigh = this.opsHigh & HY | QY << lY
      }
      _markDirty(YY) {
        YY < 32 ? this.dirtyLow |= 1 << YY : this.dirtyHigh |= 1 << YY - 32
      }
      record(YY, QY) {
        if (this._isSchema) {
          const bY = this._opAt(YY);
          0 === bY ? this._opPut(YY, QY) : (bY === HY.DELETE || bY === HY.ADD && QY === HY.DELETE_AND_ADD) && this._opPut(YY, HY.DELETE_AND_ADD), this._markDirty(YY)
        } else {
          const bY = this.collDirty,
            lY = bY.get(YY);
          let vY;
          vY = void 0 === lY ? QY : lY === HY.DELETE || lY === HY.ADD && QY === HY.DELETE_AND_ADD ? HY.DELETE_AND_ADD : lY, bY.set(YY, vY)
        }
      }
      recordDelete(YY, QY) {
        this._isSchema ? (this._opPut(YY, QY), this._markDirty(YY)) : this.collDirty.set(YY, QY)
      }
      recordRaw(YY, QY) {
        this._isSchema ? (this._opPut(YY, QY), this._markDirty(YY)) : this.collDirty.set(YY, QY)
      }
      recordPure(YY) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, YY])
      }
      operationAt(YY) {
        if (this._isSchema) {
          const QY = this._opAt(YY);
          return 0 === QY ? void 0 : QY
        }
        return this.collDirty.get(YY)
      }
      setOperationAt(YY, QY) {
        if (this._isSchema) this._opPut(YY, QY);
        else {
          const bY = this.collDirty;
          bY.has(YY) && bY.set(YY, QY)
        }
      }
      forEach(YY) {
        this.forEachWithCtx(YY, mb)
      }
      forEachWithCtx(YY, QY) {
        if (this._isSchema) {
          let bY = this.dirtyLow,
            lY = this.dirtyHigh;
          const HY = this.ops;
          if (void 0 !== HY) {
            for (; 0 !== bY;) {
              const lY = bY & -bY,
                vY = 31 - Math.clz32(lY);
              bY ^= lY, QY(YY, vY, HY[vY])
            }
            for (; 0 !== lY;) {
              const bY = lY & -lY,
                vY = 31 - Math.clz32(bY) + 32;
              lY ^= bY, QY(YY, vY, HY[vY])
            }
          } else {
            const lY = this.opsLow,
              HY = this.opsHigh;
            for (; 0 !== bY;) {
              const vY = bY & -bY,
                qY = 31 - Math.clz32(vY);
              bY ^= vY, QY(YY, qY, Lb(lY, HY, qY))
            }
          }
          return
        }
        const bY = this.collDirty,
          lY = this.collPureOps;
        if (void 0 !== lY && lY.length > 0) {
          let HY = 0,
            vY = 0;
          for (const [qY, BY] of bY) {
            for (; HY < lY.length && lY[HY][0] <= vY;) {
              const bY = lY[HY++][1];
              QY(YY, -bY, bY)
            }
            QY(YY, qY, BY), vY++
          }
          for (; HY < lY.length;) {
            const bY = lY[HY++][1];
            QY(YY, -bY, bY)
          }
        } else
          for (const [HY, vY] of bY) QY(YY, HY, vY)
      }
      size() {
        return this._isSchema ? JQ(this.dirtyLow) + JQ(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(YY, QY) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const bY = this.collDirty,
          lY = new Map,
          vY = !this.paused && !this.isFullStateOnly;
        if (YY > 0)
          for (const [HY, qY] of bY) HY < YY && lY.set(HY, qY);
        if (vY)
          for (let qY = 0; qY < QY; qY++) lY.set(YY + qY, HY.ADD);
        for (const [HY, qY] of bY) HY >= YY && lY.set(HY + QY, qY);
        this.collDirty = lY, vY && this.root?.enqueueChangeTree(this)
      }
      removeAt(YY, QY) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const bY = this.collDirty,
          lY = YY + QY;
        let HY = !1;
        for (const qY of bY.keys())
          if (qY >= lY) {
            HY = !0;
            break
          } if (!HY) {
          for (let QY = YY; QY < lY; QY++) bY.delete(QY);
          return
        }
        const vY = new Map;
        for (const [qY, BY] of bY) qY < YY ? vY.set(qY, BY) : qY >= lY && vY.set(qY - QY, BY);
        this.collDirty = vY
      }
      unshift(YY) {
        this.insertAt(0, YY)
      }
      setRoot(YY) {
        ! function(YY, QY) {
          YY.root = QY;
          const bY = QY.add(YY);
          vb(YY, YY.parent, YY.parentIndex), bY && Kb(YY, QY, eb)
        }(this, YY)
      }
      setParent(YY, QY, bY) {
        Fb(this, YY, QY, bY)
      }
      forEachChild(YY) {
        Kb(this, YY, xb)
      }
      forEachChildWithCtx(YY, QY) {
        Kb(this, YY, QY)
      }
      forEachLive(YY) {
        Hb(this, YY, lb)
      }
      forEachLiveWithCtx(YY, QY) {
        Hb(this, YY, QY)
      }
      operation(YY) {
        this.paused || this.isFullStateOnly || (this.recordPure(YY), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(YY, QY, bY) {
        if (!this.paused && !this.isFieldFullStateOnly(YY)) {
          if (this.isFieldUnreliable(YY) && !this.isNew) {
            const lY = this.ensureUnreliableRecorder();
            return bY ? lY.recordRaw(YY, QY) : lY.record(YY, QY), void this.root?.enqueueUnreliable(this)
          }
          bY ? this.recordRaw(YY, QY) : this.record(YY, QY), this.root?.enqueueChangeTree(this)
        }
      }
      change(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY.ADD;
        this._routeAndRecord(YY, QY, !1)
      }
      indexedOperation(YY, QY) {
        this._routeAndRecord(YY, QY, !0)
      }
      getChange(YY) {
        return this.operationAt(YY)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(YY) {
        const QY = this.paused;
        this.paused = !0;
        try {
          return YY()
        } finally {
          this.paused = QY
        }
      }
      markDirty(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY.ADD;
        const bY = this.paused;
        this.paused = !1;
        try {
          this.change(YY, QY)
        } finally {
          this.paused = bY
        }
      }
      getValue(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[fY](YY, QY)
      }
      delete(YY, QY) {
        if (void 0 === YY) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${YY}'`)
          } catch (vH) {
            console.warn(vH)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(YY)) return this.getValue(YY);
        const bY = this.isFieldUnreliable(YY) && !this.isNew;
        bY ? this.ensureUnreliableRecorder().recordDelete(YY, QY ?? HY.DELETE) : this.recordDelete(YY, QY ?? HY.DELETE);
        const lY = this.getValue(YY);
        return lY && lY[FY] && this.root?.remove(lY[FY]), bY ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), lY
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[eY]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[eY]?.()
      }
      discard() {
        this._isSchema || this.refTarget[eY]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const YY = YY => {
          if (YY < 0) return;
          const QY = this.getValue(YY);
          QY && QY[FY] && QY[FY].discardAll()
        };
        this.forEach(YY), this.unreliableRecorder?.forEach(YY), this.discard()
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
      addParent(YY, QY) {
        ! function(YY, QY, bY) {
          if (YY.parentRef) {
            if (YY.parentRef[FY] === QY[FY]) return void(YY._parentIndex = bY);
            if (Qb(YY, ((YY, bY) => YY[FY] === QY[FY]))) return void(YY._parentIndex = bY)
          }
          void 0 === YY.parentRef ? (YY.parentRef = QY, YY._parentIndex = bY) : (YY.extraParents = {
            ref: YY.parentRef,
            index: YY._parentIndex,
            next: YY.extraParents
          }, YY.parentRef = QY, YY._parentIndex = bY)
        }(this, YY, QY)
      }
      setParentIndex(YY, QY) {
        ! function(YY, QY, bY) {
          if (void 0 !== YY.extraParents)
            if (YY.parentRef[FY] !== QY[FY]) {
              for (let lY = YY.extraParents; void 0 !== lY; lY = lY.next)
                if (lY.ref[FY] === QY[FY]) return void(lY.index = bY)
            } else YY._parentIndex = bY;
          else YY._parentIndex = bY
        }(this, YY, QY)
      }
      removeParent() {
        return function(YY, QY) {
          if (YY.parentRef && YY.parentRef[FY] === QY[FY]) return YY.extraParents ? (YY.parentRef = YY.extraParents.ref, YY._parentIndex = YY.extraParents.index, YY.extraParents = YY.extraParents.next) : (YY.parentRef = void 0, YY._parentIndex = void 0), !0;
          let bY = YY.extraParents,
            lY = null;
          for (; bY;) {
            if (bY.ref[FY] === QY[FY]) return lY ? lY.next = bY.next : YY.extraParents = bY.next, !0;
            lY = bY, bY = bY.next
          }
          return void 0 === YY.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(YY) {
        return function(YY, QY) {
          if (void 0 !== YY.parentRef && QY(YY.parentRef, YY._parentIndex)) return {
            ref: YY.parentRef,
            index: YY._parentIndex
          };
          for (let bY = YY.extraParents; void 0 !== bY; bY = bY.next)
            if (QY(bY.ref, bY.index)) return {
              ref: bY.ref,
              index: bY.index
            }
        }(this, YY)
      }
      hasParent(YY) {
        return Qb(this, YY)
      }
      indexInParent(YY) {
        return function(YY, QY) {
          if (YY.parentRef && YY.parentRef[FY] === QY[FY]) return YY._parentIndex;
          for (let bY = YY.extraParents; void 0 !== bY; bY = bY.next)
            if (bY.ref[FY] === QY[FY]) return bY.index
        }(this, YY)
      }
      getAllParents() {
        return function(YY) {
          const QY = [];
          YY.parentRef && QY.push({
            ref: YY.parentRef,
            index: YY._parentIndex
          });
          let bY = YY.extraParents;
          for (; bY;) QY.push({
            ref: bY.ref,
            index: bY.index
          }), bY = bY.next;
          return QY
        }(this)
      }
    }
    class db {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(YY) {
        this.ref = YY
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
      untracked(YY) {
        return YY()
      }
      markDirty() {}
      forEachChild(YY) {
        const QY = this.ref;
        if (QY[xY]) {
          if ("string" !== typeof QY[xY])
            for (const [bY, lY] of QY.entries()) lY && YY(lY[FY], QY._collectionIndexes?.[bY] ?? bY);
          return
        }
        const bY = QY.constructor,
          lY = bY?.[Symbol.metadata];
        if (!lY) return;
        const HY = lY[cY] ?? [];
        for (let vY = 0; vY < HY.length; vY++) {
          const bY = HY[vY],
            qY = QY[lY[bY].name];
          qY && YY(qY[FY], bY)
        }
      }
      forEachChildWithCtx(YY, QY) {
        this.forEachChild(((bY, lY) => QY(YY, bY, lY)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function gb(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
      var bY;
      Object.defineProperty(YY, FY, {
        value: (bY = QY, new db(bY)),
        enumerable: !1,
        writable: !0
      })
    }

    function zb(YY, QY, bY, lY, vY, qY, VY) {
      void 0 !== VY ? VY(QY, lY, qY) : "string" === typeof bY ? QQ[bY]?.(QY, lY, qY) : null != bY[Symbol.metadata] ? (QQ.number(QY, lY[BY], qY), (vY & HY.ADD) === HY.ADD && YY.tryEncodeTypeId(QY, bY, lY.constructor, qY)) : QQ.number(QY, lY[BY], qY)
    }
    const ib = function(YY, QY, bY, lY, vY, qY, BY, VY) {
        if (QY[qY.offset++] = 255 & (lY | vY), vY === HY.DELETE) return;
        const yY = bY.encDescriptor,
          pY = bY.ref,
          ZY = pY[AY][lY] ?? pY[yY.names[lY]];
        zb(YY, QY, yY.types[lY], ZY, vY, qY, yY.encoders[lY])
      },
      ub = function(YY, QY, bY, lY, vY, qY) {
        if (QY[qY.offset++] = 255 & vY, QQ.number(QY, lY, qY), vY === HY.DELETE) return;
        const BY = bY.ref;
        if ((vY & HY.ADD) === HY.ADD) {
          const YY = BY.$indexes.get(lY);
          QQ.string(QY, YY, qY)
        }
        zb(YY, QY, BY[xY], BY[fY](lY), vY, qY)
      },
      Ob = function(YY, QY, bY, lY, vY, qY) {
        if (QY[qY.offset++] = 255 & vY, QQ.number(QY, lY, qY), vY === HY.DELETE) return;
        const BY = bY.ref;
        zb(YY, QY, BY[xY], BY[fY](lY), vY, qY)
      },
      Wb = function(YY, QY, bY, lY, vY, qY) {
        const BY = bY.ref;
        (vY & HY.ADD) === HY.ADD && "function" === typeof BY.set ? ub(YY, QY, bY, lY, vY, qY) : Ob(YY, QY, bY, lY, vY, qY)
      },
      tb = function(YY, QY, bY, lY, vY, qY, VY, yY) {
        const pY = bY.refTarget,
          ZY = pY[xY],
          CY = "string" !== typeof ZY;
        let oY;
        if (yY && bY.isFiltered && CY) {
          const YY = pY.tmpItems[lY];
          if (!YY) return;
          if (oY = YY[BY], vY === HY.DELETE) vY = HY.DELETE_BY_REFID;
          else if ((vY & HY.ADD) === HY.ADD) vY = HY.ADD_BY_REFID;
          else if ((vY & HY.MOVE) === HY.MOVE) return
        } else if (vY === HY.DELETE && CY) {
          const YY = pY.tmpItems[lY];
          if (!YY) return;
          oY = YY[BY], vY = HY.DELETE_BY_REFID
        } else oY = lY;
        if (QY[qY.offset++] = 255 & vY, QQ.number(QY, oY, qY), vY === HY.DELETE || vY === HY.DELETE_BY_REFID) return;
        zb(YY, QY, ZY, pY[fY](lY, VY), vY, qY)
      };

    function Eb(YY, QY, bY, lY, vY, qY, VY) {
      const yY = YY.resyncVisited;
      let pY = yY.get(YY.currentRefId);
      if (void 0 === pY && yY.set(YY.currentRefId, pY = new Set), pY.add(lY), void 0 !== vY && bY === HY.ADD && vY !== qY) {
        const bY = vY[BY];
        void 0 !== bY && (YY.root.removeRef(bY), VY?.push({
          ref: QY,
          refId: YY.currentRefId,
          op: HY.DELETE,
          dynamicIndex: lY,
          value: void 0,
          previousValue: vY
        }))
      }
    }

    function Ub(YY, QY, bY, lY) {
      const HY = QY[BY];
      if (void 0 === HY || bY.has(HY)) return;
      bY.add(HY);
      const vY = QY.constructor[Symbol.metadata],
        qY = vY?.[cY];
      if (void 0 === qY) return;
      const VY = vY[gY];
      for (let BY = 0; BY < qY.length; BY++) {
        const HY = qY[BY];
        if (void 0 !== VY && VY.includes(HY)) continue;
        const yY = vY[HY],
          pY = QY[yY.name];
        pY && (hl.is(yY.type) ? Ub(YY, pY, bY, lY) : Nb(YY, pY, bY, lY))
      }
    }

    function Nb(YY, QY, bY, lY) {
      const vY = QY[KY] ?? QY,
        qY = vY[BY];
      if (void 0 === qY || bY.has(qY)) return;
      bY.add(qY);
      const VY = YY.resyncVisited.get(qY);
      if (void 0 === VY) return;
      const yY = YY.root;
      vY[oY](VY, ((YY, bY) => {
        lY?.push({
          ref: QY,
          refId: qY,
          op: HY.DELETE,
          dynamicIndex: bY,
          value: void 0,
          previousValue: YY
        });
        const vY = YY?.[BY];
        void 0 !== vY && yY.removeRef(vY)
      }), (QY => {
        hl.isSchema(QY) && Ub(YY, QY, bY, lY)
      }))
    }
    const Ib = 1,
      sb = 2,
      nb = 3,
      Mb = 4,
      ab = 5;

    function Xb(YY, QY, bY, lY, vY, qY, VY, yY, pY) {
      const ZY = YY.root;
      let fY;
      if ((QY & HY.DELETE) === HY.DELETE) {
        const YY = vY?.[BY];
        void 0 !== YY && ZY.removeRef(YY), QY !== HY.DELETE_AND_ADD && bY[CY](lY), fY = void 0
      }
      if (QY === HY.DELETE);
      else if ("string" === typeof qY) fY = DQ[qY](VY, yY);
      else if (OQ(qY)) fY = function(YY, QY, bY) {
        return tQ(YY, (0, DQ[YY.wire])(QY, bY))
      }(qY.quantized, VY, yY);
      else if (hl.is(qY)) {
        const bY = DQ.number(VY, yY);
        if (fY = ZY.refs.get(bY), (QY & HY.ADD) === HY.ADD) {
          const lY = YY.getInstanceType(VY, yY, qY);
          fY || (fY = YY.createInstanceOfType(lY)), ZY.addRef(bY, fY, fY !== vY || QY === HY.DELETE_AND_ADD && fY === vY)
        }
      } else {
        const bY = (oY = Object.keys(qY)[0], GQ[oY]),
          lY = DQ.number(VY, yY);
        null !== YY.resyncVisited && function(YY, QY) {
          const bY = YY.resyncVisited;
          bY.has(QY) || bY.set(QY, new Set)
        }(YY, lY);
        const CY = ZY.refs.has(lY) ? vY || ZY.refs.get(lY) : bY.constructor.initializeForDecoder();
        if (fY = CY.clone(!0), fY[xY] = Object.values(qY)[0], vY) {
          let YY = vY[BY];
          if (void 0 !== YY && lY !== YY) {
            (QY & HY.DELETE) !== HY.DELETE && ZY.removeRef(YY);
            const bY = vY.entries();
            let lY;
            for (;
              (lY = bY.next()) && !lY.done;) {
              const [QY, bY] = lY.value;
              "object" === typeof bY && (YY = bY[BY]), pY?.push({
                ref: vY,
                refId: YY,
                op: HY.DELETE,
                field: QY,
                value: void 0,
                previousValue: bY
              })
            }
          }
        }
        ZY.addRef(lY, fY, CY !== vY || QY === HY.DELETE_AND_ADD && CY === vY)
      }
      var oY;
      return fY
    }
    const Tb = function(YY, QY, bY, lY, HY) {
        const vY = QY[bY.offset++],
          qY = lY.constructor[Symbol.metadata],
          BY = vY >> 6 << 6,
          VY = vY % (BY || 255),
          yY = qY[VY];
        if (void 0 === yY) return console.warn("@colyseus/schema: field not defined at", {
          index: VY,
          ref: lY.constructor.name,
          metadata: qY
        }), -1;
        const pY = !0 === yY.deprecated,
          ZY = pY ? void 0 : lY[fY](VY),
          CY = Xb(YY, BY, lY, VY, ZY, yY.type, QY, bY, HY);
        pY || (null !== CY && void 0 !== CY && (lY[yY.name] = CY), ZY !== CY && HY?.push({
          ref: lY,
          refId: YY.currentRefId,
          op: BY,
          field: yY.name,
          value: CY,
          previousValue: ZY
        }))
      },
      Rb = function(YY, QY, bY, lY, vY) {
        const qY = lY[KY] ?? lY,
          BY = QY[bY.offset++];
        if (BY === HY.CLEAR) return YY.removeChildRefs(qY, vY), void qY.clear();
        const VY = DQ.number(QY, bY),
          yY = qY[xY],
          pY = qY.constructor.COLLECTION_KIND;
        let ZY;
        (BY & HY.ADD) === HY.ADD ? pY === Ib ? (ZY = DQ.string(QY, bY), qY.setIndex(VY, ZY)) : ZY = VY : ZY = qY.getIndex(VY);
        const CY = qY[fY](VY),
          oY = Xb(YY, BY, lY, VY, CY, yY, QY, bY, vY);
        if (null !== YY.resyncVisited && Eb(YY, lY, BY, ZY, CY, oY, vY), null !== oY && void 0 !== oY) switch (pY) {
          case Ib:
            qY.$items.set(ZY, oY);
            break;
          case sb:
            qY.$setAt(VY, oY, null !== YY.resyncVisited && BY === HY.ADD ? HY.REPLACE : BY);
            break;
          case nb:
          case Mb:
          case ab:
            qY.$items.has(VY) || (qY.$items.set(VY, oY), "number" === typeof qY.$refId && VY >= qY.$refId && (qY.$refId = VY + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${qY.constructor?.name} \u2014 item at index ${VY} was not stored.`)
        }
        CY !== oY && vY?.push({
          ref: lY,
          refId: YY.currentRefId,
          op: BY,
          dynamicIndex: ZY,
          value: oY,
          previousValue: CY
        })
      },
      Sb = function(YY, QY, bY, lY, vY) {
        const qY = lY[KY] ?? lY;
        let BY, VY = QY[bY.offset++];
        if (VY === HY.CLEAR) return YY.removeChildRefs(qY, vY), void qY.clear();
        if (VY === HY.REVERSE) return void qY.items.reverse();
        if (VY === HY.DELETE_BY_REFID) {
          const VY = DQ.number(QY, bY),
            yY = YY.root.refs.get(VY);
          if (void 0 === yY) return;
          if (YY.root.removeRef(VY), BY = qY.findIndex((YY => YY === yY)), -1 === BY) return;
          return qY[CY](BY), void vY?.push({
            ref: lY,
            refId: YY.currentRefId,
            op: HY.DELETE,
            dynamicIndex: BY,
            value: void 0,
            previousValue: yY
          })
        }
        if (VY === HY.ADD_BY_REFID) {
          const lY = DQ.number(QY, bY),
            HY = YY.root.refs.get(lY);
          HY && (BY = qY.findIndex((YY => YY === HY))), -1 !== BY && void 0 !== BY || (BY = qY.length)
        } else BY = DQ.number(QY, bY);
        const yY = qY[xY];
        let pY = BY;
        const ZY = qY.items[BY],
          fY = Xb(YY, VY, lY, BY, ZY, yY, QY, bY, vY);
        null !== YY.resyncVisited && Eb(YY, lY, VY, BY, ZY, fY, vY), null !== fY && void 0 !== fY && fY !== ZY && qY.$setAt(BY, fY, null !== YY.resyncVisited && VY === HY.ADD ? HY.REPLACE : VY), ZY !== fY && vY?.push({
          ref: lY,
          refId: YY.currentRefId,
          op: VY,
          dynamicIndex: pY,
          value: fY,
          previousValue: ZY
        })
      };
    class Jb extends Error {}

    function kb(YY, QY, bY, lY) {
      if (!(YY instanceof QY)) throw new Jb(`a '${QY.name}' was expected, but '${YY&&YY.constructor.name}' was provided in ${bY.constructor.name}#${lY}`)
    }
    const Yl = (YY, QY) => {
        const bY = YY.toString(),
          lY = QY.toString();
        return bY < lY ? -1 : bY > lY ? 1 : 0
      },
      Ql = {
        get: (YY, QY) => "symbol" === typeof QY || isNaN(QY) ? Reflect.get(YY, QY) : YY.items[QY],
        set: (YY, QY, bY) => {
          if ("symbol" !== typeof QY && !isNaN(QY)) {
            if (void 0 === bY || null === bY) YY.$deleteAt(QY);
            else {
              let lY;
              if (bY[FY]) {
                kb(bY, YY[xY], YY, QY);
                const vY = YY.items[QY];
                YY.isMovingItems ? (lY = YY.$wireIndex(Number(QY)), void 0 !== vY ? bY[FY].isNew ? YY[FY].indexedOperation(lY, HY.MOVE_AND_ADD) : (YY[FY].getChange(lY) & HY.DELETE) === HY.DELETE ? YY[FY].indexedOperation(lY, HY.DELETE_AND_MOVE) : YY[FY].indexedOperation(lY, HY.MOVE) : bY[FY].isNew && YY[FY].indexedOperation(lY, HY.ADD), bY[FY].setParent(YY, YY[FY].root, lY)) : lY = YY.$changeAt(Number(QY), bY), void 0 !== vY && vY[FY].root?.remove(vY[FY])
              } else lY = YY.$changeAt(Number(QY), bY);
              YY.items[QY] = bY, void 0 !== lY && (YY.tmpItems[lY] = bY)
            }
            return !0
          }
          return Reflect.set(YY, QY, bY)
        },
        deleteProperty: (YY, QY) => ("number" === typeof QY ? YY.$deleteAt(QY) : delete YY[QY], !0),
        has: (YY, QY) => "symbol" === typeof QY || isNaN(Number(QY)) ? Reflect.has(YY, QY) : Reflect.has(YY.items, QY)
      };
    class bl {
      [FY];
      [BY];
      [KY];
      [xY];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[yY] = tb;
      static[pY] = Sb;
      static COLLECTION_KIND = sb;
      static[ZY](YY, QY, bY) {
        if (!bY) return !0;
        const lY = YY[KY] ?? YY;
        return "string" === typeof lY[xY] || bY.isChangeTreeVisible(lY.tmpItems[QY]?.[FY])
      }
      static is(YY) {
        return Array.isArray(YY) || void 0 !== YY.array
      }
      static from(YY) {
        return new bl(...Array.from(YY))
      }
      constructor() {
        this[xY] = void 0, this[KY] = this;
        const YY = new Proxy(this, Ql);
        return Object.defineProperty(this, FY, {
          value: new wb(YY, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), YY
      }
      static initializeForDecoder() {
        const YY = Object.create(bl.prototype);
        YY.items = [], YY.isMovingItems = !1, YY._needsCompaction = !1, YY[xY] = void 0, YY[KY] = YY;
        const QY = new Proxy(YY, Ql);
        return gb(YY, QY), QY
      }
      set length(YY) {
        0 === YY ? this.clear() : YY < this.items.length ? this.splice(YY, this.length - YY) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[FY].pause()
      }
      resumeTracking() {
        this[FY].resume()
      }
      untracked(YY) {
        return this[FY].untracked(YY)
      }
      get isTrackingPaused() {
        return this[FY].paused
      }
      push() {
        const YY = this[KY],
          QY = YY.items,
          bY = YY.tmpItems,
          lY = YY[FY],
          vY = YY[xY];
        let qY = bY.length;
        for (let BY = 0, VY = arguments.length; BY < VY; BY++, qY++) {
          const VY = BY < 0 || arguments.length <= BY ? void 0 : arguments[BY];
          if (void 0 === VY || null === VY) return;
          "object" === typeof VY && vY && kb(VY, vY, YY, BY), lY.indexedOperation(qY, HY.ADD), QY.push(VY), bY.push(VY), VY[FY]?.setParent(this, lY.root, qY)
        }
        return qY
      }
      pop() {
        const YY = this[KY],
          QY = YY.tmpItems,
          bY = YY.deletedIndexes;
        let lY = -1;
        for (let vY = QY.length - 1; vY >= 0; vY--)
          if (!0 !== bY[vY]) {
            lY = vY;
            break
          } if (lY < 0) return;
        const HY = YY.$isUnsentAdd(lY);
        return YY[FY].delete(lY), HY ? YY.$cancelAdd(lY) : bY[lY] = !0, YY.items.pop()
      }
      at(YY) {
        return YY < 0 && (YY += this.length), this.items[YY]
      }
      $wireIndex(YY) {
        const QY = this.deletedIndexes;
        if (0 === QY.length) return YY;
        const bY = this.tmpItems;
        let lY = 0;
        for (let HY = 0; HY < bY.length; HY++)
          if (!0 !== QY[HY]) {
            if (lY === YY) return HY;
            lY++
          } return bY.length + (YY - lY)
      }
      $isUnsentAdd(YY) {
        const QY = this[FY];
        return 0 === (576 & QY.flags) && !QY.paused && "string" !== typeof this[xY] && QY.operationAt(YY) === HY.ADD
      }
      $cancelAdd(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bY = this[FY],
          lY = this.tmpItems[YY];
        this.tmpItems.splice(YY, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(YY, 1), bY.removeAt(YY, 1);
        const HY = lY?.[FY];
        void 0 !== HY && void 0 === HY.root && HY.removeParent(this), QY && this.$reindexChildren(YY)
      }
      $reindexChildren(YY, QY) {
        if (!this[FY].hasFilteredFields) return;
        if ("string" === typeof this[xY]) return;
        const bY = this.tmpItems,
          lY = bY.length;
        if (void 0 !== QY)
          for (; YY < lY && bY[YY] === QY[YY];) YY++;
        for (let HY = YY; HY < lY; HY++) bY[HY]?.[FY]?.setParentIndex(this, HY)
      }
      $changeAt(YY, QY) {
        if (void 0 === QY || null === QY) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[YY] === QY) return;
        const bY = void 0 !== this.items[YY] ? "object" === typeof QY ? HY.DELETE_AND_ADD : HY.REPLACE : HY.ADD,
          lY = this.$wireIndex(YY),
          vY = this[FY];
        return vY.change(lY, bY), QY[FY]?.setParent(this, vY.root, lY), lY
      }
      $deleteAt(YY, QY) {
        this[FY].delete(this.$wireIndex(YY), QY)
      }
      $setAt(YY, QY, bY) {
        bY === HY.ADD && void 0 !== this.items[YY] ? this.items.splice(YY, 0, QY) : bY === HY.DELETE_AND_MOVE ? (this.items.splice(YY, 1), this.items[YY] = QY) : (YY > this.items.length && (this._needsCompaction = !0), this.items[YY] = QY)
      }
      clear() {
        const YY = this[KY];
        if (0 === YY.items.length) return;
        const QY = YY[FY];
        QY.forEachChild(((YY, bY) => {
          QY.root?.remove(YY)
        })), QY.discard(), QY.operation(HY.CLEAR), YY.items.length = 0, YY.tmpItems.length = 0
      } [DY]() {
        const YY = this[KY] ?? this,
          QY = YY[FY];
        if (QY.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const bY = YY.items;
        for (let lY = 0; lY < bY.length; lY++) bY[lY]?.[DY]?.();
        YY.items.length = 0, YY.tmpItems.length = 0, YY.deletedIndexes.length = 0, QY.recycle(), YY[BY] = void 0
      }
      concat() {
        return new bl(...this.items.concat(...arguments))
      }
      join(YY) {
        return this.items.join(YY)
      }
      reverse() {
        const YY = this[KY],
          QY = YY[FY];
        if (QY.has() || YY.deletedIndexes.length > 0) {
          const QY = YY.items.slice().reverse();
          return this.clear(), this.push(...QY), this
        }
        return QY.operation(HY.REVERSE), YY.items.reverse(), YY.tmpItems.reverse(), YY.$reindexChildren(0), this
      }
      shift() {
        const YY = this[KY],
          QY = YY.items;
        if (0 === QY.length) return;
        const bY = YY[FY],
          lY = YY.deletedIndexes;
        let vY = 0;
        for (; !0 === lY[vY];) vY++;
        const qY = YY.$isUnsentAdd(vY);
        return bY.delete(vY, HY.DELETE), qY ? YY.$cancelAdd(vY) : lY[vY] = !0, QY.shift()
      }
      slice(YY, QY) {
        const bY = new bl;
        return bY.push(...this.items.slice(YY, QY)), bY
      }
      sort() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yl;
        const QY = this[KY];
        QY.isMovingItems = !0;
        const bY = QY[FY];
        return QY.items.sort(YY).forEach(((YY, QY) => bY.change(QY, HY.REPLACE))), QY.tmpItems.sort(YY), QY.$reindexChildren(0), QY.isMovingItems = !1, this
      }
      splice(YY, QY) {
        const bY = this[KY],
          lY = bY[FY],
          vY = bY.items,
          qY = bY.tmpItems,
          BY = bY.deletedIndexes,
          VY = vY.length,
          yY = qY.length;
        for (var pY = arguments.length, ZY = new Array(pY > 2 ? pY - 2 : 0), fY = 2; fY < pY; fY++) ZY[fY - 2] = arguments[fY];
        const CY = ZY.length,
          oY = [];
        for (let HY = 0; HY < yY; HY++) !0 !== BY[HY] && oY.push(HY);
        let xY;
        if (VY > YY) {
          void 0 === QY && (QY = VY - YY);
          for (let vY = YY; vY < YY + QY; vY++) {
            const YY = oY[vY],
              QY = bY.$isUnsentAdd(YY);
            lY.delete(YY, HY.DELETE), QY ? (xY ??= []).push(YY) : BY[YY] = !0
          }
        } else QY = 0;
        if (CY > 0) {
          const vY = oY[YY] ?? VY,
            yY = Math.min(CY, QY);
          for (let YY = 0; YY < yY; YY++) {
            const QY = vY + YY;
            let bY;
            const VY = void 0 !== xY ? xY.indexOf(QY) : -1; - 1 !== VY ? (xY.splice(VY, 1), bY = HY.ADD) : bY = BY[QY] ? HY.DELETE_AND_ADD : HY.ADD, lY.indexedOperation(QY, bY), qY[QY] = ZY[YY], BY[QY] = !1, ZY[YY][FY]?.setParent(this, lY.root, QY)
          }
          const pY = CY - yY;
          if (pY > 0) {
            const YY = vY + yY;
            lY.insertAt(YY, pY);
            for (let QY = 0; QY < pY; QY++) ZY[yY + QY][FY]?.setParent(this, lY.root, YY + QY);
            BY.length > 0 && BY.splice(YY, 0, ...new Array(pY).fill(!1)), qY.splice(YY, 0, ...ZY.slice(yY)), bY.$reindexChildren(YY + pY)
          }
        }
        if (void 0 !== xY && xY.length > 0) {
          for (let YY = xY.length - 1; YY >= 0; YY--) bY.$cancelAdd(xY[YY], !1);
          bY.$reindexChildren(xY[0])
        }
        return lY.root?.enqueueChangeTree(lY), vY.splice(YY, QY, ...ZY)
      }
      unshift() {
        const YY = this[KY],
          QY = YY[FY];
        QY.unshift(arguments.length);
        for (let lY = 0; lY < arguments.length; lY++)(lY < 0 || arguments.length <= lY ? void 0 : arguments[lY])?.[FY]?.setParent(this, QY.root, lY);
        const bY = YY.deletedIndexes;
        return bY.length > 0 && bY.unshift(...new Array(arguments.length).fill(!1)), YY.tmpItems.unshift(...arguments), YY.$reindexChildren(arguments.length), YY.items.unshift(...arguments)
      }
      indexOf(YY, QY) {
        return this.items.indexOf(YY, QY)
      }
      lastIndexOf(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(YY, QY)
      }
      every(YY, QY) {
        return this.items.every(YY, QY)
      }
      some(YY, QY) {
        return this.items.some(YY, QY)
      }
      forEach(YY, QY) {
        return this.items.forEach(YY, QY)
      }
      map(YY, QY) {
        return this.items.map(YY, QY)
      }
      filter(YY, QY) {
        return this.items.filter(YY, QY)
      }
      reduce(YY, QY) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(YY, QY) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(YY, QY) {
        return this.items.find(YY, QY)
      }
      findIndex(YY, QY) {
        return this.items.findIndex(YY, QY)
      }
      fill(YY, QY, bY) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(YY, QY, bY) {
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
        return bl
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
      includes(YY, QY) {
        return this.items.includes(YY, QY)
      }
      flatMap(YY, QY) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(YY) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(YY, QY) {
        const bY = this.items.slice();
        return YY < 0 && (YY += this.length), bY[YY] = QY, new bl(...bY)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(YY) {
        return this.items.slice().sort(YY)
      }
      toSpliced(YY, QY) {
        for (var bY = arguments.length, lY = new Array(bY > 2 ? bY - 2 : 0), HY = 2; HY < bY; HY++) lY[HY - 2] = arguments[HY];
        const vY = this.items.slice();
        return vY.splice.apply(vY, arguments), vY
      }
      shuffle() {
        return this.move((YY => {
          let QY = this.items.length;
          for (; 0 != QY;) {
            let YY = Math.floor(Math.random() * QY);
            QY--, [this[QY], this[YY]] = [this[YY], this[QY]]
          }
        }))
      }
      move(YY) {
        return this.isMovingItems = !0, YY(this), this.isMovingItems = !1, this
      } [fY](YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = this[KY] ?? this;
        return QY || bY.deletedIndexes[YY] ? bY.items[YY] : bY.tmpItems[YY] || bY.items[YY]
      } [CY](YY) {
        const QY = this[KY] ?? this;
        QY.items[YY] = void 0, QY._needsCompaction = !0
      } [eY]() {
        const YY = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, YY), this.deletedIndexes.length = 0)
      } [GY]() {
        const YY = this[KY] ?? this;
        YY._needsCompaction && (YY._needsCompaction = !1, YY.items = YY.items.filter((YY => void 0 !== YY)))
      } [oY](YY, QY, bY) {
        const lY = this[KY] ?? this,
          HY = lY.items;
        let vY = !1;
        for (let qY = 0; qY < HY.length; qY++) {
          const BY = HY[qY];
          YY.has(qY) ? bY(BY) : (vY = !0, QY(BY, qY), lY[CY](qY))
        }
        vY && lY[GY]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((YY => "function" === typeof YY.toJSON ? YY.toJSON() : YY))
      }
      clone(YY) {
        let QY;
        return YY ? (QY = new bl, QY.push(...this.items)) : QY = new bl(...this.map((YY => YY[FY] ? YY.clone() : YY))), QY
      }
    }
    LQ("array", {
      constructor: bl
    });
    class ll {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(YY) {
        const QY = this.indexByKey[YY];
        return void 0 === QY ? void 0 : QY
      }
      assign(YY) {
        const QY = this.nextIndex++;
        return this.indexByKey[YY] = QY, this.keyByIndex.set(QY, YY), QY
      }
      snapshot(YY, QY) {
        (this.snapshots ??= new Map).set(YY, QY)
      }
      forgetSnapshot(YY) {
        this.snapshots?.delete(YY)
      }
      snapshotAt(YY) {
        return this.snapshots?.get(YY)
      }
      setIndex(YY, QY) {
        this.keyByIndex.set(YY, QY), this.indexByKey[QY] = YY
      }
      keyOf(YY) {
        return this.keyByIndex.get(YY)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [YY] of this.snapshots) {
            const QY = this.keyByIndex.get(YY);
            void 0 !== QY && (delete this.indexByKey[QY], this.keyByIndex.delete(YY))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Hl {
      [FY];
      [BY];
      childType;
      [xY];
      $items = new Map;
      journal = new ll;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(YY) {
        (this._stream ??= rQ()).maxPerTick = YY
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(YY) {
        (this._stream ??= rQ()).priority = YY
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[yY] = ub;
      static[pY] = Rb;
      static COLLECTION_KIND = Ib;
      static[ZY](YY, QY, bY) {
        if (!bY || "string" === typeof YY[xY]) return !0;
        const lY = YY[fY](QY) ?? YY.journal.snapshotAt(QY);
        return bY.isChangeTreeVisible(lY[FY])
      }
      static is(YY) {
        return void 0 !== YY.map
      }
      constructor(YY) {
        if (Object.defineProperty(this, FY, {
            value: new wb(this),
            enumerable: !1,
            writable: !0
          }), this[xY] = void 0, YY)
          if (YY instanceof Map || YY instanceof Hl) YY.forEach(((YY, QY) => this.set(QY, YY)));
          else
            for (const QY in YY) this.set(QY, YY[QY])
      }
      static initializeForDecoder() {
        const YY = Object.create(Hl.prototype);
        return YY.$items = new Map, YY.journal = new ll, YY[xY] = void 0, gb(YY), YY
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Hl
      }
      set(YY, QY) {
        if (void 0 === QY || null === QY) throw new Error(`MapSchema#set('${YY}', ${QY}): trying to set ${QY} value on '${YY}'.`);
        "object" === typeof QY && this[xY] && kb(QY, this[xY], this, YY), YY = YY.toString();
        const bY = this[FY],
          lY = void 0 !== QY[FY],
          vY = this.journal;
        let qY, BY = vY.indexOf(YY);
        if (void 0 !== BY) {
          qY = HY.REPLACE;
          const bY = this.$items.get(YY);
          if (bY === QY) return;
          lY && (qY = HY.DELETE_AND_ADD, void 0 !== bY && bY[FY].root?.remove(bY[FY])), void 0 !== vY.snapshotAt(BY) && vY.forgetSnapshot(BY)
        } else BY = vY.assign(YY), qY = HY.ADD;
        return this.$items.set(YY, QY), qY === HY.ADD && bY.isStreamCollection ? void 0 !== bY.root && cQ(this, bY.root, BY) : bY.change(BY, qY), lY && QY[FY].setParent(this, bY.root, BY), this
      }
      get(YY) {
        return this.$items.get(YY)
      }
      getOrInsert(YY, QY) {
        return this.$items.has(YY) ? this.$items.get(YY) : (this.set(YY, QY), QY)
      }
      getOrInsertComputed(YY, QY) {
        if (this.$items.has(YY)) return this.$items.get(YY);
        const bY = QY(YY);
        return this.set(YY, bY), bY
      }
      delete(YY) {
        if (!this.$items.has(YY)) return !1;
        const QY = this.journal.indexOf(YY),
          bY = this.$items.get(YY),
          lY = this[FY];
        if (lY.isStreamCollection) {
          const HY = lY.root;
          let vY = !1;
          return void 0 !== HY && (vY = hQ(this, HY, this[BY], QY)), void 0 !== bY?.[FY] && HY?.remove(bY[FY]), this.$items.delete(YY), vY || this.journal.snapshot(QY, bY), !0
        }
        return this.journal.snapshot(QY, bY), lY.delete(QY), this.$items.delete(YY)
      }
      clear() {
        const YY = this[FY];
        YY.discard(), YY.forEachChild(((QY, bY) => {
          YY.root?.remove(QY)
        })), this.journal.reset(), this.$items.clear(), YY.operation(HY.CLEAR)
      } [DY]() {
        const YY = this[FY];
        if (YY.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((YY => YY?.[DY]?.())), this.$items.clear(), this.journal.reset(), YY.recycle(), this[BY] = void 0
      }
      has(YY) {
        return this.$items.has(YY)
      }
      forEach(YY) {
        this.$items.forEach(YY)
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
        this[FY].pause()
      }
      resumeTracking() {
        this[FY].resume()
      }
      untracked(YY) {
        return this[FY].untracked(YY)
      }
      get isTrackingPaused() {
        return this[FY].paused
      }
      setIndex(YY, QY) {
        this.journal.setIndex(YY, QY)
      }
      getIndex(YY) {
        return this.journal.keyOf(YY)
      } [fY](YY) {
        const QY = this.journal.keyOf(YY);
        return void 0 !== QY ? this.$items.get(QY) : void 0
      } [CY](YY) {
        const QY = this.journal.keyOf(YY);
        void 0 !== QY && (this.$items.delete(QY), this.journal.keyByIndex.delete(YY))
      } [oY](YY, QY, bY) {
        let lY = null;
        if (this.$items.forEach(((HY, vY) => {
            YY.has(vY) ? bY(HY) : ((lY ??= new Set).add(vY), QY(HY, vY))
          })), null !== lY) {
          lY.forEach((YY => {
            this.$items.delete(YY), delete this.journal.indexByKey[YY]
          }));
          const YY = [];
          this.journal.keyByIndex.forEach(((QY, bY) => {
            lY.has(QY) && YY.push(bY)
          }));
          for (let QY = 0; QY < YY.length; QY++) this.journal.keyByIndex.delete(YY[QY])
        }
      } [eY]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(YY) {
        zQ(this, YY)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (YY => {
          let [QY, bY] = YY;
          return [QY, "function" === typeof bY.toJSON ? bY.toJSON() : bY]
        })))
      }
      clone(YY) {
        let QY;
        return YY ? QY = Object.assign(new Hl, this) : (QY = new Hl, this.forEach(((YY, bY) => {
          YY[FY] ? QY.set(bY, YY.clone()) : QY.set(bY, YY)
        }))), QY
      }
    }
    LQ("map", {
      constructor: Hl
    });
    class vl {
      [FY];
      [BY];
      [xY];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(YY) {
        (this._stream ??= rQ()).maxPerTick = YY
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(YY) {
        (this._stream ??= rQ()).priority = YY
      }
      static[yY] = Ob;
      static[pY] = Rb;
      static COLLECTION_KIND = Mb;
      static[ZY](YY, QY, bY) {
        return !bY || "string" === typeof YY[xY] || bY.isChangeTreeVisible((YY[fY](QY) ?? YY.deletedItems[QY])[FY])
      }
      static is(YY) {
        return void 0 !== YY.collection
      }
      constructor(YY) {
        Object.defineProperty(this, FY, {
          value: new wb(this),
          enumerable: !1,
          writable: !0
        }), this[xY] = void 0, YY && YY.forEach((YY => this.add(YY)))
      }
      static initializeForDecoder() {
        const YY = Object.create(vl.prototype);
        return YY.$items = new Map, YY.deletedItems = {}, YY.$refId = 0, YY[xY] = void 0, gb(YY), YY
      }
      add(YY) {
        const QY = this.$refId++,
          bY = this[FY];
        return this.$items.set(QY, YY), bY.isStreamCollection ? void 0 !== bY.root && cQ(this, bY.root, QY) : bY.change(QY), void 0 !== YY[FY] && YY[FY].setParent(this, bY.root, QY), QY
      }
      at(YY) {
        const QY = Array.from(this.$items.keys())[YY];
        return this.$items.get(QY)
      }
      entries() {
        return this.$items.entries()
      }
      delete(YY) {
        const QY = this.$items.entries();
        let bY, lY;
        for (;
          (lY = QY.next()) && !lY.done;)
          if (YY === lY.value[1]) {
            bY = lY.value[0];
            break
          } if (void 0 === bY) return !1;
        const HY = this[FY];
        if (HY.isStreamCollection) {
          const YY = HY.root,
            QY = this.$items.get(bY);
          return void 0 !== YY && hQ(this, YY, this[BY], bY), void 0 !== QY?.[FY] && YY?.remove(QY[FY]), this.deletedItems[bY] = QY, this.$items.delete(bY)
        }
        return this.deletedItems[bY] = HY.delete(bY), this.$items.delete(bY)
      }
      clear() {
        const YY = this[FY];
        YY.discard(), YY.forEachChild(((QY, bY) => {
          YY.root?.remove(QY)
        })), this.$items.clear(), YY.operation(HY.CLEAR)
      } [DY]() {
        const YY = this[FY];
        if (YY.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((YY => YY?.[DY]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, YY.recycle(), this[BY] = void 0
      }
      has(YY) {
        return Array.from(this.$items.values()).some((QY => QY === YY))
      }
      forEach(YY) {
        this.$items.forEach(((QY, bY, lY) => YY(QY, bY, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[FY].pause()
      }
      resumeTracking() {
        this[FY].resume()
      }
      untracked(YY) {
        return this[FY].untracked(YY)
      }
      get isTrackingPaused() {
        return this[FY].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(YY, QY) {}
      getIndex(YY) {
        return YY
      } [fY](YY) {
        return this.$items.get(YY)
      } [CY](YY) {
        this.$items.delete(YY)
      } [oY](YY, QY, bY) {
        let lY = null;
        if (this.$items.forEach(((HY, vY) => {
            YY.has(vY) ? bY(HY) : ((lY ??= []).push(vY), QY(HY, vY))
          })), null !== lY)
          for (let HY = 0; HY < lY.length; HY++) this[CY](lY[HY])
      } [eY]() {
        for (const YY in this.deletedItems) delete this.deletedItems[YY]
      }
      _dropView(YY) {
        zQ(this, YY)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const YY = [];
        return this.forEach(((QY, bY) => {
          YY.push("function" === typeof QY.toJSON ? QY.toJSON() : QY)
        })), YY
      }
      clone(YY) {
        let QY;
        return YY ? QY = Object.assign(new vl, this) : (QY = new vl, this.forEach((YY => {
          YY[FY] ? QY.add(YY.clone()) : QY.add(YY)
        }))), QY
      }
    }
    LQ("collection", {
      constructor: vl
    });
    class ql {
      [FY];
      [BY];
      [xY];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(YY) {
        (this._stream ??= rQ()).maxPerTick = YY
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(YY) {
        (this._stream ??= rQ()).priority = YY
      }
      static[yY] = Ob;
      static[pY] = Rb;
      static COLLECTION_KIND = nb;
      static[ZY](YY, QY, bY) {
        return !bY || "string" === typeof YY[xY] || bY.isVisible((YY[fY](QY) ?? YY.deletedItems[QY])[FY])
      }
      static is(YY) {
        return void 0 !== YY.set
      }
      constructor(YY) {
        Object.defineProperty(this, FY, {
          value: new wb(this),
          enumerable: !1,
          writable: !0
        }), this[xY] = void 0, YY && YY.forEach((YY => this.add(YY)))
      }
      static initializeForDecoder() {
        const YY = Object.create(ql.prototype);
        return YY.$items = new Map, YY.deletedItems = {}, YY.$refId = 0, YY[xY] = void 0, gb(YY), YY
      }
      add(YY) {
        if (this.has(YY)) return !1;
        const QY = this.$refId++,
          bY = this[FY];
        return this.$items.set(QY, YY), bY.isStreamCollection ? void 0 !== bY.root && cQ(this, bY.root, QY) : bY.change(QY, HY.ADD), void 0 !== YY[FY] && YY[FY].setParent(this, bY.root, QY), QY
      }
      entries() {
        return this.$items.entries()
      }
      delete(YY) {
        const QY = this.$items.entries();
        let bY, lY;
        for (;
          (lY = QY.next()) && !lY.done;)
          if (YY === lY.value[1]) {
            bY = lY.value[0];
            break
          } if (void 0 === bY) return !1;
        const HY = this[FY];
        if (HY.isStreamCollection) {
          const YY = HY.root,
            QY = this.$items.get(bY);
          return void 0 !== YY && hQ(this, YY, this[BY], bY), void 0 !== QY?.[FY] && YY?.remove(QY[FY]), this.deletedItems[bY] = QY, this.$items.delete(bY)
        }
        return this.deletedItems[bY] = HY.delete(bY), this.$items.delete(bY)
      }
      clear() {
        const YY = this[FY];
        YY.discard(), this.$items.clear(), YY.operation(HY.CLEAR)
      } [DY]() {
        const YY = this[FY];
        if (YY.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((YY => YY?.[DY]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, YY.recycle(), this[BY] = void 0
      }
      has(YY) {
        const QY = this.$items.values();
        let bY, lY = !1;
        for (;
          (bY = QY.next()) && !bY.done;)
          if (YY === bY.value) {
            lY = !0;
            break
          } return lY
      }
      forEach(YY) {
        this.$items.forEach(((QY, bY, lY) => YY(QY, bY, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[FY].pause()
      }
      resumeTracking() {
        this[FY].resume()
      }
      untracked(YY) {
        return this[FY].untracked(YY)
      }
      get isTrackingPaused() {
        return this[FY].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(YY, QY) {}
      getIndex(YY) {
        return YY
      } [fY](YY) {
        return this.$items.get(YY)
      } [CY](YY) {
        this.$items.delete(YY)
      } [oY](YY, QY, bY) {
        let lY = null;
        if (this.$items.forEach(((HY, vY) => {
            YY.has(vY) ? bY(HY) : ((lY ??= []).push(vY), QY(HY, vY))
          })), null !== lY)
          for (let HY = 0; HY < lY.length; HY++) this[CY](lY[HY])
      } [eY]() {
        for (const YY in this.deletedItems) delete this.deletedItems[YY]
      }
      _dropView(YY) {
        zQ(this, YY)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const YY = [];
        return this.forEach(((QY, bY) => {
          YY.push("function" === typeof QY.toJSON ? QY.toJSON() : QY)
        })), YY
      }
      clone(YY) {
        let QY;
        return YY ? QY = Object.assign(new ql, this) : (QY = new ql, this.forEach((YY => {
          YY[FY] ? QY.add(YY.clone()) : QY.add(YY)
        }))), QY
      }
    }
    LQ("set", {
      constructor: ql
    });
    class Bl {
      [FY];
      [BY];
      [xY];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(YY) {
        (this._stream ??= rQ()).maxPerTick = YY
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(YY) {
        (this._stream ??= rQ()).priority = YY
      }
      static $isStream = !0;
      static[yY] = Ob;
      static[pY] = Rb;
      static COLLECTION_KIND = ab;
      static[ZY](YY, QY, bY) {
        if (!bY) return !0;
        const lY = YY[fY](QY);
        return void 0 !== lY && bY.isVisible(lY[FY])
      }
      static is(YY) {
        return YY && void 0 !== YY.stream
      }
      constructor() {
        Object.defineProperty(this, FY, {
          value: new wb(this),
          enumerable: !1,
          writable: !0
        }), this[xY] = void 0
      }
      static initializeForDecoder() {
        const YY = Object.create(Bl.prototype);
        return YY.$items = new Map, YY.$nextPosition = 0, YY._itemIndex = new Map, YY[xY] = void 0, gb(YY), YY
      }
      add(YY) {
        if (this._itemIndex.has(YY)) return -1;
        const QY = this.$nextPosition++;
        this.$items.set(QY, YY), this._itemIndex.set(YY, QY);
        const bY = this[FY].root;
        return void 0 !== YY[FY] && YY[FY].setParent(this, bY, QY), void 0 !== bY && cQ(this, bY, QY), QY
      }
      remove(YY) {
        const QY = this._itemIndex.get(YY);
        if (void 0 === QY) return !1;
        this._itemIndex.delete(YY), this.$items.delete(QY);
        const bY = this[FY].root;
        return void 0 !== bY && (hQ(this, bY, this[BY], QY), void 0 !== YY[FY] && bY.remove(YY[FY])), !0
      }
      has(YY) {
        return this._itemIndex.has(YY)
      }
      clear() {
        const YY = this[FY].root;
        if (void 0 !== YY) {
          ! function(YY, QY, bY) {
            const lY = YY._stream;
            if (void 0 !== lY) {
              lY.broadcastPending.clear();
              for (const YY of lY.sentBroadcast) lY.broadcastDeletes.add(YY);
              lY.sentBroadcast.clear(), QY.forEachActiveView((YY => {
                lY.pendingByView.get(YY.id)?.clear();
                const QY = lY.sentByView.get(YY.id);
                if (void 0 !== QY && QY.size > 0) {
                  let lY = YY.changes.get(bY);
                  void 0 === lY && (lY = new Map, YY.changes.set(bY, lY));
                  for (const YY of QY) lY.set(YY, HY.DELETE);
                  QY.clear()
                }
              }))
            }
          }(this, YY, this[BY]);
          for (const QY of this.$items.values()) void 0 !== QY[FY] && YY.remove(QY[FY])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(YY) {
        for (const [QY, bY] of this.$items) YY(bY, QY, this)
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
      setIndex(YY, QY) {}
      getIndex(YY) {
        return YY
      } [fY](YY) {
        return this.$items.get(YY)
      } [CY](YY) {
        const QY = this.$items.get(YY);
        void 0 !== QY && (this._itemIndex.delete(QY), this.$items.delete(YY))
      } [oY]() {} [eY]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const YY = [];
        return this.forEach((QY => {
          YY.push("function" === typeof QY?.toJSON ? QY.toJSON() : QY)
        })), YY
      }
      clone(YY) {
        if (YY) {
          return Object.assign(new Bl, this)
        }
        const QY = new Bl;
        return QY.maxPerTick = this.maxPerTick, this.forEach((YY => {
          QY.add("function" === typeof YY?.clone ? YY.clone() : YY)
        })), QY
      }
      _dropView(YY) {
        zQ(this, YY)
      }
      _unregister() {}
    }
    LQ("stream", {
      constructor: Bl
    });
    class Vl {
      [LY] = !0;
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
      constructor(YY) {
        this._type = YY
      }
      default (YY) {
        return this._default = YY, this._hasDefault = !0, this
      }
      view(YY) {
        return this._view = YY ?? -1, this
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
        const YY = this._type;
        if (YY && "object" === typeof YY && void 0 !== YY.array) throw new Error(PQ);
        return this._stream = !0, this
      }
      priority(YY) {
        return this._streamPriority = YY, this
      }
      deprecated() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = YY, this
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

    function yl(YY) {
      return null != YY && !0 === YY[LY]
    }

    function pl(YY) {
      return () => new Vl(YY)
    }

    function Zl(YY) {
      if (yl(YY)) {
        const QY = YY._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof QY?`use the type name instead: t.array("${QY}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return YY
    }

    function fl(YY) {
      return new Vl({
        quantized: uQ(YY)
      })
    }
    const Cl = Object.freeze({
        string: pl("string"),
        number: pl("number"),
        boolean: pl("boolean"),
        int8: pl("int8"),
        uint8: pl("uint8"),
        int16: pl("int16"),
        uint16: pl("uint16"),
        int32: pl("int32"),
        uint32: pl("uint32"),
        int64: pl("int64"),
        uint64: pl("uint64"),
        float32: pl("float32"),
        float64: pl("float64"),
        bigint64: pl("bigint64"),
        biguint64: pl("biguint64"),
        ref: YY => new Vl(YY),
        array: YY => new Vl({
          array: Zl(YY)
        }),
        map: YY => new Vl({
          map: Zl(YY)
        }),
        set: YY => new Vl({
          set: Zl(YY)
        }),
        collection: YY => new Vl({
          collection: Zl(YY)
        }),
        stream: YY => {
          const QY = new Vl({
            stream: Zl(YY)
          });
          return QY._stream = !0, QY
        },
        quantized: fl,
        angle: YY => fl({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: YY?.bits ?? 16
        })
      }),
      ol = -1;

    function Fl(YY) {
      return UQ.register(YY), YY
    }

    function xl() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ol;
      return function(QY, bY) {
        const lY = XQ.initialize(QY.constructor);
        XQ.setTag(lY, bY, YY)
      }
    }

    function Kl(YY, QY) {
      const bY = XQ.initialize(YY.constructor);
      XQ.setUnreliable(bY, QY)
    }

    function el(YY, QY) {
      const bY = XQ.initialize(YY.constructor);
      XQ.setPatchOnly(bY, QY)
    }

    function Dl(YY, QY) {
      const bY = XQ.initialize(YY.constructor);
      XQ.setFullStateOnly(bY, QY)
    }

    function Gl(YY, QY) {
      return function(bY, lY) {
        const HY = bY.constructor;
        if (!YY) throw new Error(`${HY.name}: @type() reference provided for "${lY}" is undefined. Make sure you don't have any circular dependencies.`);
        YY = IQ(YY, `${HY.name}.${lY}`), UQ.register(HY);
        const vY = Object.getPrototypeOf(HY)[Symbol.metadata],
          qY = XQ.initialize(HY);
        let BY = qY[lY];
        if (void 0 !== qY[BY]) {
          if (qY[BY].deprecated) return;
          if (void 0 !== qY[BY].type) {
            const YY = new Error(`@colyseus/schema: Duplicate '${lY}' definition on '${HY.name}'.\nCheck @type() annotation`);
            throw new Error(`${YY.message} ${YY.stack.split("\n")[4].trim()}`)
          }
        } else BY = qY[jY] ?? (vY && vY[jY]) ?? -1, BY++;
        if (QY && QY.manual) XQ.addField(qY, BY, lY, YY, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: QY,
            childType: bY
          } = NQ(YY);
          XQ.addField(qY, BY, lY, YY, Ll(lY, BY, bY, QY))
        }
        qY[mY][lY] && Object.defineProperty(bY, lY, qY[mY][lY]), ("string" === typeof YY || OQ(YY)) && (qY[rY] || Object.defineProperty(qY, rY, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), qY[rY][BY] = "string" === typeof YY ? QQ[YY] : EQ(YY.quantized))
      }
    }
    const Al = {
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

    function Ll(YY, QY, bY, lY) {
      let vY;
      return vY = lY ? function(YY, QY, bY, lY) {
        const vY = lY.constructor === bl,
          qY = lY.constructor === Hl;
        return function(YY) {
          const lY = this[AY],
            BY = lY[QY];
          if (YY !== BY) {
            if (void 0 !== YY && null !== YY) {
              if (!vY || YY instanceof bl)
                if (!qY || YY instanceof Hl) YY[xY] = bY;
                else {
                  const QY = new Hl;
                  if (QY[xY] = bY, YY instanceof Map) YY.forEach(((YY, bY) => QY.set(bY, YY)));
                  else
                    for (const bY in YY) QY.set(bY, YY[bY]);
                  YY = QY
                }
              else {
                const QY = new bl;
                QY[xY] = bY, QY.push(...YY), YY = QY
              }
              const lY = this[FY],
                yY = this.constructor;
              void 0 !== BY && null !== BY && BY[FY] ? (lY.root?.remove(BY[FY]), yY[VY](lY, QY, HY.DELETE_AND_ADD)) : yY[VY](lY, QY, HY.ADD), YY[FY]?.setParent(this, lY.root, QY)
            } else void 0 !== BY && null !== BY && this[FY].delete(QY);
            lY[QY] = YY
          }
        }
      }(0, QY, bY, lY) : "string" === typeof bY ? function(YY, QY, bY) {
        const lY = Al[bY],
          vY = "string" === bY,
          qY = "boolean" === bY;
        return function(bY) {
          const BY = this[AY],
            yY = BY[QY];
          if (bY !== yY) {
            if (void 0 !== bY && null !== bY) {
              if (!qY && void 0 !== lY && typeof bY !== lY && (!vY || null !== bY)) {
                const QY = bY && bY.constructor ? ` (${bY.constructor.name})` : "";
                throw new Jb(`a '${lY}' was expected, but '${JSON.stringify(bY)}'${QY} was provided in ${this.constructor.name}#${YY}`)
              }
              this.constructor[VY](this[FY], QY, HY.ADD)
            } else void 0 !== yY && null !== yY && this[FY].delete(QY);
            BY[QY] = bY
          }
        }
      }(YY, QY, bY) : OQ(bY) ? function(YY, QY, bY) {
        return function(lY) {
          const vY = this[AY],
            qY = vY[QY];
          if (void 0 !== lY && null !== lY) {
            if ("number" !== typeof lY) throw new Jb(`a 'number' was expected, but '${JSON.stringify(lY)}' was provided in ${this.constructor.name}#${YY}`);
            if ((lY = tQ(bY, WQ(bY, lY))) === qY) return;
            this.constructor[VY](this[FY], QY, HY.ADD)
          } else {
            if (lY === qY) return;
            void 0 !== qY && null !== qY && this[FY].delete(QY)
          }
          vY[QY] = lY
        }
      }(YY, QY, bY.quantized) : function(YY, QY, bY) {
        return function(lY) {
          const vY = this[AY],
            qY = vY[QY];
          if (lY !== qY) {
            if (void 0 !== lY && null !== lY) {
              kb(lY, bY, this, YY);
              const vY = this[FY],
                BY = this.constructor;
              void 0 !== qY && null !== qY && qY[FY] ? (vY.root?.remove(qY[FY]), BY[VY](vY, QY, HY.DELETE_AND_ADD)) : BY[VY](vY, QY, HY.ADD), lY[FY]?.setParent(this, vY.root, QY)
            } else void 0 !== qY && null !== qY && this[FY].delete(QY);
            vY[QY] = lY
          }
        }
      }(YY, QY, bY), {
        get: function() {
          return this[AY][QY]
        },
        set: vY,
        enumerable: !0,
        configurable: !0
      }
    }

    function ml() {
      let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(QY, bY) {
        const lY = XQ.initialize(QY.constructor);
        XQ.setDeprecated(lY, bY), YY && (lY[mY] ??= {}, lY[mY][bY] = {
          get: function() {
            throw new Error(`${bY} is deprecated.`)
          },
          set: function(YY) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(QY, bY, lY[mY][bY]))
      }
    }
    let Pl = !1;

    function rl(YY, QY, bY) {
      Pl || (Pl = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let lY in QY) Gl(QY[lY], bY)(YY.prototype, lY);
      return YY
    }

    function jl(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hl;
      if (null == YY || "object" !== typeof YY) throw new Error(`schema(): first argument must be a fields object (got ${typeof YY}).`);
      const lY = {},
        HY = {},
        vY = {},
        qY = {},
        BY = (YY, QY) => {
          if (QY.hasDefault)((YY, QY) => {
            "function" === typeof QY ? qY[YY] = QY : QY && "function" === typeof QY.clone ? qY[YY] = () => QY.clone() : vY[YY] = QY
          })(YY, QY.default);
          else if (!QY.optional) {
            const bY = function(YY) {
              if (YY && "object" === typeof YY) {
                if (void 0 !== YY.array) return () => new bl;
                if (void 0 !== YY.map) return () => new Hl;
                if (void 0 !== YY.set) return () => new ql;
                if (void 0 !== YY.collection) return () => new vl;
                if (void 0 !== YY.stream) return () => new Bl
              } else if ("function" === typeof YY && hl.is(YY) && (!YY.prototype.initialize || 0 === YY.prototype.initialize.length)) return () => new YY
            }(QY.type);
            bY && (qY[YY] = bY)
          }
        },
        VY = {},
        yY = [],
        pY = [],
        ZY = {},
        fY = [],
        CY = [],
        oY = {},
        FY = [];
      for (const AY in YY) {
        const bY = YY[AY],
          vY = `schema(${QY?`'${QY}'`:""}): field '${AY}'`;
        if (yl(bY)) {
          const YY = bY.toDefinition();
          if (YY.noSync) {
            if (void 0 !== YY.view || YY.unreliable || YY.patchOnly || YY.fullStateOnly || YY.stream) throw new Error(`${vY} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            BY(AY, YY);
            continue
          }
          if (YY.patchOnly && YY.fullStateOnly) throw new Error(`${vY} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const QY = IQ(YY.type, vY);
          if ("function" === typeof QY && !hl.is(QY)) throw new Error(`${vY} is a synced ref to non-Schema class '${QY.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          lY[AY] = QY, void 0 !== YY.view && (VY[AY] = YY.view), YY.unreliable && yY.push(AY), YY.patchOnly && pY.push(AY), YY.deprecated && (ZY[AY] = YY.deprecatedThrows), YY.fullStateOnly && fY.push(AY), YY.stream && CY.push(AY), void 0 !== YY.streamPriority && (oY[AY] = YY.streamPriority), YY.optional && FY.push(AY), BY(AY, YY)
        } else {
          if ("function" !== typeof bY) throw new Error(`${vY} must be a t.* builder, Schema subclass, or method (got ${typeof bY}).`);
          hl.is(bY) ? (lY[AY] = bY, bY.prototype.initialize && 0 !== bY.prototype.initialize.length || (qY[AY] = () => new bY)) : HY[AY] = bY
        }
      }
      const xY = YY => {
          for (const QY in vY) YY[QY] = vY[QY];
          for (const QY in qY) YY[QY] = qY[QY]()
        },
        KY = () => {
          const YY = {};
          return xY(YY), YY
        },
        eY = "function" === typeof HY.initialize,
        DY = HY.initialize ?? bY._initialize,
        GY = class extends bY {
          constructor() {
            for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
            const HY = QY[0];
            void 0 === HY ? (super(), xY(this)) : super(Object.assign(KY(), eY ? (YY => {
              const QY = Object.keys(lY),
                bY = {};
              for (const lY in YY) QY.includes(lY) || (bY[lY] = YY[lY]);
              return bY
            })(HY) : HY)), DY && new.target === GY && DY.apply(this, QY)
          }
        };
      QY && Object.defineProperty(GY, "name", {
        value: QY
      }), XQ.setFields(GY, lY), GY._getDefaultValues = KY, GY._initialize = DY, Object.assign(GY.prototype, HY);
      for (const AY in VY) xl(VY[AY])(GY.prototype, AY);
      for (const AY of yY) Kl(GY.prototype, AY);
      for (const AY of pY) el(GY.prototype, AY);
      for (const AY in ZY) ml(ZY[AY])(GY.prototype, AY);
      if (fY.length > 0 || CY.length > 0) {
        const YY = GY[Symbol.metadata];
        for (const QY of fY) XQ.setFullStateOnly(YY, QY);
        for (const QY of CY) XQ.setStream(YY, QY);
        for (const QY in oY) XQ.setStreamPriority(YY, QY, oY[QY])
      }
      if (FY.length > 0) {
        const YY = GY[Symbol.metadata];
        for (const QY of FY) YY[YY[QY]].optional = !0
      }
      return GY.extend = (YY, QY) => jl(YY, QY, GY), GY
    }

    function cl(YY) {
      const QY = YY[FY].root,
        bY = {
          ops: {},
          refs: []
        };
      let lY = QY.changes.next;
      for (; lY;) {
        const YY = lY.changeTree;
        void 0 !== YY ? (bY.refs.push(`refId#${YY.ref[BY]}`), YY.forEach(((YY, QY) => {
          if (YY < 0 || !QY) return;
          const lY = HY[QY];
          bY.ops[lY] || (bY.ops[lY] = 0), bY.ops[lY]++
        })), lY = lY.next) : lY = lY.next
      }
      return bY
    }
    class hl {
      static[yY] = ib;
      static[pY] = Tb;
      [BY];
      [AY];
      static initialize(YY) {
        Object.defineProperty(YY, FY, {
          value: new wb(YY),
          enumerable: !1,
          writable: !0
        }), YY[AY] = []
      }
      static initializeForDecoder() {
        const YY = Object.create(this.prototype);
        return gb(YY), YY[AY] = [], YY
      }
      static reset(YY) {
        const QY = YY?.[FY];
        if (void 0 === QY || "function" !== typeof QY.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== QY.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${YY.constructor.name}) with multiple parents.`);
        YY[DY]()
      } [DY]() {
        const YY = this.constructor[Symbol.metadata],
          QY = YY?.[cY] ?? [],
          bY = this[AY];
        for (let lY = 0; lY < QY.length; lY++) {
          const YY = bY[QY[lY]];
          YY?.[DY]?.()
        }
        this[FY].recycle(), this[BY] = void 0
      }
      static is(YY) {
        const QY = YY[Symbol.metadata];
        return "object" === typeof QY && null !== QY
      }
      static isSchema(YY) {
        return "function" === typeof YY?.assign
      }
      static[VY](YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HY.ADD;
        YY.change(QY, bY)
      }
      static[ZY](YY, QY, bY) {
        const lY = YY.constructor[Symbol.metadata],
          HY = lY[QY]?.tag;
        return void 0 === bY ? void 0 === HY : void 0 === HY || (HY === ol ? bY.isChangeTreeVisible(YY[FY]) : bY.hasTagOnTree(YY[FY], HY))
      }
      constructor(YY) {
        hl.initialize(this), YY && hl.assignProps(this, YY)
      }
      assign(YY) {
        return hl.assignProps(this, YY), this
      }
      static assignProps(YY, QY) {
        const bY = YY.constructor[Symbol.metadata];
        if (bY && void 0 !== bY[jY])
          for (let HY = 0; HY <= bY[jY]; HY++) {
            const lY = bY[HY];
            if (!lY) continue;
            const vY = QY[lY.name];
            void 0 !== vY && (YY[lY.name] = vY)
          }
        const lY = Object.keys(QY);
        for (let HY = 0; HY < lY.length; HY++) {
          const vY = lY[HY];
          bY && void 0 !== bY[vY] || (YY[vY] = QY[vY])
        }
      }
      restore(YY) {
        const QY = this.constructor[Symbol.metadata];
        for (const bY in QY) {
          const lY = QY[bY],
            HY = lY.name,
            vY = lY.type,
            qY = YY[HY];
          if (void 0 !== qY && null !== qY)
            if ("string" === typeof vY) this[HY] = qY;
            else if (hl.is(vY)) {
            const YY = new vY;
            YY.restore(qY), this[HY] = YY
          } else if ("object" === typeof vY) {
            const YY = Object.keys(vY)[0],
              QY = vY[YY];
            if ("map" === YY) {
              const YY = this[HY];
              for (const bY in qY)
                if (hl.is(QY)) {
                  const lY = new QY;
                  lY.restore(qY[bY]), YY.set(bY, lY)
                } else YY.set(bY, qY[bY])
            } else if ("array" === YY) {
              const YY = this[HY];
              for (let bY = 0; bY < qY.length; bY++)
                if (hl.is(QY)) {
                  const lY = new QY;
                  lY.restore(qY[bY]), YY.push(lY)
                } else YY.push(qY[bY])
            }
          }
        }
        return this
      }
      setDirty(YY, QY) {
        const bY = this.constructor[Symbol.metadata];
        this[FY].change(bY[bY[YY]].index, QY)
      }
      pauseTracking() {
        this[FY].pause()
      }
      resumeTracking() {
        this[FY].resume()
      }
      untracked(YY) {
        return this[FY].untracked(YY)
      }
      get isTrackingPaused() {
        return this[FY].paused
      }
      clone() {
        const YY = Object.create(this.constructor.prototype);
        hl.initialize(YY);
        const QY = this.constructor[Symbol.metadata];
        for (const bY in QY) {
          const lY = QY[bY].name;
          "object" === typeof this[lY] && "function" === typeof this[lY]?.clone ? YY[lY] = this[lY].clone() : YY[lY] = this[lY]
        }
        return YY
      }
      toJSON() {
        const YY = {},
          QY = this.constructor[Symbol.metadata];
        for (const bY in QY) {
          const lY = QY[bY],
            HY = lY.name;
          lY.deprecated || null === this[HY] || "undefined" === typeof this[HY] || (YY[HY] = "function" === typeof this[HY].toJSON ? this[HY].toJSON() : this[HY])
        }
        return YY
      }
      discardAllChanges() {
        this[FY].discardAll()
      } [fY](YY) {
        return this[this.constructor[Symbol.metadata][YY].name]
      } [CY](YY) {
        this[this.constructor[Symbol.metadata][YY].name] = void 0
      }
      static debugRefIds(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 ? arguments[3] : void 0,
          HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const vY = QY ? ` - ${JSON.stringify(YY.toJSON())}` : "",
          qY = YY[FY],
          VY = YY[BY],
          yY = lY ? lY.root.refCount[VY] : qY.refCount,
          pY = yY > 1 ? ` [\xd7${yY}]` : "";
        let ZY = `${function(YY){return new Array(YY).fill(0).map(((QY,bY)=>bY===YY-1?"\u2514\u2500 ":"   ")).join("")}(bY)}${HY}${YY.constructor.name} (refId: ${VY})${pY}${vY}\n`;
        return qY.forEachChild(((HY, vY) => {
          let qY = vY;
          "number" === typeof vY && YY.$indexes && (qY = YY.$indexes.get(vY) ?? vY);
          const BY = void 0 !== YY.forEach && void 0 !== qY ? `["${qY}"]: ` : "";
          ZY += this.debugRefIds(HY.ref, QY, bY + 1, lY, BY)
        })), ZY
      }
      static debugRefIdEncodingOrder(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const bY = [],
          lY = YY[FY];
        if ("changes" === QY) {
          let YY = lY.root.changes?.next;
          for (; YY;) YY.changeTree && bY.push(YY.changeTree.ref[BY]), YY = YY.next;
          return bY
        }
        const HY = "allFilteredChanges" === QY,
          vY = new Set,
          qY = YY => {
            vY.has(YY) || (vY.add(YY), YY.isFiltered === HY && bY.push(YY.ref[BY]), YY.forEachChild(((YY, QY) => qY(YY))))
          };
        return qY(lY), bY
      }
      static debugRefIdsFromDecoder(YY) {
        return this.debugRefIds(YY.state, !1, 0, YY)
      }
      static debugChanges(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = YY[FY],
          lY = QY ? "allChanges" : "changes";
        let vY = `${YY.constructor.name} (${YY[BY]}) -> .${lY}:\n`;
        return QY ? bY.forEachLive((YY => {
          vY += `- [${YY}]: ADD (${JSON.stringify(bY.getValue(Number(YY),!0))})\n`
        })) : bY.forEach(((YY, QY) => {
          YY < 0 || !QY || (vY += `- [${YY}]: ${HY[QY]} (${JSON.stringify(bY.getValue(Number(YY),!1))})\n`)
        })), vY
      }
    }
    vY(hl);
    const wl = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class dl {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const YY = {};
        for (const QY in this.changeTrees) YY[QY] = this.changeTrees[QY].refCount;
        return YY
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
      enqueueFilterRefresh(YY) {
        this.types.hasFilters && (YY.flags & cb || (YY.flags |= cb, this.pendingFilterRefresh.push(YY)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(YY) {
        this._freeViewIds.push(YY)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(YY) {
        this.activeViews.set(YY.id, new WeakRef(YY))
      }
      unregisterView(YY) {
        this.activeViews.delete(YY.id);
        const QY = YY.id;
        for (const bY of this.streamTrees) bY._dropView(QY)
      }
      forEachActiveView(YY) {
        for (const [QY, bY] of this.activeViews) {
          const lY = bY.deref();
          if (void 0 !== lY) YY(lY);
          else {
            this.activeViews.delete(QY);
            for (const YY of this.streamTrees) YY._dropView(QY)
          }
        }
      }
      registerStream(YY) {
        this.streamTrees.add(YY)
      }
      unregisterStream(YY) {
        this.streamTrees.delete(YY)
      }
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = YY, this.nextUniqueId = QY
      }
      add(YY) {
        const QY = YY.ref;
        void 0 === QY[BY] && (wl.value = this.nextUniqueId++, Object.defineProperty(QY, BY, wl));
        const bY = QY[BY],
          lY = void 0 === this.changeTrees[bY];
        lY && (this.changeTrees[bY] = YY), YY.needsRestage && (YY.needsRestage = !1, YY.forEachLiveWithCtx(YY, bb));
        const HY = lY ? 0 : YY.refCount;
        return YY.refCount = HY + 1, HY > 0 && this.enqueueFilterRefresh(YY), lY
      }
      remove(YY) {
        const QY = YY.refCount - 1;
        if (QY <= 0) {
          if (YY.root = void 0, delete this.changeTrees[YY.ref[BY]], YY.isStreamCollection) {
            const QY = YY.ref;
            QY._unregister?.(), this.unregisterStream(QY)
          }
          this.removeFromQueue(YY), this.removeFromUnreliableQueue(YY), YY.refCount = 0, YY.needsRestage = !0, YY.forEachChild(((QY, bY) => {
            QY.removeParent(YY.ref) && (void 0 === QY.parentRef || QY.refCount > 0 ? this.remove(QY) : this.moveNextToParent(QY))
          }))
        } else YY.refCount = QY, this.enqueueFilterRefresh(YY), this.recursivelyMoveNextToParent(YY);
        return QY
      }
      recursivelyMoveNextToParent(YY) {
        this.moveNextToParent(YY), YY.forEachChild(((YY, QY) => this.recursivelyMoveNextToParent(YY)))
      }
      moveNextToParent(YY) {
        YY.changesNode && this._moveNextToParentInList(this.changes, YY, YY.changesNode, "changesNode"), YY.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, YY, YY.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(YY, QY, bY, lY) {
        const HY = QY.parent;
        if (!HY || !HY[FY]) return;
        const vY = HY[FY][lY];
        vY && vY !== bY && (bY.position > vY.position || (bY.prev ? bY.prev.next = bY.next : YY.next = bY.next, bY.next ? bY.next.prev = bY.prev : YY.tail = bY.prev, bY.prev = YY.tail, bY.next = void 0, YY.tail.next = bY, YY.tail = bY, bY.position = YY.nextPosition++))
      }
      enqueueChangeTree(YY) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.changesNode) || (YY.changesNode = this._appendToList(this.changes, YY))
      }
      enqueueUnreliable(YY) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.unreliableChangesNode) || (YY.unreliableChangesNode = this._appendToList(this.unreliableChanges, YY))
      }
      _appendToList(YY, QY) {
        const bY = this._nodePool;
        let lY;
        return bY.length > 0 ? (lY = bY.pop(), lY.changeTree = QY, lY.next = void 0, lY.prev = void 0) : lY = {
          changeTree: QY,
          next: void 0,
          prev: void 0,
          position: 0
        }, YY.next ? (lY.prev = YY.tail, YY.tail.next = lY, YY.tail = lY) : (YY.nextPosition = 0, YY.next = lY, YY.tail = lY), lY.position = YY.nextPosition++, lY
      }
      releaseNode(YY) {
        YY.changeTree = void 0, YY.prev = void 0, YY.next = void 0, this._nodePool.push(YY)
      }
      removeFromQueue(YY) {
        return this._removeNode(this.changes, YY, YY.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(YY) {
        return this._removeNode(this.unreliableChanges, YY, YY.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(YY, QY, bY, lY) {
        return !(!bY || bY.changeTree !== QY) && (bY.prev ? bY.prev.next = bY.next : YY.next = bY.next, bY.next ? bY.next.prev = bY.prev : YY.tail = bY.prev, QY[lY] = void 0, this.releaseNode(bY), !0)
      }
    }

    function gl(YY, QY) {
      if (-1 === QY || QY >= YY.length) return !1;
      const bY = YY.length - 1;
      for (let lY = QY; lY < bY; lY++) YY[lY] = YY[lY + 1];
      return YY.length = bY, !0
    }

    function zl(YY, QY, bY) {
      const lY = ~bY,
        HY = YY.changeTrees;
      for (const vY in HY) {
        const YY = HY[vY],
          bY = YY.visibleViews;
        void 0 !== bY && QY < bY.length && (bY[QY] &= lY);
        const qY = YY.subscribedViews;
        void 0 !== qY && QY < qY.length && (qY[QY] &= lY);
        const BY = YY.tagViews;
        void 0 !== BY && BY.forEach((YY => {
          QY < YY.length && (YY[QY] &= lY)
        }))
      }
    }
    const il = new FinalizationRegistry((YY => {
      let {
        root: QY,
        id: bY,
        slot: lY,
        bit: HY
      } = YY;
      zl(QY, lY, HY), QY.activeViews.delete(bY);
      for (const vY of QY.streamTrees) vY._dropView(bY);
      QY.releaseViewId(bY)
    }));

    function ul(YY) {
      if (void 0 === YY) return "undefined";
      if (null === YY) return "null";
      const QY = typeof YY;
      return "string" === QY ? JSON.stringify(YY.length > 30 ? `${YY.slice(0,30)}\u2026` : YY) : "object" !== QY && "function" !== QY ? `${QY} ${String(YY)}` : Array.isArray(YY) ? `Array(${YY.length})` : YY.constructor?.name ?? "Object"
    }
    class Ol {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = YY, YY && (this.items = [])
      }
      _bindRoot(YY) {
        void 0 === this._root && (this._root = YY, this.id = YY.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), YY.registerView(this), il.register(this, {
          root: YY,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), zl(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), il.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(YY) {
        const QY = YY.visibleViews,
          bY = this._slot;
        return void 0 !== QY && bY < QY.length && 0 !== (QY[bY] & this._bit)
      }
      markVisible(YY) {
        const QY = this._slot;
        let bY = YY.visibleViews;
        for (void 0 === bY && (bY = YY.visibleViews = []); bY.length <= QY;) bY.push(0);
        bY[QY] |= this._bit
      }
      unmarkVisible(YY) {
        const QY = YY.visibleViews;
        if (void 0 === QY) return;
        const bY = this._slot;
        bY < QY.length && (QY[bY] &= ~this._bit)
      }
      isSubscribed(YY) {
        const QY = YY.subscribedViews,
          bY = this._slot;
        return void 0 !== QY && bY < QY.length && 0 !== (QY[bY] & this._bit)
      }
      _setSubscribed(YY) {
        const QY = this._slot;
        let bY = YY.subscribedViews;
        for (void 0 === bY && (bY = YY.subscribedViews = []); bY.length <= QY;) bY.push(0);
        bY[QY] |= this._bit
      }
      _clearSubscribed(YY) {
        const QY = YY.subscribedViews;
        if (void 0 === QY) return;
        const bY = this._slot;
        bY < QY.length && (QY[bY] &= ~this._bit)
      }
      hasTagOnTree(YY, QY) {
        const bY = YY.tagViews;
        if (void 0 === bY) return !1;
        const lY = this._slot,
          HY = this._bit;
        for (let vY = QY; 0 !== vY; vY &= vY - 1) {
          const YY = bY.get(vY & -vY);
          if (void 0 !== YY && lY < YY.length && 0 !== (YY[lY] & HY)) return !0
        }
        return !1
      }
      addTag(YY, QY) {
        if (QY === ol) return;
        let bY = YY.tagViews;
        void 0 === bY && (bY = YY.tagViews = new Map);
        const lY = this._slot,
          HY = this._bit;
        for (let vY = QY; vY > 0; vY &= vY - 1) {
          const YY = vY & -vY;
          let QY = bY.get(YY);
          for (void 0 === QY && (QY = [], bY.set(YY, QY)); QY.length <= lY;) QY.push(0);
          QY[lY] |= HY
        }
      }
      removeTag(YY, QY) {
        if (QY === ol) return;
        const bY = YY.tagViews;
        if (void 0 === bY) return;
        const lY = this._slot,
          HY = ~this._bit;
        for (let vY = QY; vY > 0; vY &= vY - 1) {
          const YY = bY.get(vY & -vY);
          void 0 !== YY && lY < YY.length && (YY[lY] &= HY)
        }
      }
      removeAllTagsOnTree(YY) {
        const QY = YY.tagViews;
        if (void 0 === QY) return;
        const bY = this._slot,
          lY = ~this._bit;
        QY.forEach((YY => {
          bY < YY.length && (YY[bY] &= lY)
        }))
      }
      add(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ol,
          bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(YY, QY, bY, !1)
      }
      _addImmediate(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ol;
        this._add(YY, QY, !0, !0)
      }
      _add(YY, QY, bY, lY) {
        const vY = YY?.[FY];
        if (!vY) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${ul(YY)}`), !1;
        const qY = vY.parent;
        if (!qY && 0 !== YY[BY]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${vY.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== vY.root && this._bindRoot(vY.root);
        const VY = qY?.[FY];
        if (!lY && VY?.isStreamCollection) return gQ(qY, this.id, vY.parentIndex), !0;
        const yY = YY.constructor[Symbol.metadata],
          pY = this.isVisible(vY);
        if (!this.iterable || !bY || pY && -1 !== this.items.indexOf(YY) || this.items.push(YY), this.markVisible(vY), bY && qY && this.addParentOf(vY, QY), !lY && vY.isStreamCollection) return !0;
        if (QY === ol && vY.isNew) return this._markSubtreeVisible(vY, QY), !1;
        let ZY = this.changes.get(YY[BY]);
        void 0 === ZY && (ZY = new Map, this.changes.set(YY[BY], ZY));
        let fY = !1;
        const CY = vY.encDescriptor.tags;
        if (vY.forEachChild(((YY, bY) => {
            const lY = CY[bY];
            if (void 0 !== lY) {
              if (!(lY === ol || QY !== ol && 0 !== (lY & QY))) return
            }
            this.add(YY.ref, QY, !1) && (fY = !0)
          })), QY !== ol) {
          this.addTag(vY, QY);
          const YY = yY?.[wY];
          if (void 0 !== YY)
            for (let bY = QY; bY > 0; bY &= bY - 1) YY[bY & -bY]?.forEach((YY => {
              vY.getChange(YY) !== HY.DELETE && ZY.set(YY, HY.ADD)
            }))
        }
        if ((QY === ol || !pY) && (!vY.isNew || fY))
          if (vY.isArray && "string" !== typeof vY.refTarget[xY]) vY.refTarget.items.length > 0 && (ZY.set(-1, HY.ADD), fY = !0);
          else {
            const YY = vY.encDescriptor.tags;
            vY.forEachLive((bY => {
              const lY = YY[bY];
              (void 0 === lY || lY === ol || QY !== ol && 0 !== (lY & QY)) && (ZY.set(bY, HY.ADD), fY = !0)
            }))
          } return fY
      }
      _markSubtreeVisible(YY, QY) {
        const bY = YY.encDescriptor.tags;
        YY.forEachChild(((YY, lY) => {
          const HY = bY[lY];
          if (void 0 !== HY) {
            if (!(HY === ol || QY !== ol && 0 !== (HY & QY))) return
          }
          YY.isNew ? (this.markVisible(YY), this._markSubtreeVisible(YY, QY)) : this._add(YY.ref, QY, !1, !1)
        }))
      }
      addParentOf(YY, QY) {
        const bY = YY.parent[FY],
          lY = YY.parentIndex;
        this.isVisible(bY) || this.markVisible(bY);
        const vY = bY.parent?.[FY];
        if (vY && this.addParentOf(bY, QY), bY.hasFilteredFields && bY.getChange(lY) !== HY.DELETE) {
          let vY = this.changes.get(bY.ref[BY]);
          void 0 === vY && (vY = new Map, this.changes.set(bY.ref[BY], vY));
          const qY = bY.encDescriptor.tags[lY];
          void 0 !== qY && qY !== ol && 0 !== (qY & QY) && this.addTag(bY, QY), vY.set(bY.isArray ? YY : lY, HY.ADD)
        }
      }
      _touchAncestorsOf(YY) {
        let QY = YY.parent?.[FY];
        if (void 0 === QY) return;
        const bY = [];
        for (; void 0 !== QY;) {
          if (QY.hasFilteredFields) {
            const YY = QY.ref[BY];
            if (this.changes.has(YY)) break;
            bY.push(QY)
          }
          QY = QY.parent?.[FY]
        }
        for (let lY = bY.length - 1; lY >= 0; lY--) this.changes.set(bY[lY].ref[BY], new Map)
      }
      remove(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ol,
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = YY?.[FY];
        if (!lY) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${ul(YY)}`), this;
        const vY = lY.parent?.[FY];
        if (vY?.isStreamCollection) return this.unmarkVisible(lY), this.iterable && !bY && gl(this.items, this.items.indexOf(YY)),
          function(YY, QY, bY, lY, vY) {
            const qY = YY._stream;
            if (void 0 === qY) return !1;
            const BY = qY.pendingByView.get(QY);
            if (BY?.has(lY)) return BY.delete(lY), !1;
            const VY = qY.sentByView.get(QY);
            if (VY?.has(lY)) {
              VY.delete(lY);
              let YY = vY.get(bY);
              return void 0 === YY && (YY = new Map, vY.set(bY, YY)), YY.set(lY, HY.DELETE), !0
            }
          }(lY.parent, this.id, lY.parent[BY], lY.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(lY), this;
        if (lY.isStreamCollection) {
          this.unmarkVisible(lY), this.iterable && !bY && gl(this.items, this.items.indexOf(YY));
          const QY = lY.ref,
            vY = QY._stream;
          if (void 0 !== vY) {
            vY.pendingByView.get(this.id)?.clear();
            const YY = vY.sentByView.get(this.id);
            if (void 0 !== YY && YY.size > 0) {
              const bY = QY[BY];
              let lY = this.changes.get(bY);
              void 0 === lY && (lY = new Map, this.changes.set(bY, lY));
              for (const QY of YY) lY.set(QY, HY.DELETE);
              YY.clear()
            }
          }
          return this
        }
        this.unmarkVisible(lY), this.iterable && !bY && gl(this.items, this.items.indexOf(YY));
        const qY = lY.ref,
          VY = qY.constructor[Symbol.metadata],
          yY = qY[BY];
        this._touchAncestorsOf(lY);
        let pY = this.changes.get(yY);
        if (void 0 === pY && (pY = new Map, this.changes.set(yY, pY)), QY === ol) {
          const YY = lY.parent;
          if (YY && !XQ.isValidInstance(YY) && lY.isFiltered) {
            const QY = vY.isArray ? lY : lY.parentIndex,
              bY = YY[BY];
            let qY = this.changes.get(bY);
            void 0 === qY ? (qY = new Map, this.changes.set(bY, qY)) : qY.get(QY) === HY.ADD && this._dropPendingEntries(lY), qY.set(QY, HY.DELETE), this._recursiveDeleteVisibleChangeTree(lY)
          } else VY?.[hY]?.forEach((YY => this._removeViewField(lY, pY, YY)))
        } else {
          const YY = VY?.[wY];
          if (void 0 !== YY)
            for (let bY = QY; bY > 0; bY &= bY - 1) YY[bY & -bY]?.forEach((YY => this._removeViewField(lY, pY, YY)))
        }
        return void 0 === QY ? this.removeAllTagsOnTree(lY) : this.removeTag(lY, QY), this
      }
      has(YY) {
        return this.isVisible(YY[FY])
      }
      hasTag(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ol;
        return this.hasTagOnTree(YY[FY], QY)
      }
      subscribe(YY, QY) {
        const bY = YY?.[FY];
        if (!bY) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${ul(YY)}`), this;
        if (void 0 === this._root && void 0 !== bY.root && this._bindRoot(bY.root), void 0 !== QY)
          if (bY.isStreamCollection) {
            const bY = jQ(YY);
            null === QY ? bY.priorityByView?.delete(this.id) : (bY.priorityByView ??= new Map).set(this.id, QY)
          } else {
            const QY = YY?.constructor?.name ?? "collection",
              lY = bY.parent;
            if (void 0 === lY) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${QY} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const YY = lY?.constructor?.[Symbol.metadata]?.[bY.parentIndex]?.name,
                HY = YY ? `${lY.constructor.name}#${YY}` : QY;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${HY} is a ${QY}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(bY)) return this;
        const lY = void 0 !== bY.parent && !this.isVisible(bY);
        if (lY ? (this.addParentOf(bY, ol), this._add(YY, ol, !1, !1)) : this.markVisible(bY), this._setSubscribed(bY), bY.isStreamCollection) {
          const QY = YY;
          bY.forEachChild(((YY, bY) => {
            gQ(QY, this.id, bY)
          }))
        } else lY || bY.forEachChild((YY => {
          this.markVisible(YY)
        }));
        return this
      }
      unsubscribe(YY) {
        const QY = YY?.[FY];
        if (!QY) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${ul(YY)}`), this;
        if (!this.isSubscribed(QY)) return this;
        this._clearSubscribed(QY);
        const bY = QY.ref[BY];
        if (QY.isStreamCollection) {
          const QY = YY._stream;
          if (void 0 !== QY) {
            QY.pendingByView.get(this.id)?.clear();
            const YY = QY.sentByView.get(this.id);
            if (void 0 !== YY && YY.size > 0) {
              let QY = this.changes.get(bY);
              void 0 === QY && (QY = new Map, this.changes.set(bY, QY));
              for (const bY of YY) QY.set(bY, HY.DELETE);
              YY.clear()
            }
          }
        } else {
          const YY = QY.isArray;
          let lY = this.changes.get(bY);
          QY.forEachChild(((QY, vY) => {
            void 0 === lY && (lY = new Map, this.changes.set(bY, lY)), lY.set(YY ? QY : vY, HY.DELETE), this.unmarkVisible(QY)
          }))
        }
        return this.unmarkVisible(QY), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let YY = 0, QY = this.items.length; YY < QY; YY++) this.remove(this.items[YY], ol, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(YY) {
        let QY = this.isVisible(YY);
        if (!QY && YY.isVisibilitySharedWithParent)
          if (this.isVisible(YY.parent[FY])) this.markVisible(YY), QY = !0;
          else
            for (let bY = YY.extraParents; void 0 !== bY; bY = bY.next) {
              const lY = bY.ref[FY];
              if (lY.isFiltered && this.isVisible(lY)) {
                this.markVisible(YY), QY = !0;
                break
              }
            }
        return QY
      }
      _recursiveDeleteVisibleChangeTree(YY) {
        YY.forEachChild((YY => {
          this.unmarkVisible(YY), this._recursiveDeleteVisibleChangeTree(YY)
        }))
      }
      _dropPendingEntries(YY) {
        this.changes.delete(YY.ref[BY]), YY.forEachChild((YY => this._dropPendingEntries(YY)))
      }
      _removeViewField(YY, QY, bY) {
        const lY = QY.get(bY) === HY.ADD;
        QY.set(bY, HY.DELETE);
        const vY = YY.ref[YY.encDescriptor.names[bY]],
          qY = vY?.[FY];
        qY && (this.unmarkVisible(qY), this._recursiveDeleteVisibleChangeTree(qY), lY && this._dropPendingEntries(qY))
      }
    }

    function Wl(YY) {
      YY.structSwitchEmitted || (YY.shouldEmitSwitch && (YY.buffer[YY.it.offset++] = 255, QQ.number(YY.buffer, YY.ref[BY], YY.it)), YY.structSwitchEmitted = !0)
    }

    function tl(YY, QY) {
      Nl(YY, QY, HY.ADD)
    }

    function El(YY, QY) {
      if (QY._fullSyncGen === YY.gen) return;
      QY._fullSyncGen = YY.gen;
      if (!YY.hasView || YY.view.isChangeTreeVisible(QY)) {
        const bY = QY.encDescriptor;
        YY.changeTree = QY, YY.ref = QY.ref, YY.encoder = bY.encoder, YY.filter = bY.filter, YY.metadata = bY.metadata, YY.treeIsFiltered = QY.isFiltered, YY.isSchema = bY.isSchema, YY.filterBitmask = bY.filterBitmask, YY.tags = bY.tags, YY.structSwitchEmitted = !1, YY.shouldEmitSwitch = YY.hasView || YY.it.offset > YY.initialOffset || QY !== YY.rootChangeTree, QY.isArray && QY.collDirty.size > 0 && (QY.flags |= 512), Hb(QY, YY, tl)
      }
      Kb(QY, YY, Ul)
    }

    function Ul(YY, QY, bY) {
      El(YY, QY)
    }

    function Nl(YY, QY, bY) {
      if (QY < 0) {
        if (YY.treeIsFiltered !== YY.emitFiltered) return;
        return Wl(YY), void(YY.buffer[YY.it.offset++] = 255 & Math.abs(QY))
      }
      if ((YY.isSchema ? YY.treeIsFiltered || (QY < 32 ? 0 !== (YY.filterBitmask & 1 << QY) : void 0 !== YY.tags[QY]) : YY.treeIsFiltered) !== YY.emitFiltered) return;
      const lY = YY.isEncodeAll ? HY.ADD : bY;
      void 0 !== lY && (void 0 === YY.filter || YY.filter(YY.ref, QY, YY.view)) && (Wl(YY), YY.encoder(YY.self, YY.buffer, YY.changeTree, QY, lY, YY.it, YY.isEncodeAll, YY.hasView, YY.metadata))
    }

    function Il(YY, QY) {
      const bY = new Uint8Array(YY.length + QY.length);
      return bY.set(YY, 0), bY.set(QY, YY.length), bY
    }
    class sl {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(sl.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(YY, QY) {
        this.context = UQ.cache(YY.constructor), this.root = QY ?? new dl(this.context), this.setState(YY)
      }
      setState(YY) {
        this.state = YY, this.state[FY].setRoot(this.root)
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
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          QY = arguments.length > 1 ? arguments[1] : void 0,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY.offset;
        return this._encodeChannel(YY, QY, bY, lY, !1)
      }
      encodeUnreliable() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          QY = arguments.length > 1 ? arguments[1] : void 0,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY.offset;
        return this._encodeChannel(YY, QY, bY, lY, !0)
      }
      _encodeChannel(YY, QY, bY, lY, HY) {
        this.root.pendingFilterRefresh.length > 0 && qb(this.root);
        const vY = void 0 !== QY,
          qY = this.state[FY],
          BY = this._encodeCtx;
        BY.self = this, BY.buffer = bY, BY.it = YY, BY.view = QY, BY.isEncodeAll = !1, BY.hasView = vY, BY.emitFiltered = vY;
        let VY = HY ? this.root.unreliableChanges : this.root.changes;
        for (; VY = VY.next;) {
          const bY = VY.changeTree;
          if (vY && !QY.isChangeTreeVisible(bY)) continue;
          const yY = HY ? bY.unreliableRecorder : bY;
          if (!yY || !yY.has()) continue;
          const pY = bY.encDescriptor;
          BY.changeTree = bY, BY.ref = bY.ref, BY.encoder = pY.encoder, BY.filter = pY.filter, BY.metadata = pY.metadata, BY.treeIsFiltered = bY.isFiltered, BY.isSchema = pY.isSchema, BY.filterBitmask = pY.filterBitmask, BY.tags = pY.tags, BY.structSwitchEmitted = !1, BY.isRootTree = bY === qY, BY.shouldEmitSwitch = vY || YY.offset > lY || !BY.isRootTree, yY.forEachWithCtx(BY, Nl)
        }
        return HY || vY || !this._isStreamBroadcastMode || this._emitStreamBroadcast(bY, YY), YY.offset > bY.byteLength ? (bY = this._resizeBuffer(bY, YY.offset), YY.offset = lY, this._encodeChannel(YY, QY, bY, lY, HY)) : bY.subarray(0, YY.offset)
      }
      encodeFullSync(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : YY.offset;
        this.root.pendingFilterRefresh.length > 0 && qb(this.root);
        const vY = void 0 !== lY,
          qY = this.state[FY],
          BY = this._encodeCtx;
        return BY.self = this, BY.buffer = QY, BY.it = YY, BY.view = lY, BY.isEncodeAll = !0, BY.hasView = vY, BY.emitFiltered = bY, BY.gen = ++this._fullSyncGen, BY.initialOffset = HY, BY.rootChangeTree = qY, El(BY, qY), YY.offset > QY.byteLength ? (QY = this._resizeBuffer(QY, YY.offset), YY.offset = HY, this.encodeFullSync(YY, QY, bY, lY, HY)) : QY.subarray(0, YY.offset)
      }
      _resizeBuffer(YY, QY) {
        const bY = Math.ceil(QY / sl.BUFFER_SIZE) * sl.BUFFER_SIZE,
          lY = new Uint8Array(bY);
        return lY.set(YY), YY === this.sharedBuffer && (this.sharedBuffer = lY), lY
      }
      encodeAll() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(YY, QY, !1)
      }
      encodeAllView(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const HY = bY.offset;
        return lY = this.encodeFullSync(bY, lY, !0, YY, HY), Il(lY.subarray(0, QY), lY.subarray(HY, bY.offset))
      }
      ensureCapacity(YY, QY) {
        if (QY + sl.BUFFER_SIZE <= YY.byteLength) return YY;
        const bY = Math.ceil((QY + sl.BUFFER_SIZE) / sl.BUFFER_SIZE) * sl.BUFFER_SIZE,
          lY = new Uint8Array(bY);
        return lY.set(YY.subarray(0, QY)), YY === this.sharedBuffer && (this.sharedBuffer = lY), lY
      }
      encodeView(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          vY = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const qY = bY.offset;
        this._emitStreamPriority(YY);
        for (const VY of YY.changes.keys()) {
          const QY = YY.changes.get(VY),
            vY = this.root.changeTrees[VY];
          if (void 0 === vY) {
            YY.changes.delete(VY);
            continue
          }
          if (0 === QY.size) continue;
          const qY = vY.encDescriptor,
            yY = qY.encoder,
            pY = qY.metadata,
            ZY = vY.ref,
            CY = vY.refTarget;
          lY = this.ensureCapacity(lY, bY.offset), lY[bY.offset++] = 255, QQ.number(lY, ZY[BY], bY);
          for (const [VY, oY] of QY) {
            let QY;
            if (-1 === VY) {
              const YY = CY.tmpItems,
                QY = CY.deletedIndexes;
              for (let qY = 0; qY < YY.length; qY++) void 0 !== YY[qY] && !0 !== QY[qY] && yY(this, lY, vY, qY, HY.ADD, bY, !1, !0, pY);
              continue
            }
            if ("number" === typeof VY) QY = VY;
            else {
              const bY = VY.indexInParent(ZY);
              if (void 0 === bY) continue;
              if (QY = bY, oY === HY.ADD && vY.getChange(QY) === HY.DELETE) {
                YY.changes.delete(VY.ref[BY]);
                continue
              }
            }
            yY(this, lY, vY, QY, void 0 !== CY[fY](QY) && oY || HY.DELETE, bY, !1, !0, pY)
          }
        }
        return YY.changes.clear(), lY = this.encode(bY, YY, lY), vY ? Il(lY.subarray(0, QY), lY.subarray(qY, bY.offset)) : lY.subarray(qY, bY.offset)
      }
      encodeUnreliableView(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const HY = bY.offset;
        return lY = this.encodeUnreliable(bY, YY, lY, HY), Il(lY.subarray(0, QY), lY.subarray(HY, bY.offset))
      }
      _emitStreamBroadcast(YY, QY) {
        const bY = this.root.streamTrees;
        for (const lY of bY) {
          const bY = lY,
            vY = bY[FY],
            qY = bY[BY];
          if (void 0 === qY) continue;
          const VY = bY._stream,
            yY = VY.broadcastDeletes,
            pY = VY.broadcastPending,
            ZY = VY.sentBroadcast,
            CY = yY.size > 0,
            oY = pY.size > 0,
            xY = vY.encDescriptor,
            KY = xY.encoder,
            eY = xY.metadata;
          if (CY || oY) {
            if (YY[QY.offset++] = 255, QQ.number(YY, qY, QY), CY) {
              for (const bY of yY) KY(this, YY, vY, bY, HY.DELETE, QY, !1, !1, eY);
              yY.clear()
            }
            const lY = VY.maxPerTick,
              oY = [];
            let xY = 0;
            const DY = [];
            for (const qY of pY) {
              if (xY >= lY) break;
              const BY = bY[fY](qY);
              void 0 !== BY ? (KY(this, YY, vY, qY, HY.ADD, QY, !1, !1, eY), ZY.add(qY), oY.push(BY), DY.push(qY), xY++) : DY.push(qY)
            }
            for (const YY of DY) pY.delete(YY);
            for (const bY of oY) {
              const lY = bY[FY];
              if (void 0 === lY) continue;
              const vY = bY[BY];
              if (void 0 === vY) continue;
              YY[QY.offset++] = 255, QQ.number(YY, vY, QY);
              const qY = lY.encDescriptor,
                VY = qY.encoder,
                yY = qY.metadata;
              lY.forEachLive((bY => {
                XQ.hasUnreliableAtIndex(yY, bY) || VY(this, YY, lY, bY, HY.ADD, QY, !1, !1, yY)
              }))
            }
          }
          for (const lY of ZY) {
            const HY = bY[fY](lY);
            if (void 0 === HY) continue;
            const vY = HY[FY];
            if (void 0 === vY || !vY.has()) continue;
            const qY = HY[BY];
            if (void 0 === qY) continue;
            YY[QY.offset++] = 255, QQ.number(YY, qY, QY);
            const VY = vY.encDescriptor,
              yY = VY.encoder,
              pY = VY.metadata;
            vY.forEach(((bY, lY) => {
              bY < 0 || XQ.hasUnreliableAtIndex(pY, bY) || yY(this, YY, vY, bY, lY, QY, !1, !1, pY)
            }))
          }
        }
      }
      _emitStreamPriority(YY) {
        const QY = this.root.streamTrees;
        if (0 === QY.size) return;
        const bY = YY.id;
        for (const lY of QY) {
          const QY = lY,
            vY = QY._stream,
            qY = vY.pendingByView.get(bY);
          if (void 0 === qY || 0 === qY.size) continue;
          const VY = vY.priorityByView?.get(bY),
            yY = void 0 !== VY,
            pY = vY.priority,
            ZY = vY.maxPerTick,
            CY = [],
            oY = [];
          if (yY || void 0 !== pY) {
            const bY = [],
              lY = [];
            let HY = 0;
            for (const vY of qY) {
              const qY = QY[fY](vY);
              if (void 0 === qY) {
                oY.push(vY);
                continue
              }
              const BY = yY ? VY(qY) : pY(YY, qY);
              if (HY < ZY) {
                let YY = HY++;
                for (; YY > 0 && lY[YY - 1] < BY;) lY[YY] = lY[YY - 1], bY[YY] = bY[YY - 1], YY--;
                lY[YY] = BY, bY[YY] = vY
              } else if (BY > lY[ZY - 1]) {
                let YY = ZY - 1;
                for (; YY > 0 && lY[YY - 1] < BY;) lY[YY] = lY[YY - 1], bY[YY] = bY[YY - 1], YY--;
                lY[YY] = BY, bY[YY] = vY
              }
            }
            for (let YY = 0; YY < HY; YY++) CY.push(bY[YY])
          } else
            for (const YY of qY) {
              if (CY.length >= ZY) break;
              CY.push(YY)
            }
          for (const YY of oY) qY.delete(YY);
          const xY = CY.length;
          let KY = vY.sentByView.get(bY);
          void 0 === KY && (KY = new Set, vY.sentByView.set(bY, KY));
          for (let bY = 0; bY < xY; bY++) {
            const lY = CY[bY],
              vY = QY[fY](lY);
            if (void 0 === vY) {
              qY.delete(lY);
              continue
            }
            YY._addImmediate(vY);
            const VY = vY[FY];
            if (void 0 !== VY) {
              const QY = vY[BY];
              let bY = YY.changes.get(QY);
              void 0 === bY && (bY = new Map, YY.changes.set(QY, bY));
              const lY = VY.metadata;
              VY.forEachLive((YY => {
                XQ.hasUnreliableAtIndex(lY, YY) || bY.set(YY, HY.ADD)
              }))
            }
            qY.delete(lY), KY.add(lY)
          }
        }
      }
      discardChanges() {
        const YY = this.root.changes;
        let QY = YY.next;
        const bY = this.root;
        for (; QY;) {
          const YY = QY.next;
          QY.changeTree.endEncode(), bY.releaseNode(QY), QY = YY
        }
        YY.next = void 0, YY.tail = void 0
      }
      discardUnreliableChanges() {
        const YY = this.root.unreliableChanges;
        let QY = YY.next;
        const bY = this.root;
        for (; QY;) {
          const YY = QY.next;
          QY.changeTree.endEncodeUnreliable(), bY.releaseNode(QY), QY = YY
        }
        YY.next = void 0, YY.tail = void 0
      }
      tryEncodeTypeId(YY, QY, bY, lY) {
        const HY = this.context.getTypeId(QY),
          vY = this.context.getTypeId(bY);
        void 0 !== vY ? HY !== vY && (YY[lY.offset++] = 213, QQ.number(YY, vY, lY)) : console.warn(`@colyseus/schema WARNING: Class "${bY.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const YY = this.root;
        if (0 === YY.streamTrees.size) return !1;
        const QY = 0 === YY.activeViews.size;
        for (const bY of YY.streamTrees)
          if (QY ? dQ(bY) : wQ(bY, YY)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class nl extends Error {
      constructor(YY) {
        super(YY), this.name = "DecodingWarning"
      }
    }
    const Ml = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class al {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(YY, QY) {
        let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(YY, QY), void 0 === QY[BY] ? (Ml.value = YY, Object.defineProperty(QY, BY, Ml)) : QY[BY] !== YY && (QY[BY] = YY), bY && (this.refCount[YY] = (this.refCount[YY] || 0) + 1), this.deletedRefs.has(YY) && this.deletedRefs.delete(YY)
      }
      removeRef(YY) {
        const QY = this.refCount[YY];
        if (void 0 !== QY)
          if (0 !== QY)(this.refCount[YY] = QY - 1) <= 0 && this.deletedRefs.add(YY);
          else try {
            const QY = this.refs.get(YY);
            throw new nl(`trying to remove refId '${YY}' with 0 refCount (${QY.constructor.name}: ${JSON.stringify(QY)})`)
          } catch (vH) {
            console.warn(vH)
          } else try {
            throw new nl("trying to remove refId that doesn't exist: " + YY)
          } catch (vH) {
            console.warn(vH)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((YY => {
          if (this.refCount[YY] > 0) return;
          const QY = this.refs.get(YY),
            bY = QY.constructor[Symbol.metadata];
          if (null != bY)
            for (const lY in bY) {
              const YY = QY[bY[lY].name];
              if ("object" === typeof YY && YY) {
                const QY = YY[BY];
                void 0 === QY || this.deletedRefs.has(QY) || this.removeRef(QY)
              }
            } else "function" === typeof QY[xY] && Array.from(QY.values()).forEach((YY => {
              const QY = YY[BY];
              void 0 === QY || this.deletedRefs.has(QY) || this.removeRef(QY)
            }));
          this.refs.delete(YY), delete this.refCount[YY], delete this.callbacks[YY]
        })), this.deletedRefs.clear()
      }
      addCallback(YY, QY, bY) {
        if (void 0 === YY) {
          const YY = "number" === typeof QY ? HY[QY] : QY;
          throw new Error(`Can't addCallback on '${YY}' (refId is undefined)`)
        }
        return this.callbacks[YY] || (this.callbacks[YY] = {}), this.callbacks[YY][QY] || (this.callbacks[YY][QY] = []), this.callbacks[YY][QY].push(bY), () => this.removeCallback(YY, QY, bY)
      }
      removeCallback(YY, QY, bY) {
        const lY = this.callbacks?.[YY]?.[QY]?.indexOf(bY);
        void 0 !== lY && -1 !== lY && gl(this.callbacks[YY][QY], lY)
      }
    }
    class Xl {
      context;
      state;
      root;
      currentRefId = 0;
      mI;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(YY, QY) {
        this.setState(YY), this.context = QY || new UQ(YY.constructor)
      }
      setState(YY) {
        this.state = YY, this.root = new al, this.root.addRef(0, YY)
      }
      decode(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const HY = void 0 !== this.mI ? [] : null,
          vY = this.root,
          qY = YY.byteLength;
        let BY = bY.constructor[pY];
        for (this.currentRefId = 0; QY.offset < qY;) {
          if (YY[QY.offset] == lY) {
            QY.offset++, bY[GY]?.();
            const lY = DQ.number(YY, QY),
              HY = vY.refs.get(lY);
            HY ? (bY = HY, BY = bY.constructor[pY], this.currentRefId = lY) : (console.error(`"refId" not found: ${lY}`, {
              previousRef: bY,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(YY, QY, qY));
            continue
          } - 1 !== BY(this, YY, QY, bY, HY) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(YY, QY, qY))
        }
        return bY[GY]?.(), null !== this.resyncVisited && function(YY, QY) {
          YY.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Ub(YY, YY.state, new Set, QY)
        }(this, HY), null !== HY && this.mI?.(HY), vY.garbageCollectDeletedRefs(), HY
      }
      decodeResync(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(YY, QY)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(YY, QY, bY) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const HY = {
          offset: QY.offset
        };
        for (; QY.offset < bY && (YY[QY.offset] !== lY || (HY.offset = QY.offset + 1, !this.root.refs.has(DQ.number(YY, HY))));) QY.offset++
      }
      getInstanceType(YY, QY, bY) {
        let lY;
        if (213 === YY[QY.offset]) {
          QY.offset++;
          const bY = DQ.number(YY, QY);
          lY = this.context.get(bY)
        }
        return lY || bY
      }
      createInstanceOfType(YY) {
        return YY.initializeForDecoder()
      }
      removeChildRefs(YY, QY) {
        const bY = "string" !== typeof YY[xY],
          lY = YY[BY];
        YY.forEach(((vY, qY) => {
          QY?.push({
            ref: YY,
            refId: lY,
            op: HY.DELETE,
            field: qY,
            value: void 0,
            previousValue: vY
          }), bY && this.root.removeRef(vY[BY])
        }))
      }
    }
    const Tl = jl({
        min: Cl.float64(),
        max: Cl.float64(),
        bits: Cl.uint8(),
        mode: Cl.uint8()
      }, "QuantizedDescriptor"),
      Rl = jl({
        name: Cl.string(),
        type: Cl.string(),
        referencedType: Cl.number(),
        childPrimitive: Cl.string(),
        quantized: Cl.ref(Tl).optional()
      }, "ReflectionField"),
      Sl = jl({
        id: Cl.number(),
        extendsId: Cl.number(),
        fields: Cl.array(Rl)
      }, "ReflectionType"),
      Jl = jl({
        types: Cl.array(Sl),
        rootType: Cl.number()
      }, "Reflection");

    function kl(YY) {
      const QY = YY.root,
        bY = QY.callbacks,
        lY = new WeakMap;
      let vY;

      function qY(YY, bY) {
        let yY = bY.instance?.constructor[Symbol.metadata] || YY,
          pY = bY.instance && "function" === typeof bY.instance.forEach || YY && !hl.is(YY);
        if (yY && !pY) {
          const YY = function(YY, HY, qY, VY) {
            return VY && void 0 !== bY.instance[HY] && !lY.has(vY) && qY(bY.instance[HY], void 0), QY.addCallback(YY[BY], HY, qY)
          };
          return new Proxy({
            listen: function(QY, HY) {
              let qY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (bY.instance) return YY(bY.instance, QY, HY, qY);
              {
                let BY = () => {};
                return bY.onInstanceAvailable(((bY, VY) => {
                  BY = YY(bY, QY, HY, qY && VY && !lY.has(vY))
                })), () => BY()
              }
            },
            onChange: function(YY) {
              return QY.addCallback(bY.instance[BY], HY.REPLACE, YY)
            },
            bindTo: function(YY, lY) {
              return lY || (lY = Object.keys(yY).map((YY => yY[YY].name))), QY.addCallback(bY.instance[BY], HY.REPLACE, (() => {
                lY.forEach((QY => YY[QY] = bY.instance[QY]))
              }))
            }
          }, {
            get(YY, QY) {
              const lY = yY[yY[QY]];
              if (lY) {
                const YY = bY.instance?.[QY],
                  HY = lY => {
                    const HY = VY(bY.instance).listen(QY, ((YY, QY) => {
                      lY(YY, !1), HY?.()
                    }), !1);
                    void 0 !== YY?.[BY] && lY(YY, !0)
                  };
                return qY(lY.type, {
                  instance: void 0 !== YY?.[BY] && YY,
                  parentInstance: bY.instance,
                  onInstanceAvailable: HY
                })
              }
              return YY[QY]
            },
            has: (YY, QY) => void 0 !== yY[QY],
            set(YY, QY, bY) {
              throw new Error("not allowed")
            },
            deleteProperty(YY, QY) {
              throw new Error("not allowed")
            }
          })
        } {
          const YY = function(YY, bY, qY) {
              return qY && YY.forEach(((YY, QY) => bY(YY, QY))), QY.addCallback(YY[BY], HY.ADD, ((YY, QY) => {
                lY.set(bY, !0), vY = bY, bY(YY, QY), lY.delete(bY), vY = void 0
              }))
            },
            qY = function(YY, bY) {
              return QY.addCallback(YY[BY], HY.DELETE, bY)
            },
            VY = function(YY, bY) {
              return QY.addCallback(YY[BY], HY.REPLACE, bY)
            };
          return new Proxy({
            RP: function(QY) {
              let HY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (bY.instance) return YY(bY.instance, QY, HY && !lY.has(vY));
              if (bY.onInstanceAvailable) {
                let qY = () => {};
                return bY.onInstanceAvailable(((bY, BY) => {
                  qY = YY(bY, QY, HY && BY && !lY.has(vY))
                })), () => qY()
              }
            },
            fN: function(YY) {
              if (bY.instance) return qY(bY.instance, YY);
              if (bY.onInstanceAvailable) {
                let QY = () => {};
                return bY.onInstanceAvailable((bY => {
                  QY = qY(bY, YY)
                })), () => QY()
              }
            },
            onChange: function(YY) {
              if (bY.instance) return VY(bY.instance, YY);
              if (bY.onInstanceAvailable) {
                let QY = () => {};
                return bY.onInstanceAvailable((bY => {
                  QY = VY(bY, YY)
                })), () => QY()
              }
            }
          }, {
            get(YY, QY) {
              if (!YY[QY]) throw new Error(`Can't access '${QY}' through callback proxy. access the instance directly.`);
              return YY[QY]
            },
            has: (YY, QY) => void 0 !== YY[QY],
            set(YY, QY, bY) {
              throw new Error("not allowed")
            },
            deleteProperty(YY, QY) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function VY(YY) {
        return qY(void 0, {
          instance: YY
        })
      }
      return YY.mI = function(YY) {
        const QY = new Set;
        for (let lY = 0, vY = YY.length; lY < vY; lY++) {
          const vY = YY[lY],
            qY = vY.refId,
            VY = vY.ref,
            yY = bY[qY];
          if (yY) {
            if ((vY.op & HY.DELETE) === HY.DELETE && hl.isSchema(vY.previousValue)) {
              const YY = bY[vY.previousValue[BY]]?.[HY.DELETE];
              for (let QY = YY?.length - 1; QY >= 0; QY--) YY[QY]()
            }
            if (hl.isSchema(VY)) {
              if (!QY.has(qY)) {
                const YY = yY?.[HY.REPLACE];
                for (let QY = YY?.length - 1; QY >= 0; QY--) YY[QY]()
              }
              if (yY.hasOwnProperty(vY.field)) {
                const YY = yY[vY.field];
                for (let QY = YY?.length - 1; QY >= 0; QY--) YY[QY](vY.value, vY.previousValue)
              }
            } else {
              if ((vY.op & HY.DELETE) === HY.DELETE) {
                if (void 0 !== vY.previousValue) {
                  const YY = yY[HY.DELETE];
                  for (let QY = YY?.length - 1; QY >= 0; QY--) YY[QY](vY.previousValue, vY.dynamicIndex ?? vY.field)
                }
                if ((vY.op & HY.ADD) === HY.ADD) {
                  const YY = yY[HY.ADD];
                  for (let QY = YY?.length - 1; QY >= 0; QY--) YY[QY](vY.value, vY.dynamicIndex ?? vY.field)
                }
              } else if ((vY.op & HY.ADD) === HY.ADD && vY.previousValue !== vY.value) {
                const YY = yY[HY.ADD];
                for (let QY = YY?.length - 1; QY >= 0; QY--) YY[QY](vY.value, vY.dynamicIndex ?? vY.field)
              }
              if (vY.value !== vY.previousValue && (void 0 !== vY.value || void 0 !== vY.previousValue)) {
                const YY = yY[HY.REPLACE];
                for (let QY = YY?.length - 1; QY >= 0; QY--) YY[QY](vY.value, vY.dynamicIndex ?? vY.field)
              }
            }
            QY.add(qY)
          }
        }
      }, VY
    }

    function YH(YY, QY) {
      YY.mI = QY
    }
    Jl.encode = function(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const bY = YY.context,
        lY = new Jl,
        HY = new sl(lY),
        vY = bY.schemas.get(YY.state.constructor);
      vY > 0 && (lY.rootType = vY);
      const qY = new Set,
        BY = {},
        VY = YY => {
          if (void 0 === YY.extendsId || qY.has(YY.extendsId)) {
            qY.add(YY.id), lY.types.push(YY);
            const QY = BY[YY.id];
            void 0 !== QY && (delete BY[YY.id], QY.forEach((YY => VY(YY))))
          } else void 0 === BY[YY.extendsId] && (BY[YY.extendsId] = []), BY[YY.extendsId].push(YY)
        };
      bY.schemas.forEach(((YY, QY) => {
        const lY = new Sl;
        lY.id = Number(YY);
        const HY = Object.getPrototypeOf(QY);
        HY !== hl && (lY.extendsId = bY.schemas.get(HY));
        const vY = QY[Symbol.metadata];
        if (vY !== HY[Symbol.metadata]) {
          const YY = vY[jY] ?? -1;
          for (let QY = 0; QY <= YY; QY++) {
            const YY = vY[QY];
            if (void 0 === YY) continue;
            const HY = YY.name;
            if (!Object.prototype.hasOwnProperty.call(vY, HY)) continue;
            const qY = new Rl;
            let BY;
            if (qY.name = HY, "string" === typeof YY.type) BY = YY.type;
            else if (OQ(YY.type)) {
              const QY = YY.type.quantized;
              BY = "quantized";
              const bY = new Tl;
              bY.min = QY.min, bY.max = QY.max, bY.bits = QY.bits, bY.mode = QY.wrap ? 1 : 0, qY.quantized = bY
            } else {
              let QY;
              hl.is(YY.type) ? (BY = "ref", QY = YY.type) : (BY = Object.keys(YY.type)[0], "string" === typeof YY.type[BY] ? qY.childPrimitive = YY.type[BY] : QY = YY.type[BY]), qY.referencedType = QY ? bY.getTypeId(QY) : -1
            }
            qY.type = BY, lY.fields.push(qY)
          }
        }
        VY(lY)
      }));
      for (const yY in BY) BY[yY].forEach((YY => lY.types.push(YY)));
      return HY.encodeAll(QY).slice(0, QY.offset)
    }, Jl.decode = function(YY, QY) {
      const bY = new Jl;
      new Xl(bY).decode(YY, QY);
      const lY = new UQ;
      bY.types.forEach((YY => {
        const QY = lY.get(YY.extendsId) ?? hl,
          bY = class extends QY {};
        UQ.register(bY), lY.add(bY, YY.id)
      }), {});
      bY.types.forEach((YY => {
        const QY = lY.get(YY.id),
          HY = XQ.initialize(QY),
          vY = [];
        let qY = YY;
        do {
          vY.push(qY), qY = bY.types.find((YY => YY.id === qY.extendsId))
        } while (qY);
        let BY = 0;
        vY.reverse().forEach((YY => {
          ((YY, QY, bY) => {
            QY.fields.forEach(((QY, HY) => {
              const vY = bY + HY;
              if (void 0 !== QY.quantized) {
                const bY = QY.quantized;
                XQ.addField(YY, vY, QY.name, {
                  quantized: uQ({
                    min: bY.min,
                    max: bY.max,
                    bits: bY.bits,
                    mode: 1 === bY.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== QY.referencedType) {
                const bY = QY.type,
                  HY = lY.get(QY.referencedType) ?? QY.childPrimitive;
                "ref" === bY ? XQ.addField(YY, vY, QY.name, HY) : XQ.addField(YY, vY, QY.name, {
                  [bY]: HY
                })
              } else XQ.addField(YY, vY, QY.name, QY.type)
            }))
          })(HY, YY, BY), BY += YY.fields.length
        }))
      }));
      const HY = new(lY.get(bY.rootType || 0));
      return new Xl(HY, lY)
    }, Jl.makeEncodable = function(YY) {
      const QY = YY[Symbol.metadata];
      if (!QY) return YY;
      const bY = QY[jY];
      if (void 0 === bY) return YY;
      for (let lY = 0; lY <= bY; lY++) {
        const bY = QY[lY];
        bY && XQ.defineField(YY, QY, lY, bY.name, bY.type)
      }
      return Object.prototype.hasOwnProperty.call(YY, PY) && delete YY[PY], YY
    };
    class QH {
      vZ;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(YY) {
        this.vZ = YY, this.vZ.mI = this.mI.bind(this)
      }
      get callbacks() {
        return this.vZ.root.callbacks
      }
      get state() {
        return this.vZ.state
      }
      addCallback(YY, QY, bY) {
        return this.vZ.root.addCallback(YY, QY, bY)
      }
      addCallbackOrWaitCollectionAvailable(YY, QY, bY, lY) {
        let vY = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          qY = () => {};
        const VY = () => qY(),
          yY = YY[QY];
        if (yY && void 0 !== yY[BY]) return vY = vY && !1 === this.isTriggering, bY === HY.ADD && vY && yY.forEach(((YY, QY) => {
          lY(YY, QY)
        })), this.addCallback(yY[BY], bY, lY);
        {
          let HY;
          return HY = this.addCallback(YY[BY], QY, ((YY, QY) => {
            null !== YY && void 0 !== YY && (HY(), qY = this.addCallback(YY[BY], bY, lY))
          })), qY = HY, VY
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(YY, QY, bY) {
        let lY = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        lY = lY && !1 === this.isTriggering;
        const HY = YY[QY];
        return lY && null !== HY && void 0 !== HY && bY(HY, void 0), this.addCallback(YY[BY], QY, bY)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const YY = arguments.length <= 0 ? void 0 : arguments[0],
            QY = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(YY[BY], HY.REPLACE, QY)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], HY.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], HY.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      RP() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], HY.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], HY.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      fN() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], HY.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], HY.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(YY, QY, bY) {
        let lY = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const vY = YY.constructor[Symbol.metadata];
        bY || (bY = Object.keys(vY).filter((YY => !isNaN(Number(YY)))).map((YY => vY[YY].name)));
        const qY = () => {
          for (const lY of bY) {
            const bY = YY[lY];
            void 0 !== bY && (QY[lY] = bY)
          }
        };
        return lY && qY(), this.addCallback(YY[BY], HY.REPLACE, qY)
      }
      mI(YY) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let QY = 0, bY = YY.length; QY < bY; QY++) {
          const bY = YY[QY],
            lY = bY.refId,
            vY = bY.ref,
            qY = this.callbacks[lY];
          if (qY) {
            if ((bY.op & HY.DELETE) === HY.DELETE && hl.isSchema(bY.previousValue)) {
              const YY = bY.previousValue[BY],
                QY = this.callbacks[YY]?.[HY.DELETE];
              if (QY)
                for (let bY = QY.length - 1; bY >= 0; bY--) try {
                  QY[bY]()
                } catch (vH) {
                  console.error(vH)
                }
            }
            if (hl.isSchema(vY)) {
              if (!this.uniqueRefIds.has(lY)) {
                const YY = qY[HY.REPLACE];
                if (YY)
                  for (let QY = YY.length - 1; QY >= 0; QY--) try {
                    YY[QY]()
                  } catch (vH) {
                    console.error(vH)
                  }
              }
              const YY = qY[bY.field];
              if (YY)
                for (let QY = YY.length - 1; QY >= 0; QY--) try {
                  YY[QY](bY.value, bY.previousValue)
                } catch (vH) {
                  console.error(vH)
                }
            } else {
              const YY = bY.dynamicIndex ?? bY.field;
              if ((bY.op & HY.DELETE) === HY.DELETE) {
                if (void 0 !== bY.previousValue) {
                  const QY = qY[HY.DELETE];
                  if (QY)
                    for (let lY = QY.length - 1; lY >= 0; lY--) try {
                      QY[lY](bY.previousValue, YY)
                    } catch (vH) {
                      console.error(vH)
                    }
                }
                if ((bY.op & HY.ADD) === HY.ADD) {
                  const QY = qY[HY.ADD];
                  if (QY)
                    for (let lY = QY.length - 1; lY >= 0; lY--) try {
                      QY[lY](bY.value, YY)
                    } catch (vH) {
                      console.error(vH)
                    }
                }
              } else if ((bY.op & HY.ADD) === HY.ADD && bY.previousValue !== bY.value) {
                const QY = qY[HY.ADD];
                if (QY)
                  for (let lY = QY.length - 1; lY >= 0; lY--) try {
                    QY[lY](bY.value, YY)
                  } catch (vH) {
                    console.error(vH)
                  }
              }
              if (bY.value !== bY.previousValue) {
                const QY = qY[HY.REPLACE];
                if (QY)
                  for (let lY = QY.length - 1; lY >= 0; lY--) try {
                    QY[lY](YY, bY.value)
                  } catch (vH) {
                    console.error(vH)
                  }
              }
            }
            this.uniqueRefIds.add(lY)
          }
        }
        this.isTriggering = !1
      }
    }
    const bH = {
      get(YY) {
        if (YY instanceof Xl) return new QH(YY);
        if ("vZ" in YY.lK) return new QH(YY.lK.vZ);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(YY) {
        if (YY instanceof Xl) return kl(YY);
        if ("vZ" in YY.lK) return kl(YY.lK.vZ);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (YY, QY) => YH(YY, QY)
    };
    class lH {
      _free = [];
      _factory;
      _maxSize;
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = YY, this._maxSize = QY.maxSize ?? 1 / 0;
        const bY = QY.preallocate ?? 0;
        for (let lY = 0; lY < bY; lY++) this._free.push(YY())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(YY) {
        hl.reset(YY), this._free.length < this._maxSize && this._free.push(YY)
      }
      get size() {
        return this._free.length
      }
    }

    function HH(YY) {
      return new lH((() => new YY), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    LQ("map", {
      constructor: Hl
    }), LQ("array", {
      constructor: bl
    }), LQ("set", {
      constructor: ql
    }), LQ("collection", {
      constructor: vl
    })
  },
  12404: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      __addDisposableResource: () => OY,
      __assign: () => vY,
      __asyncDelegator: () => rY,
      __asyncGenerator: () => PY,
      __asyncValues: () => jY,
      __await: () => mY,
      __awaiter: () => oY,
      __classPrivateFieldGet: () => zY,
      __classPrivateFieldIn: () => uY,
      __classPrivateFieldSet: () => iY,
      __createBinding: () => xY,
      __decorate: () => BY,
      __disposeResources: () => tY,
      __esDecorate: () => yY,
      __exportStar: () => KY,
      __extends: () => HY,
      __generator: () => FY,
      __importDefault: () => gY,
      __importStar: () => dY,
      __makeTemplateObject: () => cY,
      __metadata: () => CY,
      __param: () => VY,
      __propKey: () => ZY,
      __read: () => DY,
      __rest: () => qY,
      __rewriteRelativeImportExtension: () => EY,
      __runInitializers: () => pY,
      __setFunctionName: () => fY,
      __spread: () => GY,
      __spreadArray: () => LY,
      __spreadArrays: () => AY,
      __values: () => eY,
      default: () => UY
    });
    var lY = function(YY, QY) {
      return lY = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(YY, QY) {
        YY.__proto__ = QY
      } || function(YY, QY) {
        for (var bY in QY) Object.prototype.hasOwnProperty.call(QY, bY) && (YY[bY] = QY[bY])
      }, lY(YY, QY)
    };

    function HY(YY, QY) {
      if ("function" !== typeof QY && null !== QY) throw new TypeError("Class extends value " + String(QY) + " is not a constructor or null");

      function bY() {
        this.constructor = YY
      }
      lY(YY, QY), YY.prototype = null === QY ? Object.create(QY) : (bY.prototype = QY.prototype, new bY)
    }
    var vY = function() {
      return vY = Object.assign || function(YY) {
        for (var QY, bY = 1, lY = arguments.length; bY < lY; bY++)
          for (var HY in QY = arguments[bY]) Object.prototype.hasOwnProperty.call(QY, HY) && (YY[HY] = QY[HY]);
        return YY
      }, vY.apply(this, arguments)
    };

    function qY(YY, QY) {
      var bY = {};
      for (var lY in YY) Object.prototype.hasOwnProperty.call(YY, lY) && QY.indexOf(lY) < 0 && (bY[lY] = YY[lY]);
      if (null != YY && "function" === typeof Object.getOwnPropertySymbols) {
        var HY = 0;
        for (lY = Object.getOwnPropertySymbols(YY); HY < lY.length; HY++) QY.indexOf(lY[HY]) < 0 && Object.prototype.propertyIsEnumerable.call(YY, lY[HY]) && (bY[lY[HY]] = YY[lY[HY]])
      }
      return bY
    }

    function BY(YY, QY, bY, lY) {
      var HY, vY = arguments.length,
        qY = vY < 3 ? QY : null === lY ? lY = Object.getOwnPropertyDescriptor(QY, bY) : lY;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) qY = Reflect.decorate(YY, QY, bY, lY);
      else
        for (var BY = YY.length - 1; BY >= 0; BY--)(HY = YY[BY]) && (qY = (vY < 3 ? HY(qY) : vY > 3 ? HY(QY, bY, qY) : HY(QY, bY)) || qY);
      return vY > 3 && qY && Object.defineProperty(QY, bY, qY), qY
    }

    function VY(YY, QY) {
      return function(bY, lY) {
        QY(bY, lY, YY)
      }
    }

    function yY(YY, QY, bY, lY, HY, vY) {
      function qY(YY) {
        if (void 0 !== YY && "function" !== typeof YY) throw new TypeError("Function expected");
        return YY
      }
      for (var BY, VY = lY.kind, yY = "getter" === VY ? "get" : "setter" === VY ? "set" : "value", pY = !QY && YY ? lY.static ? YY : YY.prototype : null, ZY = QY || (pY ? Object.getOwnPropertyDescriptor(pY, lY.name) : {}), fY = !1, CY = bY.length - 1; CY >= 0; CY--) {
        var oY = {};
        for (var FY in lY) oY[FY] = "access" === FY ? {} : lY[FY];
        for (var FY in lY.access) oY.access[FY] = lY.access[FY];
        oY.addInitializer = function(YY) {
          if (fY) throw new TypeError("Cannot add initializers after decoration has completed");
          vY.push(qY(YY || null))
        };
        var xY = (0, bY[CY])("accessor" === VY ? {
          get: ZY.get,
          set: ZY.set
        } : ZY[yY], oY);
        if ("accessor" === VY) {
          if (void 0 === xY) continue;
          if (null === xY || "object" !== typeof xY) throw new TypeError("Object expected");
          (BY = qY(xY.get)) && (ZY.get = BY), (BY = qY(xY.set)) && (ZY.set = BY), (BY = qY(xY.init)) && HY.unshift(BY)
        } else(BY = qY(xY)) && ("field" === VY ? HY.unshift(BY) : ZY[yY] = BY)
      }
      pY && Object.defineProperty(pY, lY.name, ZY), fY = !0
    }

    function pY(YY, QY, bY) {
      for (var lY = arguments.length > 2, HY = 0; HY < QY.length; HY++) bY = lY ? QY[HY].call(YY, bY) : QY[HY].call(YY);
      return lY ? bY : void 0
    }

    function ZY(YY) {
      return "symbol" === typeof YY ? YY : "".concat(YY)
    }

    function fY(YY, QY, bY) {
      return "symbol" === typeof QY && (QY = QY.description ? "[".concat(QY.description, "]") : ""), Object.defineProperty(YY, "name", {
        configurable: !0,
        value: bY ? "".concat(bY, " ", QY) : QY
      })
    }

    function CY(YY, QY) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(YY, QY)
    }

    function oY(YY, QY, bY, lY) {
      return new(bY || (bY = Promise))((function(HY, vY) {
        function qY(YY) {
          try {
            VY(lY.next(YY))
          } catch (QY) {
            vY(QY)
          }
        }

        function BY(YY) {
          try {
            VY(lY.throw(YY))
          } catch (QY) {
            vY(QY)
          }
        }

        function VY(YY) {
          var QY;
          YY.done ? HY(YY.value) : (QY = YY.value, QY instanceof bY ? QY : new bY((function(YY) {
            YY(QY)
          }))).then(qY, BY)
        }
        VY((lY = lY.apply(YY, QY || [])).next())
      }))
    }

    function FY(YY, QY) {
      var bY, lY, HY, vY = {
          label: 0,
          sent: function() {
            if (1 & HY[0]) throw HY[1];
            return HY[1]
          },
          trys: [],
          ops: []
        },
        qY = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return qY.next = BY(0), qY.throw = BY(1), qY.return = BY(2), "function" === typeof Symbol && (qY[Symbol.iterator] = function() {
        return this
      }), qY;

      function BY(BY) {
        return function(VY) {
          return function(BY) {
            if (bY) throw new TypeError("Generator is already executing.");
            for (; qY && (qY = 0, BY[0] && (vY = 0)), vY;) try {
              if (bY = 1, lY && (HY = 2 & BY[0] ? lY.return : BY[0] ? lY.throw || ((HY = lY.return) && HY.call(lY), 0) : lY.next) && !(HY = HY.call(lY, BY[1])).done) return HY;
              switch (lY = 0, HY && (BY = [2 & BY[0], HY.value]), BY[0]) {
                case 0:
                case 1:
                  HY = BY;
                  break;
                case 4:
                  return vY.label++, {
                    value: BY[1],
                    done: !1
                  };
                case 5:
                  vY.label++, lY = BY[1], BY = [0];
                  continue;
                case 7:
                  BY = vY.ops.pop(), vY.trys.pop();
                  continue;
                default:
                  if (!(HY = (HY = vY.trys).length > 0 && HY[HY.length - 1]) && (6 === BY[0] || 2 === BY[0])) {
                    vY = 0;
                    continue
                  }
                  if (3 === BY[0] && (!HY || BY[1] > HY[0] && BY[1] < HY[3])) {
                    vY.label = BY[1];
                    break
                  }
                  if (6 === BY[0] && vY.label < HY[1]) {
                    vY.label = HY[1], HY = BY;
                    break
                  }
                  if (HY && vY.label < HY[2]) {
                    vY.label = HY[2], vY.ops.push(BY);
                    break
                  }
                  HY[2] && vY.ops.pop(), vY.trys.pop();
                  continue
              }
              BY = QY.call(YY, vY)
            } catch (VY) {
              BY = [6, VY], lY = 0
            } finally {
              bY = HY = 0
            }
            if (5 & BY[0]) throw BY[1];
            return {
              value: BY[0] ? BY[1] : void 0,
              done: !0
            }
          }([BY, VY])
        }
      }
    }
    var xY = Object.create ? function(YY, QY, bY, lY) {
      void 0 === lY && (lY = bY);
      var HY = Object.getOwnPropertyDescriptor(QY, bY);
      HY && !("get" in HY ? !QY.__esModule : HY.writable || HY.configurable) || (HY = {
        enumerable: !0,
        get: function() {
          return QY[bY]
        }
      }), Object.defineProperty(YY, lY, HY)
    } : function(YY, QY, bY, lY) {
      void 0 === lY && (lY = bY), YY[lY] = QY[bY]
    };

    function KY(YY, QY) {
      for (var bY in YY) "default" === bY || Object.prototype.hasOwnProperty.call(QY, bY) || xY(QY, YY, bY)
    }

    function eY(YY) {
      var QY = "function" === typeof Symbol && Symbol.iterator,
        bY = QY && YY[QY],
        lY = 0;
      if (bY) return bY.call(YY);
      if (YY && "number" === typeof YY.length) return {
        next: function() {
          return YY && lY >= YY.length && (YY = void 0), {
            value: YY && YY[lY++],
            done: !YY
          }
        }
      };
      throw new TypeError(QY ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function DY(YY, QY) {
      var bY = "function" === typeof Symbol && YY[Symbol.iterator];
      if (!bY) return YY;
      var lY, HY, vY = bY.call(YY),
        qY = [];
      try {
        for (;
          (void 0 === QY || QY-- > 0) && !(lY = vY.next()).done;) qY.push(lY.value)
      } catch (BY) {
        HY = {
          error: BY
        }
      } finally {
        try {
          lY && !lY.done && (bY = vY.return) && bY.call(vY)
        } finally {
          if (HY) throw HY.error
        }
      }
      return qY
    }

    function GY() {
      for (var YY = [], QY = 0; QY < arguments.length; QY++) YY = YY.concat(DY(arguments[QY]));
      return YY
    }

    function AY() {
      for (var YY = 0, QY = 0, bY = arguments.length; QY < bY; QY++) YY += arguments[QY].length;
      var lY = Array(YY),
        HY = 0;
      for (QY = 0; QY < bY; QY++)
        for (var vY = arguments[QY], qY = 0, BY = vY.length; qY < BY; qY++, HY++) lY[HY] = vY[qY];
      return lY
    }

    function LY(YY, QY, bY) {
      if (bY || 2 === arguments.length)
        for (var lY, HY = 0, vY = QY.length; HY < vY; HY++) !lY && HY in QY || (lY || (lY = Array.prototype.slice.call(QY, 0, HY)), lY[HY] = QY[HY]);
      return YY.concat(lY || Array.prototype.slice.call(QY))
    }

    function mY(YY) {
      return this instanceof mY ? (this.v = YY, this) : new mY(YY)
    }

    function PY(YY, QY, bY) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var lY, HY = bY.apply(YY, QY || []),
        vY = [];
      return lY = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), qY("next"), qY("throw"), qY("return", (function(YY) {
        return function(QY) {
          return Promise.resolve(QY).then(YY, yY)
        }
      })), lY[Symbol.asyncIterator] = function() {
        return this
      }, lY;

      function qY(YY, QY) {
        HY[YY] && (lY[YY] = function(QY) {
          return new Promise((function(bY, lY) {
            vY.push([YY, QY, bY, lY]) > 1 || BY(YY, QY)
          }))
        }, QY && (lY[YY] = QY(lY[YY])))
      }

      function BY(YY, QY) {
        try {
          (bY = HY[YY](QY)).value instanceof mY ? Promise.resolve(bY.value.v).then(VY, yY) : pY(vY[0][2], bY)
        } catch (lY) {
          pY(vY[0][3], lY)
        }
        var bY
      }

      function VY(YY) {
        BY("next", YY)
      }

      function yY(YY) {
        BY("throw", YY)
      }

      function pY(YY, QY) {
        YY(QY), vY.shift(), vY.length && BY(vY[0][0], vY[0][1])
      }
    }

    function rY(YY) {
      var QY, bY;
      return QY = {}, lY("next"), lY("throw", (function(YY) {
        throw YY
      })), lY("return"), QY[Symbol.iterator] = function() {
        return this
      }, QY;

      function lY(lY, HY) {
        QY[lY] = YY[lY] ? function(QY) {
          return (bY = !bY) ? {
            value: mY(YY[lY](QY)),
            done: !1
          } : HY ? HY(QY) : QY
        } : HY
      }
    }

    function jY(YY) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var QY, bY = YY[Symbol.asyncIterator];
      return bY ? bY.call(YY) : (YY = eY(YY), QY = {}, lY("next"), lY("throw"), lY("return"), QY[Symbol.asyncIterator] = function() {
        return this
      }, QY);

      function lY(bY) {
        QY[bY] = YY[bY] && function(QY) {
          return new Promise((function(lY, HY) {
            (function(YY, QY, bY, lY) {
              Promise.resolve(lY).then((function(QY) {
                YY({
                  value: QY,
                  done: bY
                })
              }), QY)
            })(lY, HY, (QY = YY[bY](QY)).done, QY.value)
          }))
        }
      }
    }

    function cY(YY, QY) {
      return Object.defineProperty ? Object.defineProperty(YY, "raw", {
        value: QY
      }) : YY.raw = QY, YY
    }
    var hY = Object.create ? function(YY, QY) {
        Object.defineProperty(YY, "default", {
          enumerable: !0,
          value: QY
        })
      } : function(YY, QY) {
        YY.default = QY
      },
      wY = function(YY) {
        return wY = Object.getOwnPropertyNames || function(YY) {
          var QY = [];
          for (var bY in YY) Object.prototype.hasOwnProperty.call(YY, bY) && (QY[QY.length] = bY);
          return QY
        }, wY(YY)
      };

    function dY(YY) {
      if (YY && YY.__esModule) return YY;
      var QY = {};
      if (null != YY)
        for (var bY = wY(YY), lY = 0; lY < bY.length; lY++) "default" !== bY[lY] && xY(QY, YY, bY[lY]);
      return hY(QY, YY), QY
    }

    function gY(YY) {
      return YY && YY.__esModule ? YY : {
        default: YY
      }
    }

    function zY(YY, QY, bY, lY) {
      if ("a" === bY && !lY) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof QY ? YY !== QY || !lY : !QY.has(YY)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === bY ? lY : "a" === bY ? lY.call(YY) : lY ? lY.value : QY.get(YY)
    }

    function iY(YY, QY, bY, lY, HY) {
      if ("m" === lY) throw new TypeError("Private method is not writable");
      if ("a" === lY && !HY) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof QY ? YY !== QY || !HY : !QY.has(YY)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === lY ? HY.call(YY, bY) : HY ? HY.value = bY : QY.set(YY, bY), bY
    }

    function uY(YY, QY) {
      if (null === QY || "object" !== typeof QY && "function" !== typeof QY) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof YY ? QY === YY : YY.has(QY)
    }

    function OY(YY, QY, bY) {
      if (null !== QY && void 0 !== QY) {
        if ("object" !== typeof QY && "function" !== typeof QY) throw new TypeError("Object expected.");
        var lY, HY;
        if (bY) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          lY = QY[Symbol.asyncDispose]
        }
        if (void 0 === lY) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          lY = QY[Symbol.dispose], bY && (HY = lY)
        }
        if ("function" !== typeof lY) throw new TypeError("Object not disposable.");
        HY && (lY = function() {
          try {
            HY.call(this)
          } catch (YY) {
            return Promise.reject(YY)
          }
        }), YY.stack.push({
          value: QY,
          dispose: lY,
          async: bY
        })
      } else bY && YY.stack.push({
        async: !0
      });
      return QY
    }
    var WY = "function" === typeof SuppressedError ? SuppressedError : function(YY, QY, bY) {
      var lY = new Error(bY);
      return lY.name = "SuppressedError", lY.error = YY, lY.suppressed = QY, lY
    };

    function tY(YY) {
      function QY(QY) {
        YY.error = YY.hasError ? new WY(QY, YY.error, "An error was suppressed during disposal.") : QY, YY.hasError = !0
      }
      var bY, lY = 0;
      return function HY() {
        for (; bY = YY.stack.pop();) try {
          if (!bY.async && 1 === lY) return lY = 0, YY.stack.push(bY), Promise.resolve().then(HY);
          if (bY.dispose) {
            var vY = bY.dispose.call(bY.value);
            if (bY.async) return lY |= 2, Promise.resolve(vY).then(HY, (function(YY) {
              return QY(YY), HY()
            }))
          } else lY |= 1
        } catch (qY) {
          QY(qY)
        }
        if (1 === lY) return YY.hasError ? Promise.reject(YY.error) : Promise.resolve();
        if (YY.hasError) throw YY.error
      }()
    }

    function EY(YY, QY) {
      return "string" === typeof YY && /^\.\.?\//.test(YY) ? YY.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(YY, bY, lY, HY, vY) {
        return bY ? QY ? ".jsx" : ".js" : !lY || HY && vY ? lY + HY + "." + vY.toLowerCase() + "js" : YY
      })) : YY
    }
    const UY = {
      __extends: HY,
      __assign: vY,
      __rest: qY,
      __decorate: BY,
      __param: VY,
      __esDecorate: yY,
      __runInitializers: pY,
      __propKey: ZY,
      __setFunctionName: fY,
      __metadata: CY,
      __awaiter: oY,
      __generator: FY,
      __createBinding: xY,
      __exportStar: KY,
      __values: eY,
      __read: DY,
      __spread: GY,
      __spreadArrays: AY,
      __spreadArray: LY,
      __await: mY,
      __asyncGenerator: PY,
      __asyncDelegator: rY,
      __asyncValues: jY,
      __makeTemplateObject: cY,
      __importStar: dY,
      __importDefault: gY,
      __classPrivateFieldGet: zY,
      __classPrivateFieldSet: iY,
      __classPrivateFieldIn: uY,
      __addDisposableResource: OY,
      __disposeResources: tY,
      __rewriteRelativeImportExtension: EY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);