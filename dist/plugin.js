// src/index.ts
var e = {
	async setup(e) {
		await (await t()).setup(e);
	},
	mount: (e, t, n) => {
		let r = document.createElement("section");
		r.style.cssText = "display:flex;align-items:center;flex-wrap:wrap;gap:16px;padding:14px;border:1px solid var(--line);border-radius:12px;margin:10px 0 16px;background:var(--soft)";
		let i = document.createElement("img");
		i.width = i.height = 172, i.style.cssText = "border-radius:8px;max-width:100%;height:auto", i.alt = "用手机 QQ 扫码绑定机器人", i.hidden = !0;
		let a = document.createElement("div");
		a.style.cssText = "flex:1 1 155px;min-width:0";
		let o = document.createElement("strong");
		o.textContent = "QQ 扫码登录";
		let s = document.createElement("p");
		s.style.cssText = "font-size:13px;line-height:1.65;margin:6px 0 10px;overflow-wrap:anywhere", s.setAttribute("role", "status");
		let c = document.createElement("button");
		c.type = "button", c.className = "primary", c.textContent = "扫码登录";
		let l = document.createElement("button");
		l.type = "button", l.textContent = "取消", l.hidden = !0, a.append(o, s, c, l), r.append(i, a), e.append(r);
		let u = !1, d = 0, f, p, m = 0;
		function h() {
			i.hidden = !0, i.removeAttribute("src"), l.hidden = !0;
		}
		function g() {
			clearTimeout(p), d++, f && n.call("cancel-login", { id: f }).catch(() => {}), f = void 0, h();
		}
		function _(e) {
			h(), f = void 0, s.textContent = e ? "已绑定 AppID " + e + "。可在消息中心查看在线状态。" : "可扫码绑定，也可手动填写下方凭据。", c.textContent = e ? "重新扫码" : "扫码登录", c.disabled = !1;
		}
		async function v(e, t = !1) {
			if (!(u || e !== d)) {
				try {
					let r = await n.call(t ? "login" : "login-status");
					if (u || e !== d) {
						t && r.id && r.id !== f && n.call("cancel-login", { id: r.id }).catch(() => {});
						return;
					}
					if (m = 0, !r.id) {
						_(r.appId);
						return;
					}
					if (f = r.id, c.disabled = r.phase === "saving", c.textContent = "刷新二维码", l.hidden = c.disabled, r.phase === "failed") {
						h(), s.textContent = r.error || "扫码未完成，请重试";
						return;
					}
					r.image ? (i.getAttribute("src") !== r.image && (i.src = r.image), i.hidden = !1) : i.hidden = !0, s.textContent = r.phase === "saving" ? "已授权，正在保存…" : r.image ? "打开手机 QQ 扫一扫，选择机器人并确认。授权后自动保存凭据，二维码过期会自动更新。" : "正在获取二维码…";
				} catch {
					if (u || e !== d) return;
					if (++m >= 5 || t) {
						h(), c.disabled = !1, c.textContent = "重新获取", s.textContent = "连接暂时不可用，请重新打开设置或重试。";
						return;
					}
				}
				p = setTimeout(() => v(e), 1100);
			}
		}
		async function y() {
			let e = f;
			f = void 0;
			let t = ++d;
			clearTimeout(p), h(), c.disabled = !0, s.textContent = "正在获取二维码…", e && await n.call("cancel-login", { id: e }).catch(() => {}), await v(t, !0);
		}
		let b = String(n.settings?.get("appId") || "");
		return c.onclick = () => void y(), l.onclick = () => {
			g(), _(b);
		}, c.disabled = !0, s.textContent = "正在检查绑定状态…", n.call("login-status").then((e) => {
			u || d || ((b = e.appId) && !e.id ? _(b) : y());
		}).catch(() => {
			u || _(b);
		}), () => {
			u = !0, g();
		};
	}
};
export { e as default };
async function t() {
	let { createRequire: e } = await import("node:module"), t = e(import.meta.url), n = { exports: {} };
	n.exports;
	var r = Object.create, { getPrototypeOf: i, defineProperty: a, getOwnPropertyNames: o, getOwnPropertyDescriptor: s } = Object, c = Object.prototype.hasOwnProperty;
	function l(e) {
		return this[e];
	}
	var u, d, f = (e, t, n) => {
		var s = typeof e == "object" && !!e;
		if (s) {
			var f = t ? u ??= /* @__PURE__ */ new WeakMap() : d ??= /* @__PURE__ */ new WeakMap(), p = f.get(e);
			if (p) return p;
		}
		n = e == null ? {} : r(i(e));
		let m = t || !e || !e.__esModule || !c.call(e, "default") ? a(n, "default", {
			value: e,
			enumerable: !0
		}) : n;
		if (e && typeof e == "object" || typeof e == "function") for (let t of o(e)) c.call(m, t) || a(m, t, {
			get: l.bind(e, t),
			enumerable: !0
		});
		return s && f.set(e, m), m;
	}, p = (e) => {
		var t = (m ??= /* @__PURE__ */ new WeakMap()).get(e), n;
		if (t) return t;
		if (t = a({}, "__esModule", { value: !0 }), e && typeof e == "object" || typeof e == "function") for (var r of o(e)) c.call(t, r) || a(t, r, {
			get: l.bind(e, r),
			enumerable: !(n = s(e, r)) || n.enumerable
		});
		return m.set(e, t), t;
	}, m, h = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), g = (e, t) => {
		for (var n in t) a(e, n, {
			get: t[n],
			enumerable: !0,
			configurable: !0
		});
	}, _ = h(function(e, t) {
		t.exports = {
			MODE_NUMBER: 1,
			MODE_ALPHA_NUM: 2,
			MODE_8BIT_BYTE: 4,
			MODE_KANJI: 8
		};
	}), v = h(function(e, t) {
		var n = _();
		function r(e) {
			this.mode = n.MODE_8BIT_BYTE, this.data = e;
		}
		r.prototype = {
			getLength: function() {
				return this.data.length;
			},
			write: function(e) {
				for (var t = 0; t < this.data.length; t++) e.put(this.data.charCodeAt(t), 8);
			}
		}, t.exports = r;
	}), y = h(function(e, t) {
		var n = {
			glog: function(e) {
				if (e < 1) throw Error("glog(" + e + ")");
				return n.LOG_TABLE[e];
			},
			gexp: function(e) {
				for (; e < 0;) e += 255;
				for (; e >= 256;) e -= 255;
				return n.EXP_TABLE[e];
			},
			EXP_TABLE: Array(256),
			LOG_TABLE: Array(256)
		};
		for (r = 0; r < 8; r++) n.EXP_TABLE[r] = 1 << r;
		for (var r = 8; r < 256; r++) n.EXP_TABLE[r] = n.EXP_TABLE[r - 4] ^ n.EXP_TABLE[r - 5] ^ n.EXP_TABLE[r - 6] ^ n.EXP_TABLE[r - 8];
		for (var r = 0; r < 255; r++) n.LOG_TABLE[n.EXP_TABLE[r]] = r;
		var r;
		t.exports = n;
	}), b = h(function(e, t) {
		var n = y();
		function r(e, t) {
			if (e.length === void 0) throw Error(e.length + "/" + t);
			for (var n = 0; n < e.length && e[n] === 0;) n++;
			this.num = Array(e.length - n + t);
			for (var r = 0; r < e.length - n; r++) this.num[r] = e[r + n];
		}
		r.prototype = {
			get: function(e) {
				return this.num[e];
			},
			getLength: function() {
				return this.num.length;
			},
			multiply: function(e) {
				for (var t = Array(this.getLength() + e.getLength() - 1), i = 0; i < this.getLength(); i++) for (var a = 0; a < e.getLength(); a++) t[i + a] ^= n.gexp(n.glog(this.get(i)) + n.glog(e.get(a)));
				return new r(t, 0);
			},
			mod: function(e) {
				if (this.getLength() - e.getLength() < 0) return this;
				for (var t = n.glog(this.get(0)) - n.glog(e.get(0)), i = Array(this.getLength()), a = 0; a < this.getLength(); a++) i[a] = this.get(a);
				for (var o = 0; o < e.getLength(); o++) i[o] ^= n.gexp(n.glog(e.get(o)) + t);
				return new r(i, 0).mod(e);
			}
		}, t.exports = r;
	}), x = h(function(e, t) {
		t.exports = {
			PATTERN000: 0,
			PATTERN001: 1,
			PATTERN010: 2,
			PATTERN011: 3,
			PATTERN100: 4,
			PATTERN101: 5,
			PATTERN110: 6,
			PATTERN111: 7
		};
	}), S = h(function(e, t) {
		var n = _(), r = b(), i = y(), a = x(), o = {
			PATTERN_POSITION_TABLE: [
				[],
				[6, 18],
				[6, 22],
				[6, 26],
				[6, 30],
				[6, 34],
				[
					6,
					22,
					38
				],
				[
					6,
					24,
					42
				],
				[
					6,
					26,
					46
				],
				[
					6,
					28,
					50
				],
				[
					6,
					30,
					54
				],
				[
					6,
					32,
					58
				],
				[
					6,
					34,
					62
				],
				[
					6,
					26,
					46,
					66
				],
				[
					6,
					26,
					48,
					70
				],
				[
					6,
					26,
					50,
					74
				],
				[
					6,
					30,
					54,
					78
				],
				[
					6,
					30,
					56,
					82
				],
				[
					6,
					30,
					58,
					86
				],
				[
					6,
					34,
					62,
					90
				],
				[
					6,
					28,
					50,
					72,
					94
				],
				[
					6,
					26,
					50,
					74,
					98
				],
				[
					6,
					30,
					54,
					78,
					102
				],
				[
					6,
					28,
					54,
					80,
					106
				],
				[
					6,
					32,
					58,
					84,
					110
				],
				[
					6,
					30,
					58,
					86,
					114
				],
				[
					6,
					34,
					62,
					90,
					118
				],
				[
					6,
					26,
					50,
					74,
					98,
					122
				],
				[
					6,
					30,
					54,
					78,
					102,
					126
				],
				[
					6,
					26,
					52,
					78,
					104,
					130
				],
				[
					6,
					30,
					56,
					82,
					108,
					134
				],
				[
					6,
					34,
					60,
					86,
					112,
					138
				],
				[
					6,
					30,
					58,
					86,
					114,
					142
				],
				[
					6,
					34,
					62,
					90,
					118,
					146
				],
				[
					6,
					30,
					54,
					78,
					102,
					126,
					150
				],
				[
					6,
					24,
					50,
					76,
					102,
					128,
					154
				],
				[
					6,
					28,
					54,
					80,
					106,
					132,
					158
				],
				[
					6,
					32,
					58,
					84,
					110,
					136,
					162
				],
				[
					6,
					26,
					54,
					82,
					110,
					138,
					166
				],
				[
					6,
					30,
					58,
					86,
					114,
					142,
					170
				]
			],
			G15: 1335,
			G18: 7973,
			G15_MASK: 21522,
			getBCHTypeInfo: function(e) {
				for (var t = e << 10; o.getBCHDigit(t) - o.getBCHDigit(o.G15) >= 0;) t ^= o.G15 << o.getBCHDigit(t) - o.getBCHDigit(o.G15);
				return (e << 10 | t) ^ o.G15_MASK;
			},
			getBCHTypeNumber: function(e) {
				for (var t = e << 12; o.getBCHDigit(t) - o.getBCHDigit(o.G18) >= 0;) t ^= o.G18 << o.getBCHDigit(t) - o.getBCHDigit(o.G18);
				return e << 12 | t;
			},
			getBCHDigit: function(e) {
				for (var t = 0; e !== 0;) t++, e >>>= 1;
				return t;
			},
			getPatternPosition: function(e) {
				return o.PATTERN_POSITION_TABLE[e - 1];
			},
			getMask: function(e, t, n) {
				switch (e) {
					case a.PATTERN000: return (t + n) % 2 == 0;
					case a.PATTERN001: return t % 2 == 0;
					case a.PATTERN010: return n % 3 == 0;
					case a.PATTERN011: return (t + n) % 3 == 0;
					case a.PATTERN100: return (Math.floor(t / 2) + Math.floor(n / 3)) % 2 == 0;
					case a.PATTERN101: return t * n % 2 + t * n % 3 == 0;
					case a.PATTERN110: return (t * n % 2 + t * n % 3) % 2 == 0;
					case a.PATTERN111: return (t * n % 3 + (t + n) % 2) % 2 == 0;
					default: throw Error("bad maskPattern:" + e);
				}
			},
			getErrorCorrectPolynomial: function(e) {
				for (var t = new r([1], 0), n = 0; n < e; n++) t = t.multiply(new r([1, i.gexp(n)], 0));
				return t;
			},
			getLengthInBits: function(e, t) {
				if (1 <= t && t < 10) switch (e) {
					case n.MODE_NUMBER: return 10;
					case n.MODE_ALPHA_NUM: return 9;
					case n.MODE_8BIT_BYTE:
					case n.MODE_KANJI: return 8;
					default: throw Error("mode:" + e);
				}
				else if (t < 27) switch (e) {
					case n.MODE_NUMBER: return 12;
					case n.MODE_ALPHA_NUM: return 11;
					case n.MODE_8BIT_BYTE: return 16;
					case n.MODE_KANJI: return 10;
					default: throw Error("mode:" + e);
				}
				else if (t < 41) switch (e) {
					case n.MODE_NUMBER: return 14;
					case n.MODE_ALPHA_NUM: return 13;
					case n.MODE_8BIT_BYTE: return 16;
					case n.MODE_KANJI: return 12;
					default: throw Error("mode:" + e);
				}
				else throw Error("type:" + t);
			},
			getLostPoint: function(e) {
				var t = e.getModuleCount(), n = 0, r = 0, i = 0;
				for (r = 0; r < t; r++) for (i = 0; i < t; i++) {
					for (var a = 0, o = e.isDark(r, i), s = -1; s <= 1; s++) if (!(r + s < 0 || t <= r + s)) for (var c = -1; c <= 1; c++) i + c < 0 || t <= i + c || (s !== 0 || c !== 0) && o === e.isDark(r + s, i + c) && a++;
					a > 5 && (n += 3 + a - 5);
				}
				for (r = 0; r < t - 1; r++) for (i = 0; i < t - 1; i++) {
					var l = 0;
					e.isDark(r, i) && l++, e.isDark(r + 1, i) && l++, e.isDark(r, i + 1) && l++, e.isDark(r + 1, i + 1) && l++, (l === 0 || l === 4) && (n += 3);
				}
				for (r = 0; r < t; r++) for (i = 0; i < t - 6; i++) e.isDark(r, i) && !e.isDark(r, i + 1) && e.isDark(r, i + 2) && e.isDark(r, i + 3) && e.isDark(r, i + 4) && !e.isDark(r, i + 5) && e.isDark(r, i + 6) && (n += 40);
				for (i = 0; i < t; i++) for (r = 0; r < t - 6; r++) e.isDark(r, i) && !e.isDark(r + 1, i) && e.isDark(r + 2, i) && e.isDark(r + 3, i) && e.isDark(r + 4, i) && !e.isDark(r + 5, i) && e.isDark(r + 6, i) && (n += 40);
				var u = 0;
				for (i = 0; i < t; i++) for (r = 0; r < t; r++) e.isDark(r, i) && u++;
				var d = Math.abs(100 * u / t / t - 50) / 5;
				return n += d * 10;
			}
		};
		t.exports = o;
	}), C = h(function(e, t) {
		t.exports = {
			L: 1,
			M: 0,
			Q: 3,
			H: 2
		};
	}), w = h(function(e, t) {
		var n = C();
		function r(e, t) {
			this.totalCount = e, this.dataCount = t;
		}
		r.RS_BLOCK_TABLE = [
			[
				1,
				26,
				19
			],
			[
				1,
				26,
				16
			],
			[
				1,
				26,
				13
			],
			[
				1,
				26,
				9
			],
			[
				1,
				44,
				34
			],
			[
				1,
				44,
				28
			],
			[
				1,
				44,
				22
			],
			[
				1,
				44,
				16
			],
			[
				1,
				70,
				55
			],
			[
				1,
				70,
				44
			],
			[
				2,
				35,
				17
			],
			[
				2,
				35,
				13
			],
			[
				1,
				100,
				80
			],
			[
				2,
				50,
				32
			],
			[
				2,
				50,
				24
			],
			[
				4,
				25,
				9
			],
			[
				1,
				134,
				108
			],
			[
				2,
				67,
				43
			],
			[
				2,
				33,
				15,
				2,
				34,
				16
			],
			[
				2,
				33,
				11,
				2,
				34,
				12
			],
			[
				2,
				86,
				68
			],
			[
				4,
				43,
				27
			],
			[
				4,
				43,
				19
			],
			[
				4,
				43,
				15
			],
			[
				2,
				98,
				78
			],
			[
				4,
				49,
				31
			],
			[
				2,
				32,
				14,
				4,
				33,
				15
			],
			[
				4,
				39,
				13,
				1,
				40,
				14
			],
			[
				2,
				121,
				97
			],
			[
				2,
				60,
				38,
				2,
				61,
				39
			],
			[
				4,
				40,
				18,
				2,
				41,
				19
			],
			[
				4,
				40,
				14,
				2,
				41,
				15
			],
			[
				2,
				146,
				116
			],
			[
				3,
				58,
				36,
				2,
				59,
				37
			],
			[
				4,
				36,
				16,
				4,
				37,
				17
			],
			[
				4,
				36,
				12,
				4,
				37,
				13
			],
			[
				2,
				86,
				68,
				2,
				87,
				69
			],
			[
				4,
				69,
				43,
				1,
				70,
				44
			],
			[
				6,
				43,
				19,
				2,
				44,
				20
			],
			[
				6,
				43,
				15,
				2,
				44,
				16
			],
			[
				4,
				101,
				81
			],
			[
				1,
				80,
				50,
				4,
				81,
				51
			],
			[
				4,
				50,
				22,
				4,
				51,
				23
			],
			[
				3,
				36,
				12,
				8,
				37,
				13
			],
			[
				2,
				116,
				92,
				2,
				117,
				93
			],
			[
				6,
				58,
				36,
				2,
				59,
				37
			],
			[
				4,
				46,
				20,
				6,
				47,
				21
			],
			[
				7,
				42,
				14,
				4,
				43,
				15
			],
			[
				4,
				133,
				107
			],
			[
				8,
				59,
				37,
				1,
				60,
				38
			],
			[
				8,
				44,
				20,
				4,
				45,
				21
			],
			[
				12,
				33,
				11,
				4,
				34,
				12
			],
			[
				3,
				145,
				115,
				1,
				146,
				116
			],
			[
				4,
				64,
				40,
				5,
				65,
				41
			],
			[
				11,
				36,
				16,
				5,
				37,
				17
			],
			[
				11,
				36,
				12,
				5,
				37,
				13
			],
			[
				5,
				109,
				87,
				1,
				110,
				88
			],
			[
				5,
				65,
				41,
				5,
				66,
				42
			],
			[
				5,
				54,
				24,
				7,
				55,
				25
			],
			[
				11,
				36,
				12
			],
			[
				5,
				122,
				98,
				1,
				123,
				99
			],
			[
				7,
				73,
				45,
				3,
				74,
				46
			],
			[
				15,
				43,
				19,
				2,
				44,
				20
			],
			[
				3,
				45,
				15,
				13,
				46,
				16
			],
			[
				1,
				135,
				107,
				5,
				136,
				108
			],
			[
				10,
				74,
				46,
				1,
				75,
				47
			],
			[
				1,
				50,
				22,
				15,
				51,
				23
			],
			[
				2,
				42,
				14,
				17,
				43,
				15
			],
			[
				5,
				150,
				120,
				1,
				151,
				121
			],
			[
				9,
				69,
				43,
				4,
				70,
				44
			],
			[
				17,
				50,
				22,
				1,
				51,
				23
			],
			[
				2,
				42,
				14,
				19,
				43,
				15
			],
			[
				3,
				141,
				113,
				4,
				142,
				114
			],
			[
				3,
				70,
				44,
				11,
				71,
				45
			],
			[
				17,
				47,
				21,
				4,
				48,
				22
			],
			[
				9,
				39,
				13,
				16,
				40,
				14
			],
			[
				3,
				135,
				107,
				5,
				136,
				108
			],
			[
				3,
				67,
				41,
				13,
				68,
				42
			],
			[
				15,
				54,
				24,
				5,
				55,
				25
			],
			[
				15,
				43,
				15,
				10,
				44,
				16
			],
			[
				4,
				144,
				116,
				4,
				145,
				117
			],
			[
				17,
				68,
				42
			],
			[
				17,
				50,
				22,
				6,
				51,
				23
			],
			[
				19,
				46,
				16,
				6,
				47,
				17
			],
			[
				2,
				139,
				111,
				7,
				140,
				112
			],
			[
				17,
				74,
				46
			],
			[
				7,
				54,
				24,
				16,
				55,
				25
			],
			[
				34,
				37,
				13
			],
			[
				4,
				151,
				121,
				5,
				152,
				122
			],
			[
				4,
				75,
				47,
				14,
				76,
				48
			],
			[
				11,
				54,
				24,
				14,
				55,
				25
			],
			[
				16,
				45,
				15,
				14,
				46,
				16
			],
			[
				6,
				147,
				117,
				4,
				148,
				118
			],
			[
				6,
				73,
				45,
				14,
				74,
				46
			],
			[
				11,
				54,
				24,
				16,
				55,
				25
			],
			[
				30,
				46,
				16,
				2,
				47,
				17
			],
			[
				8,
				132,
				106,
				4,
				133,
				107
			],
			[
				8,
				75,
				47,
				13,
				76,
				48
			],
			[
				7,
				54,
				24,
				22,
				55,
				25
			],
			[
				22,
				45,
				15,
				13,
				46,
				16
			],
			[
				10,
				142,
				114,
				2,
				143,
				115
			],
			[
				19,
				74,
				46,
				4,
				75,
				47
			],
			[
				28,
				50,
				22,
				6,
				51,
				23
			],
			[
				33,
				46,
				16,
				4,
				47,
				17
			],
			[
				8,
				152,
				122,
				4,
				153,
				123
			],
			[
				22,
				73,
				45,
				3,
				74,
				46
			],
			[
				8,
				53,
				23,
				26,
				54,
				24
			],
			[
				12,
				45,
				15,
				28,
				46,
				16
			],
			[
				3,
				147,
				117,
				10,
				148,
				118
			],
			[
				3,
				73,
				45,
				23,
				74,
				46
			],
			[
				4,
				54,
				24,
				31,
				55,
				25
			],
			[
				11,
				45,
				15,
				31,
				46,
				16
			],
			[
				7,
				146,
				116,
				7,
				147,
				117
			],
			[
				21,
				73,
				45,
				7,
				74,
				46
			],
			[
				1,
				53,
				23,
				37,
				54,
				24
			],
			[
				19,
				45,
				15,
				26,
				46,
				16
			],
			[
				5,
				145,
				115,
				10,
				146,
				116
			],
			[
				19,
				75,
				47,
				10,
				76,
				48
			],
			[
				15,
				54,
				24,
				25,
				55,
				25
			],
			[
				23,
				45,
				15,
				25,
				46,
				16
			],
			[
				13,
				145,
				115,
				3,
				146,
				116
			],
			[
				2,
				74,
				46,
				29,
				75,
				47
			],
			[
				42,
				54,
				24,
				1,
				55,
				25
			],
			[
				23,
				45,
				15,
				28,
				46,
				16
			],
			[
				17,
				145,
				115
			],
			[
				10,
				74,
				46,
				23,
				75,
				47
			],
			[
				10,
				54,
				24,
				35,
				55,
				25
			],
			[
				19,
				45,
				15,
				35,
				46,
				16
			],
			[
				17,
				145,
				115,
				1,
				146,
				116
			],
			[
				14,
				74,
				46,
				21,
				75,
				47
			],
			[
				29,
				54,
				24,
				19,
				55,
				25
			],
			[
				11,
				45,
				15,
				46,
				46,
				16
			],
			[
				13,
				145,
				115,
				6,
				146,
				116
			],
			[
				14,
				74,
				46,
				23,
				75,
				47
			],
			[
				44,
				54,
				24,
				7,
				55,
				25
			],
			[
				59,
				46,
				16,
				1,
				47,
				17
			],
			[
				12,
				151,
				121,
				7,
				152,
				122
			],
			[
				12,
				75,
				47,
				26,
				76,
				48
			],
			[
				39,
				54,
				24,
				14,
				55,
				25
			],
			[
				22,
				45,
				15,
				41,
				46,
				16
			],
			[
				6,
				151,
				121,
				14,
				152,
				122
			],
			[
				6,
				75,
				47,
				34,
				76,
				48
			],
			[
				46,
				54,
				24,
				10,
				55,
				25
			],
			[
				2,
				45,
				15,
				64,
				46,
				16
			],
			[
				17,
				152,
				122,
				4,
				153,
				123
			],
			[
				29,
				74,
				46,
				14,
				75,
				47
			],
			[
				49,
				54,
				24,
				10,
				55,
				25
			],
			[
				24,
				45,
				15,
				46,
				46,
				16
			],
			[
				4,
				152,
				122,
				18,
				153,
				123
			],
			[
				13,
				74,
				46,
				32,
				75,
				47
			],
			[
				48,
				54,
				24,
				14,
				55,
				25
			],
			[
				42,
				45,
				15,
				32,
				46,
				16
			],
			[
				20,
				147,
				117,
				4,
				148,
				118
			],
			[
				40,
				75,
				47,
				7,
				76,
				48
			],
			[
				43,
				54,
				24,
				22,
				55,
				25
			],
			[
				10,
				45,
				15,
				67,
				46,
				16
			],
			[
				19,
				148,
				118,
				6,
				149,
				119
			],
			[
				18,
				75,
				47,
				31,
				76,
				48
			],
			[
				34,
				54,
				24,
				34,
				55,
				25
			],
			[
				20,
				45,
				15,
				61,
				46,
				16
			]
		], r.getRSBlocks = function(e, t) {
			var n = r.getRsBlockTable(e, t);
			if (n === void 0) throw Error("bad rs block @ typeNumber:" + e + "/errorCorrectLevel:" + t);
			for (var i = n.length / 3, a = [], o = 0; o < i; o++) for (var s = n[o * 3 + 0], c = n[o * 3 + 1], l = n[o * 3 + 2], u = 0; u < s; u++) a.push(new r(c, l));
			return a;
		}, r.getRsBlockTable = function(e, t) {
			switch (t) {
				case n.L: return r.RS_BLOCK_TABLE[(e - 1) * 4 + 0];
				case n.M: return r.RS_BLOCK_TABLE[(e - 1) * 4 + 1];
				case n.Q: return r.RS_BLOCK_TABLE[(e - 1) * 4 + 2];
				case n.H: return r.RS_BLOCK_TABLE[(e - 1) * 4 + 3];
			}
		}, t.exports = r;
	}), T = h(function(e, t) {
		function n() {
			this.buffer = [], this.length = 0;
		}
		n.prototype = {
			get: function(e) {
				var t = Math.floor(e / 8);
				return (this.buffer[t] >>> 7 - e % 8 & 1) == 1;
			},
			put: function(e, t) {
				for (var n = 0; n < t; n++) this.putBit((e >>> t - n - 1 & 1) == 1);
			},
			getLengthInBits: function() {
				return this.length;
			},
			putBit: function(e) {
				var t = Math.floor(this.length / 8);
				this.buffer.length <= t && this.buffer.push(0), e && (this.buffer[t] |= 128 >>> this.length % 8), this.length++;
			}
		}, t.exports = n;
	}), ee = h(function(e, t) {
		var n = v(), r = S(), i = b(), a = w(), o = T();
		function s(e, t) {
			this.typeNumber = e, this.errorCorrectLevel = t, this.modules = null, this.moduleCount = 0, this.dataCache = null, this.dataList = [];
		}
		s.prototype = {
			addData: function(e) {
				var t = new n(e);
				this.dataList.push(t), this.dataCache = null;
			},
			isDark: function(e, t) {
				if (e < 0 || this.moduleCount <= e || t < 0 || this.moduleCount <= t) throw Error(e + "," + t);
				return this.modules[e][t];
			},
			getModuleCount: function() {
				return this.moduleCount;
			},
			make: function() {
				if (this.typeNumber < 1) {
					var e = 1;
					for (e = 1; e < 40; e++) {
						for (var t = a.getRSBlocks(e, this.errorCorrectLevel), n = new o(), i = 0, s = 0; s < t.length; s++) i += t[s].dataCount;
						for (var c = 0; c < this.dataList.length; c++) {
							var l = this.dataList[c];
							n.put(l.mode, 4), n.put(l.getLength(), r.getLengthInBits(l.mode, e)), l.write(n);
						}
						if (n.getLengthInBits() <= i * 8) break;
					}
					this.typeNumber = e;
				}
				this.makeImpl(!1, this.getBestMaskPattern());
			},
			makeImpl: function(e, t) {
				this.moduleCount = this.typeNumber * 4 + 17, this.modules = Array(this.moduleCount);
				for (var n = 0; n < this.moduleCount; n++) {
					this.modules[n] = Array(this.moduleCount);
					for (var r = 0; r < this.moduleCount; r++) this.modules[n][r] = null;
				}
				this.setupPositionProbePattern(0, 0), this.setupPositionProbePattern(this.moduleCount - 7, 0), this.setupPositionProbePattern(0, this.moduleCount - 7), this.setupPositionAdjustPattern(), this.setupTimingPattern(), this.setupTypeInfo(e, t), this.typeNumber >= 7 && this.setupTypeNumber(e), this.dataCache === null && (this.dataCache = s.createData(this.typeNumber, this.errorCorrectLevel, this.dataList)), this.mapData(this.dataCache, t);
			},
			setupPositionProbePattern: function(e, t) {
				for (var n = -1; n <= 7; n++) if (!(e + n <= -1 || this.moduleCount <= e + n)) for (var r = -1; r <= 7; r++) t + r <= -1 || this.moduleCount <= t + r || (0 <= n && n <= 6 && (r === 0 || r === 6) || 0 <= r && r <= 6 && (n === 0 || n === 6) || 2 <= n && n <= 4 && 2 <= r && r <= 4 ? this.modules[e + n][t + r] = !0 : this.modules[e + n][t + r] = !1);
			},
			getBestMaskPattern: function() {
				for (var e = 0, t = 0, n = 0; n < 8; n++) {
					this.makeImpl(!0, n);
					var i = r.getLostPoint(this);
					(n === 0 || e > i) && (e = i, t = n);
				}
				return t;
			},
			createMovieClip: function(e, t, n) {
				var r = e.createEmptyMovieClip(t, n);
				this.make();
				for (var i = 0; i < this.modules.length; i++) for (var a = +i, o = 0; o < this.modules[i].length; o++) {
					var s = +o;
					this.modules[i][o] && (r.beginFill(0, 100), r.moveTo(s, a), r.lineTo(s + 1, a), r.lineTo(s + 1, a + 1), r.lineTo(s, a + 1), r.endFill());
				}
				return r;
			},
			setupTimingPattern: function() {
				for (var e = 8; e < this.moduleCount - 8; e++) this.modules[e][6] === null && (this.modules[e][6] = e % 2 == 0);
				for (var t = 8; t < this.moduleCount - 8; t++) this.modules[6][t] === null && (this.modules[6][t] = t % 2 == 0);
			},
			setupPositionAdjustPattern: function() {
				for (var e = r.getPatternPosition(this.typeNumber), t = 0; t < e.length; t++) for (var n = 0; n < e.length; n++) {
					var i = e[t], a = e[n];
					if (this.modules[i][a] === null) for (var o = -2; o <= 2; o++) for (var s = -2; s <= 2; s++) Math.abs(o) === 2 || Math.abs(s) === 2 || o === 0 && s === 0 ? this.modules[i + o][a + s] = !0 : this.modules[i + o][a + s] = !1;
				}
			},
			setupTypeNumber: function(e) {
				for (var t = r.getBCHTypeNumber(this.typeNumber), n, i = 0; i < 18; i++) n = !e && (t >> i & 1) == 1, this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = n;
				for (var a = 0; a < 18; a++) n = !e && (t >> a & 1) == 1, this.modules[a % 3 + this.moduleCount - 8 - 3][Math.floor(a / 3)] = n;
			},
			setupTypeInfo: function(e, t) {
				for (var n = this.errorCorrectLevel << 3 | t, i = r.getBCHTypeInfo(n), a, o = 0; o < 15; o++) a = !e && (i >> o & 1) == 1, o < 6 ? this.modules[o][8] = a : o < 8 ? this.modules[o + 1][8] = a : this.modules[this.moduleCount - 15 + o][8] = a;
				for (var s = 0; s < 15; s++) a = !e && (i >> s & 1) == 1, s < 8 ? this.modules[8][this.moduleCount - s - 1] = a : s < 9 ? this.modules[8][15 - s - 1 + 1] = a : this.modules[8][15 - s - 1] = a;
				this.modules[this.moduleCount - 8][8] = !e;
			},
			mapData: function(e, t) {
				for (var n = -1, i = this.moduleCount - 1, a = 7, o = 0, s = this.moduleCount - 1; s > 0; s -= 2) for (s === 6 && s--;;) {
					for (var c = 0; c < 2; c++) if (this.modules[i][s - c] === null) {
						var l = !1;
						o < e.length && (l = (e[o] >>> a & 1) == 1), r.getMask(t, i, s - c) && (l = !l), this.modules[i][s - c] = l, --a === -1 && (o++, a = 7);
					}
					if ((i += n) < 0 || this.moduleCount <= i) {
						i -= n, n = -n;
						break;
					}
				}
			}
		}, s.PAD0 = 236, s.PAD1 = 17, s.createData = function(e, t, n) {
			for (var i = a.getRSBlocks(e, t), c = new o(), l = 0; l < n.length; l++) {
				var u = n[l];
				c.put(u.mode, 4), c.put(u.getLength(), r.getLengthInBits(u.mode, e)), u.write(c);
			}
			for (var d = 0, f = 0; f < i.length; f++) d += i[f].dataCount;
			if (c.getLengthInBits() > d * 8) throw Error("code length overflow. (" + c.getLengthInBits() + ">" + d * 8 + ")");
			for (c.getLengthInBits() + 4 <= d * 8 && c.put(0, 4); c.getLengthInBits() % 8 != 0;) c.putBit(!1);
			for (; !(c.getLengthInBits() >= d * 8 || (c.put(s.PAD0, 8), c.getLengthInBits() >= d * 8));) c.put(s.PAD1, 8);
			return s.createBytes(c, i);
		}, s.createBytes = function(e, t) {
			for (var n = 0, a = 0, o = 0, s = Array(t.length), c = Array(t.length), l = 0; l < t.length; l++) {
				var u = t[l].dataCount, d = t[l].totalCount - u;
				a = Math.max(a, u), o = Math.max(o, d), s[l] = Array(u);
				for (var f = 0; f < s[l].length; f++) s[l][f] = 255 & e.buffer[f + n];
				n += u;
				var p = r.getErrorCorrectPolynomial(d), m = new i(s[l], p.getLength() - 1).mod(p);
				c[l] = Array(p.getLength() - 1);
				for (var h = 0; h < c[l].length; h++) {
					var g = h + m.getLength() - c[l].length;
					c[l][h] = g >= 0 ? m.get(g) : 0;
				}
			}
			for (var _ = 0, v = 0; v < t.length; v++) _ += t[v].totalCount;
			for (var y = Array(_), b = 0, x = 0; x < a; x++) for (var S = 0; S < t.length; S++) x < s[S].length && (y[b++] = s[S][x]);
			for (var C = 0; C < o; C++) for (var w = 0; w < t.length; w++) C < c[w].length && (y[b++] = c[w][C]);
			return y;
		}, t.exports = s;
	}), te = h(function(e, t) {
		var n = ee(), r = C(), i = "\x1B[40m  \x1B[0m", a = "\x1B[47m  \x1B[0m", o = function(e) {
			return e ? i : a;
		}, s = function(e) {
			return { times: function(t) {
				return Array(t).join(e);
			} };
		}, c = function(e, t) {
			for (var n = Array(e), r = 0; r < e; r++) n[r] = t;
			return n;
		};
		t.exports = {
			error: r.L,
			generate: function(e, t, r) {
				typeof t == "function" && (r = t, t = {});
				var i = new n(-1, this.error);
				i.addData(e), i.make();
				var l = "";
				if (t && t.small) {
					var u = !0, d = !1, f = i.getModuleCount(), p = i.modules.slice(), m = f % 2 == 1;
					m && p.push(c(f, d));
					var h = {
						WHITE_ALL: "█",
						WHITE_BLACK: "▀",
						BLACK_WHITE: "▄",
						BLACK_ALL: " "
					}, g = s(h.BLACK_WHITE).times(f + 3), _ = s(h.WHITE_BLACK).times(f + 3);
					l += g + "\n";
					for (var v = 0; v < f; v += 2) {
						l += h.WHITE_ALL;
						for (var y = 0; y < f; y++) p[v][y] === d && p[v + 1][y] === d ? l += h.WHITE_ALL : p[v][y] === d && p[v + 1][y] === u ? l += h.WHITE_BLACK : p[v][y] === u && p[v + 1][y] === d ? l += h.BLACK_WHITE : l += h.BLACK_ALL;
						l += h.WHITE_ALL + "\n";
					}
					m || (l += _);
				} else {
					var b = s(a).times(i.getModuleCount() + 3);
					l += b + "\n", i.modules.forEach(function(e) {
						l += a, l += e.map(o).join(""), l += a + "\n";
					}), l += b;
				}
				r ? r(l) : console.log(l);
			},
			setErrorLevel: function(e) {
				this.error = r[e] || this.error;
			}
		};
	}), ne = h(function(e, t) {
		t.exports = function() {
			return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
		};
	}), E = h(function(e) {
		var t, n = [
			0,
			26,
			44,
			70,
			100,
			134,
			172,
			196,
			242,
			292,
			346,
			404,
			466,
			532,
			581,
			655,
			733,
			815,
			901,
			991,
			1085,
			1156,
			1258,
			1364,
			1474,
			1588,
			1706,
			1828,
			1921,
			2051,
			2185,
			2323,
			2465,
			2611,
			2761,
			2876,
			3034,
			3196,
			3362,
			3532,
			3706
		];
		e.getSymbolSize = function(e) {
			if (!e) throw Error("\"version\" cannot be null or undefined");
			if (e < 1 || e > 40) throw Error("\"version\" should be in range from 1 to 40");
			return e * 4 + 17;
		}, e.getSymbolTotalCodewords = function(e) {
			return n[e];
		}, e.getBCHDigit = function(e) {
			let t = 0;
			for (; e !== 0;) t++, e >>>= 1;
			return t;
		}, e.setToSJISFunction = function(e) {
			if (typeof e != "function") throw Error("\"toSJISFunc\" is not a valid function.");
			t = e;
		}, e.isKanjiModeEnabled = function() {
			return typeof t < "u";
		}, e.toSJIS = function(e) {
			return t(e);
		};
	}), re = h(function(e) {
		e.L = { bit: 1 }, e.M = { bit: 0 }, e.Q = { bit: 3 }, e.H = { bit: 2 };
		function t(t) {
			if (typeof t != "string") throw Error("Param is not a string");
			switch (t.toLowerCase()) {
				case "l":
				case "low": return e.L;
				case "m":
				case "medium": return e.M;
				case "q":
				case "quartile": return e.Q;
				case "h":
				case "high": return e.H;
				default: throw Error("Unknown EC Level: " + t);
			}
		}
		e.isValid = function(e) {
			return e && typeof e.bit < "u" && e.bit >= 0 && e.bit < 4;
		}, e.from = function(n, r) {
			if (e.isValid(n)) return n;
			try {
				return t(n);
			} catch {
				return r;
			}
		};
	}), ie = h(function(e, t) {
		function n() {
			this.buffer = [], this.length = 0;
		}
		n.prototype = {
			get: function(e) {
				let t = Math.floor(e / 8);
				return (this.buffer[t] >>> 7 - e % 8 & 1) == 1;
			},
			put: function(e, t) {
				for (let n = 0; n < t; n++) this.putBit((e >>> t - n - 1 & 1) == 1);
			},
			getLengthInBits: function() {
				return this.length;
			},
			putBit: function(e) {
				let t = Math.floor(this.length / 8);
				this.buffer.length <= t && this.buffer.push(0), e && (this.buffer[t] |= 128 >>> this.length % 8), this.length++;
			}
		}, t.exports = n;
	}), D = h(function(e, t) {
		function n(e) {
			if (!e || e < 1) throw Error("BitMatrix size must be defined and greater than 0");
			this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
		}
		n.prototype.set = function(e, t, n, r) {
			let i = e * this.size + t;
			this.data[i] = n, r && (this.reservedBit[i] = !0);
		}, n.prototype.get = function(e, t) {
			return this.data[e * this.size + t];
		}, n.prototype.xor = function(e, t, n) {
			this.data[e * this.size + t] ^= n;
		}, n.prototype.isReserved = function(e, t) {
			return this.reservedBit[e * this.size + t];
		}, t.exports = n;
	}), ae = h(function(e) {
		var t = E().getSymbolSize;
		e.getRowColCoords = function(e) {
			if (e === 1) return [];
			let n = Math.floor(e / 7) + 2, r = t(e), i = r === 145 ? 26 : Math.ceil((r - 13) / (2 * n - 2)) * 2, a = [r - 7];
			for (let e = 1; e < n - 1; e++) a[e] = a[e - 1] - i;
			return a.push(6), a.reverse();
		}, e.getPositions = function(t) {
			let n = [], r = e.getRowColCoords(t), i = r.length;
			for (let e = 0; e < i; e++) for (let t = 0; t < i; t++) e === 0 && t === 0 || e === 0 && t === i - 1 || e === i - 1 && t === 0 || n.push([r[e], r[t]]);
			return n;
		};
	}), O = h(function(e) {
		var t = E().getSymbolSize;
		e.getPositions = function(e) {
			let n = t(e);
			return [
				[0, 0],
				[n - 7, 0],
				[0, n - 7]
			];
		};
	}), oe = h(function(e) {
		e.Patterns = {
			PATTERN000: 0,
			PATTERN001: 1,
			PATTERN010: 2,
			PATTERN011: 3,
			PATTERN100: 4,
			PATTERN101: 5,
			PATTERN110: 6,
			PATTERN111: 7
		};
		var t = {
			N1: 3,
			N2: 3,
			N3: 40,
			N4: 10
		};
		e.isValid = function(e) {
			return e != null && e !== "" && !isNaN(e) && e >= 0 && e <= 7;
		}, e.from = function(t) {
			return e.isValid(t) ? parseInt(t, 10) : void 0;
		}, e.getPenaltyN1 = function(e) {
			let n = e.size, r = 0, i = 0, a = 0, o = null, s = null;
			for (let c = 0; c < n; c++) {
				i = a = 0, o = s = null;
				for (let l = 0; l < n; l++) {
					let n = e.get(c, l);
					n === o ? i++ : (i >= 5 && (r += t.N1 + (i - 5)), o = n, i = 1), (n = e.get(l, c)) === s ? a++ : (a >= 5 && (r += t.N1 + (a - 5)), s = n, a = 1);
				}
				i >= 5 && (r += t.N1 + (i - 5)), a >= 5 && (r += t.N1 + (a - 5));
			}
			return r;
		}, e.getPenaltyN2 = function(e) {
			let n = e.size, r = 0;
			for (let t = 0; t < n - 1; t++) for (let i = 0; i < n - 1; i++) {
				let n = e.get(t, i) + e.get(t, i + 1) + e.get(t + 1, i) + e.get(t + 1, i + 1);
				(n === 4 || n === 0) && r++;
			}
			return r * t.N2;
		}, e.getPenaltyN3 = function(e) {
			let n = e.size, r = 0, i = 0, a = 0;
			for (let t = 0; t < n; t++) {
				i = a = 0;
				for (let o = 0; o < n; o++) i = i << 1 & 2047 | e.get(t, o), o >= 10 && (i === 1488 || i === 93) && r++, a = a << 1 & 2047 | e.get(o, t), o >= 10 && (a === 1488 || a === 93) && r++;
			}
			return r * t.N3;
		}, e.getPenaltyN4 = function(e) {
			let n = 0, r = e.data.length;
			for (let t = 0; t < r; t++) n += e.data[t];
			return Math.abs(Math.ceil(n * 100 / r / 5) - 10) * t.N4;
		};
		function n(t, n, r) {
			switch (t) {
				case e.Patterns.PATTERN000: return (n + r) % 2 == 0;
				case e.Patterns.PATTERN001: return n % 2 == 0;
				case e.Patterns.PATTERN010: return r % 3 == 0;
				case e.Patterns.PATTERN011: return (n + r) % 3 == 0;
				case e.Patterns.PATTERN100: return (Math.floor(n / 2) + Math.floor(r / 3)) % 2 == 0;
				case e.Patterns.PATTERN101: return n * r % 2 + n * r % 3 == 0;
				case e.Patterns.PATTERN110: return (n * r % 2 + n * r % 3) % 2 == 0;
				case e.Patterns.PATTERN111: return (n * r % 3 + (n + r) % 2) % 2 == 0;
				default: throw Error("bad maskPattern:" + t);
			}
		}
		e.applyMask = function(e, t) {
			let r = t.size;
			for (let i = 0; i < r; i++) for (let a = 0; a < r; a++) t.isReserved(a, i) || t.xor(a, i, n(e, a, i));
		}, e.getBestMask = function(t, n) {
			let r = Object.keys(e.Patterns).length, i = 0, a = 1 / 0;
			for (let o = 0; o < r; o++) {
				n(o), e.applyMask(o, t);
				let r = e.getPenaltyN1(t) + e.getPenaltyN2(t) + e.getPenaltyN3(t) + e.getPenaltyN4(t);
				e.applyMask(o, t), r < a && (a = r, i = o);
			}
			return i;
		};
	}), k = h(function(e) {
		var t = re(), n = [
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			2,
			2,
			1,
			2,
			2,
			4,
			1,
			2,
			4,
			4,
			2,
			4,
			4,
			4,
			2,
			4,
			6,
			5,
			2,
			4,
			6,
			6,
			2,
			5,
			8,
			8,
			4,
			5,
			8,
			8,
			4,
			5,
			8,
			11,
			4,
			8,
			10,
			11,
			4,
			9,
			12,
			16,
			4,
			9,
			16,
			16,
			6,
			10,
			12,
			18,
			6,
			10,
			17,
			16,
			6,
			11,
			16,
			19,
			6,
			13,
			18,
			21,
			7,
			14,
			21,
			25,
			8,
			16,
			20,
			25,
			8,
			17,
			23,
			25,
			9,
			17,
			23,
			34,
			9,
			18,
			25,
			30,
			10,
			20,
			27,
			32,
			12,
			21,
			29,
			35,
			12,
			23,
			34,
			37,
			12,
			25,
			34,
			40,
			13,
			26,
			35,
			42,
			14,
			28,
			38,
			45,
			15,
			29,
			40,
			48,
			16,
			31,
			43,
			51,
			17,
			33,
			45,
			54,
			18,
			35,
			48,
			57,
			19,
			37,
			51,
			60,
			19,
			38,
			53,
			63,
			20,
			40,
			56,
			66,
			21,
			43,
			59,
			70,
			22,
			45,
			62,
			74,
			24,
			47,
			65,
			77,
			25,
			49,
			68,
			81
		], r = [
			7,
			10,
			13,
			17,
			10,
			16,
			22,
			28,
			15,
			26,
			36,
			44,
			20,
			36,
			52,
			64,
			26,
			48,
			72,
			88,
			36,
			64,
			96,
			112,
			40,
			72,
			108,
			130,
			48,
			88,
			132,
			156,
			60,
			110,
			160,
			192,
			72,
			130,
			192,
			224,
			80,
			150,
			224,
			264,
			96,
			176,
			260,
			308,
			104,
			198,
			288,
			352,
			120,
			216,
			320,
			384,
			132,
			240,
			360,
			432,
			144,
			280,
			408,
			480,
			168,
			308,
			448,
			532,
			180,
			338,
			504,
			588,
			196,
			364,
			546,
			650,
			224,
			416,
			600,
			700,
			224,
			442,
			644,
			750,
			252,
			476,
			690,
			816,
			270,
			504,
			750,
			900,
			300,
			560,
			810,
			960,
			312,
			588,
			870,
			1050,
			336,
			644,
			952,
			1110,
			360,
			700,
			1020,
			1200,
			390,
			728,
			1050,
			1260,
			420,
			784,
			1140,
			1350,
			450,
			812,
			1200,
			1440,
			480,
			868,
			1290,
			1530,
			510,
			924,
			1350,
			1620,
			540,
			980,
			1440,
			1710,
			570,
			1036,
			1530,
			1800,
			570,
			1064,
			1590,
			1890,
			600,
			1120,
			1680,
			1980,
			630,
			1204,
			1770,
			2100,
			660,
			1260,
			1860,
			2220,
			720,
			1316,
			1950,
			2310,
			750,
			1372,
			2040,
			2430
		];
		e.getBlocksCount = function(e, r) {
			switch (r) {
				case t.L: return n[(e - 1) * 4 + 0];
				case t.M: return n[(e - 1) * 4 + 1];
				case t.Q: return n[(e - 1) * 4 + 2];
				case t.H: return n[(e - 1) * 4 + 3];
			}
		}, e.getTotalCodewordsCount = function(e, n) {
			switch (n) {
				case t.L: return r[(e - 1) * 4 + 0];
				case t.M: return r[(e - 1) * 4 + 1];
				case t.Q: return r[(e - 1) * 4 + 2];
				case t.H: return r[(e - 1) * 4 + 3];
			}
		};
	}), se = h(function(e) {
		var t = /* @__PURE__ */ new Uint8Array(512), n = /* @__PURE__ */ new Uint8Array(256);
		{
			let e = 1;
			for (let r = 0; r < 255; r++) t[r] = e, n[e] = r, (e <<= 1) & 256 && (e ^= 285);
			for (let e = 255; e < 512; e++) t[e] = t[e - 255];
		}
		e.log = function(e) {
			if (e < 1) throw Error("log(" + e + ")");
			return n[e];
		}, e.exp = function(e) {
			return t[e];
		}, e.mul = function(e, r) {
			return e === 0 || r === 0 ? 0 : t[n[e] + n[r]];
		};
	}), A = h(function(e) {
		var t = se();
		e.mul = function(e, n) {
			let r = new Uint8Array(e.length + n.length - 1);
			for (let i = 0; i < e.length; i++) for (let a = 0; a < n.length; a++) r[i + a] ^= t.mul(e[i], n[a]);
			return r;
		}, e.mod = function(e, n) {
			let r = new Uint8Array(e);
			for (; r.length - n.length >= 0;) {
				let e = r[0];
				for (let i = 0; i < n.length; i++) r[i] ^= t.mul(n[i], e);
				let i = 0;
				for (; i < r.length && r[i] === 0;) i++;
				r = r.slice(i);
			}
			return r;
		}, e.generateECPolynomial = function(n) {
			let r = new Uint8Array([1]);
			for (let i = 0; i < n; i++) r = e.mul(r, new Uint8Array([1, t.exp(i)]));
			return r;
		};
	}), ce = h(function(e, t) {
		var n = A();
		function r(e) {
			this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
		}
		r.prototype.initialize = function(e) {
			this.degree = e, this.genPoly = n.generateECPolynomial(this.degree);
		}, r.prototype.encode = function(e) {
			if (!this.genPoly) throw Error("Encoder not initialized");
			let t = new Uint8Array(e.length + this.degree);
			t.set(e);
			let r = n.mod(t, this.genPoly), i = this.degree - r.length;
			if (i > 0) {
				let e = new Uint8Array(this.degree);
				return e.set(r, i), e;
			}
			return r;
		}, t.exports = r;
	}), le = h(function(e) {
		e.isValid = function(e) {
			return !isNaN(e) && e >= 1 && e <= 40;
		};
	}), j = h(function(e) {
		var t = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
		t = t.replace(/u/g, "\\u");
		var n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + t + ")(?:.|[\r\n]))+";
		e.KANJI = new RegExp(t, "g"), e.BYTE_KANJI = /* @__PURE__ */ RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), e.BYTE = new RegExp(n, "g"), e.NUMERIC = /* @__PURE__ */ RegExp("[0-9]+", "g"), e.ALPHANUMERIC = /* @__PURE__ */ RegExp("[A-Z $%*+\\-./:]+", "g");
		var r = RegExp("^" + t + "$"), i = /* @__PURE__ */ RegExp("^[0-9]+$"), a = /* @__PURE__ */ RegExp("^[A-Z0-9 $%*+\\-./:]+$");
		e.testKanji = function(e) {
			return r.test(e);
		}, e.testNumeric = function(e) {
			return i.test(e);
		}, e.testAlphanumeric = function(e) {
			return a.test(e);
		};
	}), M = h(function(e) {
		var t = le(), n = j();
		e.NUMERIC = {
			id: "Numeric",
			bit: 1,
			ccBits: [
				10,
				12,
				14
			]
		}, e.ALPHANUMERIC = {
			id: "Alphanumeric",
			bit: 2,
			ccBits: [
				9,
				11,
				13
			]
		}, e.BYTE = {
			id: "Byte",
			bit: 4,
			ccBits: [
				8,
				16,
				16
			]
		}, e.KANJI = {
			id: "Kanji",
			bit: 8,
			ccBits: [
				8,
				10,
				12
			]
		}, e.MIXED = { bit: -1 }, e.getCharCountIndicator = function(e, n) {
			if (!e.ccBits) throw Error("Invalid mode: " + e);
			if (!t.isValid(n)) throw Error("Invalid version: " + n);
			return n >= 1 && n < 10 ? e.ccBits[0] : n < 27 ? e.ccBits[1] : e.ccBits[2];
		}, e.getBestModeForData = function(t) {
			return n.testNumeric(t) ? e.NUMERIC : n.testAlphanumeric(t) ? e.ALPHANUMERIC : n.testKanji(t) ? e.KANJI : e.BYTE;
		}, e.toString = function(e) {
			if (e && e.id) return e.id;
			throw Error("Invalid mode");
		}, e.isValid = function(e) {
			return e && e.bit && e.ccBits;
		};
		function r(t) {
			if (typeof t != "string") throw Error("Param is not a string");
			switch (t.toLowerCase()) {
				case "numeric": return e.NUMERIC;
				case "alphanumeric": return e.ALPHANUMERIC;
				case "kanji": return e.KANJI;
				case "byte": return e.BYTE;
				default: throw Error("Unknown mode: " + t);
			}
		}
		e.from = function(t, n) {
			if (e.isValid(t)) return t;
			try {
				return r(t);
			} catch {
				return n;
			}
		};
	}), ue = h(function(e) {
		var t = E(), n = k(), r = re(), i = M(), a = le(), o = t.getBCHDigit(7973);
		function s(e, t) {
			return i.getCharCountIndicator(e, t) + 4;
		}
		function c(e, t) {
			let n = 0;
			return e.forEach(function(e) {
				let r = s(e.mode, t);
				n += r + e.getBitsLength();
			}), n;
		}
		e.from = function(e, t) {
			return a.isValid(e) ? parseInt(e, 10) : t;
		}, e.getCapacity = function(e, r, o) {
			if (!a.isValid(e)) throw Error("Invalid QR Code version");
			typeof o > "u" && (o = i.BYTE);
			let c = (t.getSymbolTotalCodewords(e) - n.getTotalCodewordsCount(e, r)) * 8;
			if (o === i.MIXED) return c;
			let l = c - s(o, e);
			switch (o) {
				case i.NUMERIC: return Math.floor(l / 10 * 3);
				case i.ALPHANUMERIC: return Math.floor(l / 11 * 2);
				case i.KANJI: return Math.floor(l / 13);
				case i.BYTE:
				default: return Math.floor(l / 8);
			}
		}, e.getBestVersionForData = function(t, n) {
			let a, o = r.from(n, r.M);
			if (Array.isArray(t)) {
				if (t.length > 1) return function(t, n) {
					for (let r = 1; r <= 40; r++) if (c(t, r) <= e.getCapacity(r, n, i.MIXED)) return r;
				}(t, o);
				if (t.length === 0) return 1;
				a = t[0];
			} else a = t;
			return function(t, n, r) {
				for (let i = 1; i <= 40; i++) if (n <= e.getCapacity(i, r, t)) return i;
			}(a.mode, a.getLength(), o);
		}, e.getEncodedBits = function(e) {
			if (!a.isValid(e) || e < 7) throw Error("Invalid QR Code version");
			let n = e << 12;
			for (; t.getBCHDigit(n) - o >= 0;) n ^= 7973 << t.getBCHDigit(n) - o;
			return e << 12 | n;
		};
	}), de = h(function(e) {
		var t = E(), n = t.getBCHDigit(1335);
		e.getEncodedBits = function(e, r) {
			let i = e.bit << 3 | r, a = i << 10;
			for (; t.getBCHDigit(a) - n >= 0;) a ^= 1335 << t.getBCHDigit(a) - n;
			return (i << 10 | a) ^ 21522;
		};
	}), et = h(function(e, t) {
		var n = M();
		function r(e) {
			this.mode = n.NUMERIC, this.data = e.toString();
		}
		r.getBitsLength = function(e) {
			return 10 * Math.floor(e / 3) + (e % 3 ? e % 3 * 3 + 1 : 0);
		}, r.prototype.getLength = function() {
			return this.data.length;
		}, r.prototype.getBitsLength = function() {
			return r.getBitsLength(this.data.length);
		}, r.prototype.write = function(e) {
			let t, n, r;
			for (t = 0; t + 3 <= this.data.length; t += 3) n = this.data.substr(t, 3), r = parseInt(n, 10), e.put(r, 10);
			let i = this.data.length - t;
			i > 0 && (n = this.data.substr(t), r = parseInt(n, 10), e.put(r, i * 3 + 1));
		}, t.exports = r;
	}), tt = h(function(e, t) {
		var n = M(), r = /* @__PURE__ */ "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".split("");
		function i(e) {
			this.mode = n.ALPHANUMERIC, this.data = e;
		}
		i.getBitsLength = function(e) {
			return 11 * Math.floor(e / 2) + e % 2 * 6;
		}, i.prototype.getLength = function() {
			return this.data.length;
		}, i.prototype.getBitsLength = function() {
			return i.getBitsLength(this.data.length);
		}, i.prototype.write = function(e) {
			let t = 0;
			for (; t + 2 <= this.data.length; t += 2) {
				let n = r.indexOf(this.data[t]) * 45;
				n += r.indexOf(this.data[t + 1]), e.put(n, 11);
			}
			this.data.length % 2 && e.put(r.indexOf(this.data[t]), 6);
		}, t.exports = i;
	}), nt = h(function(e, t) {
		var n = M();
		function r(e) {
			this.mode = n.BYTE, this.data = typeof e == "string" ? new TextEncoder().encode(e) : new Uint8Array(e);
		}
		r.getBitsLength = function(e) {
			return e * 8;
		}, r.prototype.getLength = function() {
			return this.data.length;
		}, r.prototype.getBitsLength = function() {
			return r.getBitsLength(this.data.length);
		}, r.prototype.write = function(e) {
			for (let t = 0, n = this.data.length; t < n; t++) e.put(this.data[t], 8);
		}, t.exports = r;
	}), rt = h(function(e, t) {
		var n = M(), r = E();
		function i(e) {
			this.mode = n.KANJI, this.data = e;
		}
		i.getBitsLength = function(e) {
			return e * 13;
		}, i.prototype.getLength = function() {
			return this.data.length;
		}, i.prototype.getBitsLength = function() {
			return i.getBitsLength(this.data.length);
		}, i.prototype.write = function(e) {
			let t = 0;
			for (; t < this.data.length; t++) {
				let n = r.toSJIS(this.data[t]);
				if (n >= 33088 && n <= 40956) n -= 33088;
				else if (n >= 57408 && n <= 60351) n -= 49472;
				else throw Error("Invalid SJIS character: " + this.data[t] + "\nMake sure your charset is UTF-8");
				n = (n >>> 8 & 255) * 192 + (n & 255), e.put(n, 13);
			}
		}, t.exports = i;
	}), it = h(function(e, t) {
		var n = {
			single_source_shortest_paths: function(e, t, r) {
				var i = {}, a = {};
				a[t] = 0;
				var o = n.PriorityQueue.make();
				o.push(t, 0);
				for (var s, c, l, u, d, f, p, m; !o.empty();) for (l in s = o.pop(), c = s.value, u = s.cost, d = e[c] || {}) d.hasOwnProperty(l) && (f = d[l], p = u + f, m = a[l], typeof a[l] > "u" || m > p) && (a[l] = p, o.push(l, p), i[l] = c);
				if (typeof r < "u" && typeof a[r] > "u") {
					var h = [
						"Could not find a path from ",
						t,
						" to ",
						r,
						"."
					].join("");
					throw Error(h);
				}
				return i;
			},
			extract_shortest_path_from_predecessor_list: function(e, t) {
				for (var n = [], r = t; r;) n.push(r), e[r], r = e[r];
				return n.reverse(), n;
			},
			find_path: function(e, t, r) {
				var i = n.single_source_shortest_paths(e, t, r);
				return n.extract_shortest_path_from_predecessor_list(i, r);
			},
			PriorityQueue: {
				make: function(e) {
					var t = n.PriorityQueue, r = {}, i;
					for (i in e ||= {}, t) t.hasOwnProperty(i) && (r[i] = t[i]);
					return r.queue = [], r.sorter = e.sorter || t.default_sorter, r;
				},
				default_sorter: function(e, t) {
					return e.cost - t.cost;
				},
				push: function(e, t) {
					var n = {
						value: e,
						cost: t
					};
					this.queue.push(n), this.queue.sort(this.sorter);
				},
				pop: function() {
					return this.queue.shift();
				},
				empty: function() {
					return this.queue.length === 0;
				}
			}
		};
		typeof t < "u" && (t.exports = n);
	}), at = h(function(e) {
		var t = M(), n = et(), r = tt(), i = nt(), a = rt(), o = j(), s = E(), c = it();
		function l(e) {
			return unescape(encodeURIComponent(e)).length;
		}
		function u(e, t, n) {
			let r = [], i;
			for (; (i = e.exec(n)) !== null;) r.push({
				data: i[0],
				index: i.index,
				mode: t,
				length: i[0].length
			});
			return r;
		}
		function d(e) {
			let n = u(o.NUMERIC, t.NUMERIC, e), r = u(o.ALPHANUMERIC, t.ALPHANUMERIC, e), i, a;
			return s.isKanjiModeEnabled() ? (i = u(o.BYTE, t.BYTE, e), a = u(o.KANJI, t.KANJI, e)) : (i = u(o.BYTE_KANJI, t.BYTE, e), a = []), n.concat(r, i, a).sort(function(e, t) {
				return e.index - t.index;
			}).map(function(e) {
				return {
					data: e.data,
					mode: e.mode,
					length: e.length
				};
			});
		}
		function f(e, o) {
			switch (o) {
				case t.NUMERIC: return n.getBitsLength(e);
				case t.ALPHANUMERIC: return r.getBitsLength(e);
				case t.KANJI: return a.getBitsLength(e);
				case t.BYTE: return i.getBitsLength(e);
			}
		}
		function p(e) {
			let n = [];
			for (let r = 0; r < e.length; r++) {
				let i = e[r];
				switch (i.mode) {
					case t.NUMERIC:
						n.push([
							i,
							{
								data: i.data,
								mode: t.ALPHANUMERIC,
								length: i.length
							},
							{
								data: i.data,
								mode: t.BYTE,
								length: i.length
							}
						]);
						break;
					case t.ALPHANUMERIC:
						n.push([i, {
							data: i.data,
							mode: t.BYTE,
							length: i.length
						}]);
						break;
					case t.KANJI:
						n.push([i, {
							data: i.data,
							mode: t.BYTE,
							length: l(i.data)
						}]);
						break;
					case t.BYTE: n.push([{
						data: i.data,
						mode: t.BYTE,
						length: l(i.data)
					}]);
				}
			}
			return n;
		}
		function m(e, n) {
			let r = {}, i = { start: {} }, a = ["start"];
			for (let o = 0; o < e.length; o++) {
				let s = e[o], c = [];
				for (let e = 0; e < s.length; e++) {
					let l = s[e], u = "" + o + e;
					c.push(u), r[u] = {
						node: l,
						lastCount: 0
					}, i[u] = {};
					for (let e = 0; e < a.length; e++) {
						let o = a[e];
						r[o] && r[o].node.mode === l.mode ? (i[o][u] = f(r[o].lastCount + l.length, l.mode) - f(r[o].lastCount, l.mode), r[o].lastCount += l.length) : (r[o] && (r[o].lastCount = l.length), i[o][u] = f(l.length, l.mode) + 4 + t.getCharCountIndicator(l.mode, n));
					}
				}
				a = c;
			}
			for (let e = 0; e < a.length; e++) i[a[e]].end = 0;
			return {
				map: i,
				table: r
			};
		}
		function h(e, o) {
			let c, l = t.getBestModeForData(e);
			if ((c = t.from(o, l)) !== t.BYTE && c.bit < l.bit) throw Error("\"" + e + "\" cannot be encoded with mode " + t.toString(c) + ".\n Suggested mode is: " + t.toString(l));
			switch (c === t.KANJI && !s.isKanjiModeEnabled() && (c = t.BYTE), c) {
				case t.NUMERIC: return new n(e);
				case t.ALPHANUMERIC: return new r(e);
				case t.KANJI: return new a(e);
				case t.BYTE: return new i(e);
			}
		}
		e.fromArray = function(e) {
			return e.reduce(function(e, t) {
				return typeof t == "string" ? e.push(h(t, null)) : t.data && e.push(h(t.data, t.mode)), e;
			}, []);
		}, e.fromString = function(t, n) {
			let r = m(p(d(t, s.isKanjiModeEnabled())), n), i = c.find_path(r.map, "start", "end"), a = [];
			for (let e = 1; e < i.length - 1; e++) a.push(r.table[i[e]].node);
			return e.fromArray(a.reduce(function(e, t) {
				let n = e.length - 1 >= 0 ? e[e.length - 1] : null;
				return n && n.mode === t.mode ? (e[e.length - 1].data += t.data, e) : (e.push(t), e);
			}, []));
		}, e.rawSplit = function(t) {
			return e.fromArray(d(t, s.isKanjiModeEnabled()));
		};
	}), ot = h(function(e) {
		var t = E(), n = re(), r = ie(), i = D(), a = ae(), o = O(), s = oe(), c = k(), l = ce(), u = ue(), d = de(), f = M(), p = at();
		function m(e, t) {
			let n = e.size, r = o.getPositions(t);
			for (let t = 0; t < r.length; t++) {
				let i = r[t][0], a = r[t][1];
				for (let t = -1; t <= 7; t++) if (!(i + t <= -1 || n <= i + t)) for (let r = -1; r <= 7; r++) a + r <= -1 || n <= a + r || (t >= 0 && t <= 6 && (r === 0 || r === 6) || r >= 0 && r <= 6 && (t === 0 || t === 6) || t >= 2 && t <= 4 && r >= 2 && r <= 4 ? e.set(i + t, a + r, !0, !0) : e.set(i + t, a + r, !1, !0));
			}
		}
		function h(e) {
			let t = e.size;
			for (let n = 8; n < t - 8; n++) {
				let t = n % 2 == 0;
				e.set(n, 6, t, !0), e.set(6, n, t, !0);
			}
		}
		function g(e, t) {
			let n = a.getPositions(t);
			for (let t = 0; t < n.length; t++) {
				let r = n[t][0], i = n[t][1];
				for (let t = -2; t <= 2; t++) for (let n = -2; n <= 2; n++) t === -2 || t === 2 || n === -2 || n === 2 || t === 0 && n === 0 ? e.set(r + t, i + n, !0, !0) : e.set(r + t, i + n, !1, !0);
			}
		}
		function _(e, t) {
			let n = e.size, r = u.getEncodedBits(t), i, a, o;
			for (let t = 0; t < 18; t++) i = Math.floor(t / 3), a = t % 3 + n - 8 - 3, o = (r >> t & 1) == 1, e.set(i, a, o, !0), e.set(a, i, o, !0);
		}
		function v(e, t, n) {
			let r = e.size, i = d.getEncodedBits(t, n), a, o;
			for (a = 0; a < 15; a++) o = (i >> a & 1) == 1, a < 6 ? e.set(a, 8, o, !0) : a < 8 ? e.set(a + 1, 8, o, !0) : e.set(r - 15 + a, 8, o, !0), a < 8 ? e.set(8, r - a - 1, o, !0) : a < 9 ? e.set(8, 15 - a - 1 + 1, o, !0) : e.set(8, 15 - a - 1, o, !0);
			e.set(r - 8, 8, 1, !0);
		}
		function y(e, t) {
			let n = e.size, r = -1, i = n - 1, a = 7, o = 0;
			for (let s = n - 1; s > 0; s -= 2) for (s === 6 && s--;;) {
				for (let n = 0; n < 2; n++) if (!e.isReserved(i, s - n)) {
					let r = !1;
					o < t.length && (r = (t[o] >>> a & 1) == 1), e.set(i, s - n, r), --a === -1 && (o++, a = 7);
				}
				if ((i += r) < 0 || n <= i) {
					i -= r, r = -r;
					break;
				}
			}
		}
		function b(e, n, i) {
			let a = new r();
			i.forEach(function(t) {
				a.put(t.mode.bit, 4), a.put(t.getLength(), f.getCharCountIndicator(t.mode, e)), t.write(a);
			});
			let o = (t.getSymbolTotalCodewords(e) - c.getTotalCodewordsCount(e, n)) * 8;
			for (a.getLengthInBits() + 4 <= o && a.put(0, 4); a.getLengthInBits() % 8 != 0;) a.putBit(0);
			let s = (o - a.getLengthInBits()) / 8;
			for (let e = 0; e < s; e++) a.put(e % 2 ? 17 : 236, 8);
			return x(a, e, n);
		}
		function x(e, n, r) {
			let i = t.getSymbolTotalCodewords(n), a = i - c.getTotalCodewordsCount(n, r), o = c.getBlocksCount(n, r), s = o - i % o, u = Math.floor(i / o), d = Math.floor(a / o), f = d + 1, p = u - d, m = new l(p), h = 0, g = Array(o), _ = Array(o), v = 0, y = new Uint8Array(e.buffer);
			for (let e = 0; e < o; e++) {
				let t = e < s ? d : f;
				g[e] = y.slice(h, h + t), _[e] = m.encode(g[e]), h += t, v = Math.max(v, t);
			}
			let b = new Uint8Array(i), x = 0, S, C;
			for (S = 0; S < v; S++) for (C = 0; C < o; C++) S < g[C].length && (b[x++] = g[C][S]);
			for (S = 0; S < p; S++) for (C = 0; C < o; C++) b[x++] = _[C][S];
			return b;
		}
		function S(e, n, r, a) {
			let o;
			if (Array.isArray(e)) o = p.fromArray(e);
			else if (typeof e == "string") {
				let t = n;
				if (!t) {
					let n = p.rawSplit(e);
					t = u.getBestVersionForData(n, r);
				}
				o = p.fromString(e, t || 40);
			} else throw Error("Invalid data");
			let c = u.getBestVersionForData(o, r);
			if (!c) throw Error("The amount of data is too big to be stored in a QR Code");
			if (!n) n = c;
			else if (n < c) throw Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + c + ".\n");
			let l = b(n, r, o), d = new i(t.getSymbolSize(n));
			return m(d, n), h(d), g(d, n), v(d, r, 0), n >= 7 && _(d, n), y(d, l), isNaN(a) && (a = s.getBestMask(d, v.bind(null, d, r))), s.applyMask(a, d), v(d, r, a), {
				modules: d,
				version: n,
				errorCorrectionLevel: r,
				maskPattern: a,
				segments: o
			};
		}
		e.create = function(e, r) {
			if (typeof e > "u" || e === "") throw Error("No input text");
			let i = n.M, a, o;
			return typeof r < "u" && (i = n.from(r.errorCorrectionLevel, n.M), a = u.from(r.version), o = s.from(r.maskPattern), r.toSJISFunc && t.setToSJISFunction(r.toSJISFunc)), S(e, a, i, o);
		};
	}), st = h(function(e, n) {
		var r = t("util"), i = t("stream"), a = n.exports = function() {
			i.call(this), this._buffers = [], this._buffered = 0, this._reads = [], this._paused = !1, this._encoding = "utf8", this.writable = !0;
		};
		r.inherits(a, i), a.prototype.read = function(e, t) {
			this._reads.push({
				length: Math.abs(e),
				allowLess: e < 0,
				func: t
			}), process.nextTick(function() {
				this._process(), this._paused && this._reads && this._reads.length > 0 && (this._paused = !1, this.emit("drain"));
			}.bind(this));
		}, a.prototype.write = function(e, t) {
			if (!this.writable) return this.emit("error", Error("Stream not writable")), !1;
			let n;
			return n = Buffer.isBuffer(e) ? e : Buffer.from(e, t || this._encoding), this._buffers.push(n), this._buffered += n.length, this._process(), this._reads && this._reads.length === 0 && (this._paused = !0), this.writable && !this._paused;
		}, a.prototype.end = function(e, t) {
			e && this.write(e, t), this.writable = !1, this._buffers && (this._buffers.length === 0 ? this._end() : (this._buffers.push(null), this._process()));
		}, a.prototype.destroySoon = a.prototype.end, a.prototype._end = function() {
			this._reads.length > 0 && this.emit("error", Error("Unexpected end of input")), this.destroy();
		}, a.prototype.destroy = function() {
			this._buffers && (this.writable = !1, this._reads = null, this._buffers = null, this.emit("close"));
		}, a.prototype._processReadAllowingLess = function(e) {
			this._reads.shift();
			let t = this._buffers[0];
			t.length > e.length ? (this._buffered -= e.length, this._buffers[0] = t.slice(e.length), e.func.call(this, t.slice(0, e.length))) : (this._buffered -= t.length, this._buffers.shift(), e.func.call(this, t));
		}, a.prototype._processRead = function(e) {
			this._reads.shift();
			let t = 0, n = 0, r = Buffer.alloc(e.length);
			for (; t < e.length;) {
				let i = this._buffers[n++], a = Math.min(i.length, e.length - t);
				i.copy(r, t, 0, a), t += a, a !== i.length && (this._buffers[--n] = i.slice(a));
			}
			n > 0 && this._buffers.splice(0, n), this._buffered -= e.length, e.func.call(this, r);
		}, a.prototype._process = function() {
			try {
				for (; this._buffered > 0 && this._reads && this._reads.length > 0;) {
					let e = this._reads[0];
					if (e.allowLess) this._processReadAllowingLess(e);
					else if (this._buffered >= e.length) this._processRead(e);
					else break;
				}
				this._buffers && !this.writable && this._end();
			} catch (e) {
				this.emit("error", e);
			}
		};
	}), ct = h(function(e) {
		var t = [
			{
				x: [0],
				y: [0]
			},
			{
				x: [4],
				y: [0]
			},
			{
				x: [0, 4],
				y: [4]
			},
			{
				x: [2, 6],
				y: [0, 4]
			},
			{
				x: [
					0,
					2,
					4,
					6
				],
				y: [2, 6]
			},
			{
				x: [
					1,
					3,
					5,
					7
				],
				y: [
					0,
					2,
					4,
					6
				]
			},
			{
				x: [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7
				],
				y: [
					1,
					3,
					5,
					7
				]
			}
		];
		e.getImagePasses = function(e, n) {
			let r = [], i = e % 8, a = n % 8, o = (e - i) / 8, s = (n - a) / 8;
			for (let e = 0; e < t.length; e++) {
				let n = t[e], c = o * n.x.length, l = s * n.y.length;
				for (let e = 0; e < n.x.length && n.x[e] < i; e++) c++;
				for (let e = 0; e < n.y.length && n.y[e] < a; e++) l++;
				c > 0 && l > 0 && r.push({
					width: c,
					height: l,
					index: e
				});
			}
			return r;
		}, e.getInterlaceIterator = function(e) {
			return function(n, r, i) {
				let a = n % t[i].x.length, o = (n - a) / t[i].x.length * 8 + t[i].x[a], s = r % t[i].y.length, c = (r - s) / t[i].y.length * 8 + t[i].y[s];
				return o * 4 + c * e * 4;
			};
		};
	}), lt = h(function(e, t) {
		t.exports = function(e, t, n) {
			let r = e + t - n, i = Math.abs(r - e), a = Math.abs(r - t), o = Math.abs(r - n);
			return i <= a && i <= o ? e : a <= o ? t : n;
		};
	}), N = h(function(e, t) {
		var n = ct(), r = lt();
		function i(e, t, n) {
			let r = e * t;
			return n !== 8 && (r = Math.ceil(r / (8 / n))), r;
		}
		var a = t.exports = function(e, t) {
			let { width: r, height: a, interlace: o, bpp: s, depth: c } = e;
			if (this.read = t.read, this.write = t.write, this.complete = t.complete, this._imageIndex = 0, this._images = [], o) {
				let e = n.getImagePasses(r, a);
				for (let t = 0; t < e.length; t++) this._images.push({
					byteWidth: i(e[t].width, s, c),
					height: e[t].height,
					lineIndex: 0
				});
			} else this._images.push({
				byteWidth: i(r, s, c),
				height: a,
				lineIndex: 0
			});
			this._xComparison = c === 8 ? s : c === 16 ? s * 2 : 1;
		};
		a.prototype.start = function() {
			this.read(this._images[this._imageIndex].byteWidth + 1, this._reverseFilterLine.bind(this));
		}, a.prototype._unFilterType1 = function(e, t, n) {
			let r = this._xComparison, i = r - 1;
			for (let a = 0; a < n; a++) {
				let n = e[1 + a], o = a > i ? t[a - r] : 0;
				t[a] = n + o;
			}
		}, a.prototype._unFilterType2 = function(e, t, n) {
			let r = this._lastLine;
			for (let i = 0; i < n; i++) {
				let n = e[1 + i], a = r ? r[i] : 0;
				t[i] = n + a;
			}
		}, a.prototype._unFilterType3 = function(e, t, n) {
			let r = this._xComparison, i = r - 1, a = this._lastLine;
			for (let o = 0; o < n; o++) {
				let n = e[1 + o], s = a ? a[o] : 0, c = o > i ? t[o - r] : 0, l = Math.floor((c + s) / 2);
				t[o] = n + l;
			}
		}, a.prototype._unFilterType4 = function(e, t, n) {
			let i = this._xComparison, a = i - 1, o = this._lastLine;
			for (let s = 0; s < n; s++) {
				let n = e[1 + s], c = o ? o[s] : 0, l = r(s > a ? t[s - i] : 0, c, s > a && o ? o[s - i] : 0);
				t[s] = n + l;
			}
		}, a.prototype._reverseFilterLine = function(e) {
			let t = e[0], n, r = this._images[this._imageIndex], i = r.byteWidth;
			if (t === 0) n = e.slice(1, i + 1);
			else switch (n = Buffer.alloc(i), t) {
				case 1:
					this._unFilterType1(e, n, i);
					break;
				case 2:
					this._unFilterType2(e, n, i);
					break;
				case 3:
					this._unFilterType3(e, n, i);
					break;
				case 4:
					this._unFilterType4(e, n, i);
					break;
				default: throw Error("Unrecognised filter type - " + t);
			}
			this.write(n), r.lineIndex++, r.lineIndex >= r.height ? (this._lastLine = null, this._imageIndex++, r = this._images[this._imageIndex]) : this._lastLine = n, r ? this.read(r.byteWidth + 1, this._reverseFilterLine.bind(this)) : (this._lastLine = null, this.complete());
		};
	}), ut = h(function(e, n) {
		var r = t("util"), i = st(), a = N(), o = n.exports = function(e) {
			i.call(this);
			let t = [], n = this;
			this._filter = new a(e, {
				read: this.read.bind(this),
				write: function(e) {
					t.push(e);
				},
				complete: function() {
					n.emit("complete", Buffer.concat(t));
				}
			}), this._filter.start();
		};
		r.inherits(o, i);
	}), P = h(function(e, t) {
		t.exports = {
			PNG_SIGNATURE: [
				137,
				80,
				78,
				71,
				13,
				10,
				26,
				10
			],
			TYPE_IHDR: 0x49484452,
			TYPE_IEND: 0x49454e44,
			TYPE_IDAT: 0x49444154,
			TYPE_PLTE: 0x504c5445,
			TYPE_tRNS: 0x74524e53,
			TYPE_gAMA: 0x67414d41,
			COLORTYPE_GRAYSCALE: 0,
			COLORTYPE_PALETTE: 1,
			COLORTYPE_COLOR: 2,
			COLORTYPE_ALPHA: 4,
			COLORTYPE_PALETTE_COLOR: 3,
			COLORTYPE_COLOR_ALPHA: 6,
			COLORTYPE_TO_BPP_MAP: {
				0: 1,
				2: 3,
				3: 1,
				4: 2,
				6: 4
			},
			GAMMA_DIVISION: 1e5
		};
	}), dt = h(function(e, t) {
		var n = [];
		for (let e = 0; e < 256; e++) {
			let t = e;
			for (let e = 0; e < 8; e++) t & 1 ? t = 0xedb88320 ^ t >>> 1 : t >>>= 1;
			n[e] = t;
		}
		var r = t.exports = function() {
			this._crc = -1;
		};
		r.prototype.write = function(e) {
			for (let t = 0; t < e.length; t++) this._crc = n[(this._crc ^ e[t]) & 255] ^ this._crc >>> 8;
			return !0;
		}, r.prototype.crc32 = function() {
			return this._crc ^ -1;
		}, r.crc32 = function(e) {
			let t = -1;
			for (let r = 0; r < e.length; r++) t = n[(t ^ e[r]) & 255] ^ t >>> 8;
			return t ^ -1;
		};
	}), en = h(function(e, t) {
		var n = P(), r = dt(), i = t.exports = function(e, t) {
			this._options = e, e.checkCRC = e.checkCRC !== !1, this._hasIHDR = !1, this._hasIEND = !1, this._emittedHeadersFinished = !1, this._palette = [], this._colorType = 0, this._chunks = {}, this._chunks[n.TYPE_IHDR] = this._handleIHDR.bind(this), this._chunks[n.TYPE_IEND] = this._handleIEND.bind(this), this._chunks[n.TYPE_IDAT] = this._handleIDAT.bind(this), this._chunks[n.TYPE_PLTE] = this._handlePLTE.bind(this), this._chunks[n.TYPE_tRNS] = this._handleTRNS.bind(this), this._chunks[n.TYPE_gAMA] = this._handleGAMA.bind(this), this.read = t.read, this.error = t.error, this.metadata = t.metadata, this.gamma = t.gamma, this.transColor = t.transColor, this.palette = t.palette, this.parsed = t.parsed, this.inflateData = t.inflateData, this.finished = t.finished, this.simpleTransparency = t.simpleTransparency, this.headersFinished = t.headersFinished || function() {};
		};
		i.prototype.start = function() {
			this.read(n.PNG_SIGNATURE.length, this._parseSignature.bind(this));
		}, i.prototype._parseSignature = function(e) {
			let t = n.PNG_SIGNATURE;
			for (let n = 0; n < t.length; n++) if (e[n] !== t[n]) {
				this.error(Error("Invalid file signature"));
				return;
			}
			this.read(8, this._parseChunkBegin.bind(this));
		}, i.prototype._parseChunkBegin = function(e) {
			let t = e.readUInt32BE(0), i = e.readUInt32BE(4), a = "";
			for (let t = 4; t < 8; t++) a += String.fromCharCode(e[t]);
			let o = !!(e[4] & 32);
			if (!this._hasIHDR && i !== n.TYPE_IHDR) this.error(Error("Expected IHDR on beggining"));
			else {
				if (this._crc = new r(), this._crc.write(Buffer.from(a)), this._chunks[i]) return this._chunks[i](t);
				o ? this.read(t + 4, this._skipChunk.bind(this)) : this.error(Error("Unsupported critical chunk type " + a));
			}
		}, i.prototype._skipChunk = function() {
			this.read(8, this._parseChunkBegin.bind(this));
		}, i.prototype._handleChunkEnd = function() {
			this.read(4, this._parseChunkEnd.bind(this));
		}, i.prototype._parseChunkEnd = function(e) {
			let t = e.readInt32BE(0), n = this._crc.crc32();
			this._options.checkCRC && n !== t ? this.error(Error("Crc error - " + t + " - " + n)) : this._hasIEND || this.read(8, this._parseChunkBegin.bind(this));
		}, i.prototype._handleIHDR = function(e) {
			this.read(e, this._parseIHDR.bind(this));
		}, i.prototype._parseIHDR = function(e) {
			this._crc.write(e);
			let t = e.readUInt32BE(0), r = e.readUInt32BE(4), i = e[8], a = e[9], o = e[10], s = e[11], c = e[12];
			if (i !== 8 && i !== 4 && i !== 2 && i !== 1 && i !== 16) {
				this.error(Error("Unsupported bit depth " + i));
				return;
			}
			if (!(a in n.COLORTYPE_TO_BPP_MAP)) {
				this.error(Error("Unsupported color type"));
				return;
			}
			if (o !== 0) {
				this.error(Error("Unsupported compression method"));
				return;
			}
			if (s !== 0) {
				this.error(Error("Unsupported filter method"));
				return;
			}
			if (c !== 0 && c !== 1) {
				this.error(Error("Unsupported interlace method"));
				return;
			}
			this._colorType = a;
			let l = n.COLORTYPE_TO_BPP_MAP[this._colorType];
			this._hasIHDR = !0, this.metadata({
				width: t,
				height: r,
				depth: i,
				interlace: !!c,
				palette: !!(a & n.COLORTYPE_PALETTE),
				color: !!(a & n.COLORTYPE_COLOR),
				alpha: !!(a & n.COLORTYPE_ALPHA),
				bpp: l,
				colorType: a
			}), this._handleChunkEnd();
		}, i.prototype._handlePLTE = function(e) {
			this.read(e, this._parsePLTE.bind(this));
		}, i.prototype._parsePLTE = function(e) {
			this._crc.write(e);
			let t = Math.floor(e.length / 3);
			for (let n = 0; n < t; n++) this._palette.push([
				e[n * 3],
				e[n * 3 + 1],
				e[n * 3 + 2],
				255
			]);
			this.palette(this._palette), this._handleChunkEnd();
		}, i.prototype._handleTRNS = function(e) {
			this.simpleTransparency(), this.read(e, this._parseTRNS.bind(this));
		}, i.prototype._parseTRNS = function(e) {
			if (this._crc.write(e), this._colorType === n.COLORTYPE_PALETTE_COLOR) {
				if (this._palette.length === 0) {
					this.error(Error("Transparency chunk must be after palette"));
					return;
				}
				if (e.length > this._palette.length) {
					this.error(Error("More transparent colors than palette size"));
					return;
				}
				for (let t = 0; t < e.length; t++) this._palette[t][3] = e[t];
				this.palette(this._palette);
			}
			this._colorType === n.COLORTYPE_GRAYSCALE && this.transColor([e.readUInt16BE(0)]), this._colorType === n.COLORTYPE_COLOR && this.transColor([
				e.readUInt16BE(0),
				e.readUInt16BE(2),
				e.readUInt16BE(4)
			]), this._handleChunkEnd();
		}, i.prototype._handleGAMA = function(e) {
			this.read(e, this._parseGAMA.bind(this));
		}, i.prototype._parseGAMA = function(e) {
			this._crc.write(e), this.gamma(e.readUInt32BE(0) / n.GAMMA_DIVISION), this._handleChunkEnd();
		}, i.prototype._handleIDAT = function(e) {
			this._emittedHeadersFinished || (this._emittedHeadersFinished = !0, this.headersFinished()), this.read(-e, this._parseIDAT.bind(this, e));
		}, i.prototype._parseIDAT = function(e, t) {
			if (this._crc.write(t), this._colorType === n.COLORTYPE_PALETTE_COLOR && this._palette.length === 0) throw Error("Expected palette not found");
			this.inflateData(t);
			let r = e - t.length;
			r > 0 ? this._handleIDAT(r) : this._handleChunkEnd();
		}, i.prototype._handleIEND = function(e) {
			this.read(e, this._parseIEND.bind(this));
		}, i.prototype._parseIEND = function(e) {
			this._crc.write(e), this._hasIEND = !0, this._handleChunkEnd(), this.finished && this.finished();
		};
	}), tn = h(function(e) {
		var t = ct(), n = [
			function() {},
			function(e, t, n, r) {
				if (r === t.length) throw Error("Ran out of data");
				let i = t[r];
				e[n] = i, e[n + 1] = i, e[n + 2] = i, e[n + 3] = 255;
			},
			function(e, t, n, r) {
				if (r + 1 >= t.length) throw Error("Ran out of data");
				let i = t[r];
				e[n] = i, e[n + 1] = i, e[n + 2] = i, e[n + 3] = t[r + 1];
			},
			function(e, t, n, r) {
				if (r + 2 >= t.length) throw Error("Ran out of data");
				e[n] = t[r], e[n + 1] = t[r + 1], e[n + 2] = t[r + 2], e[n + 3] = 255;
			},
			function(e, t, n, r) {
				if (r + 3 >= t.length) throw Error("Ran out of data");
				e[n] = t[r], e[n + 1] = t[r + 1], e[n + 2] = t[r + 2], e[n + 3] = t[r + 3];
			}
		], r = [
			function() {},
			function(e, t, n, r) {
				let i = t[0];
				e[n] = i, e[n + 1] = i, e[n + 2] = i, e[n + 3] = r;
			},
			function(e, t, n) {
				let r = t[0];
				e[n] = r, e[n + 1] = r, e[n + 2] = r, e[n + 3] = t[1];
			},
			function(e, t, n, r) {
				e[n] = t[0], e[n + 1] = t[1], e[n + 2] = t[2], e[n + 3] = r;
			},
			function(e, t, n) {
				e[n] = t[0], e[n + 1] = t[1], e[n + 2] = t[2], e[n + 3] = t[3];
			}
		];
		function i(e, t) {
			let n = [], r = 0;
			function i() {
				if (r === e.length) throw Error("Ran out of data");
				let i = e[r], a, o, s, c, l, u, d, f;
				switch (r++, t) {
					default: throw Error("unrecognised depth");
					case 16:
						d = e[r], r++, n.push((i << 8) + d);
						break;
					case 4:
						d = i & 15, f = i >> 4, n.push(f, d);
						break;
					case 2:
						l = i & 3, u = i >> 2 & 3, d = i >> 4 & 3, f = i >> 6 & 3, n.push(f, d, u, l);
						break;
					case 1: a = i & 1, o = i >> 1 & 1, s = i >> 2 & 1, c = i >> 3 & 1, l = i >> 4 & 1, u = i >> 5 & 1, d = i >> 6 & 1, f = i >> 7 & 1, n.push(f, d, u, l, c, s, o, a);
				}
			}
			return {
				get: function(e) {
					for (; n.length < e;) i();
					let t = n.slice(0, e);
					return n = n.slice(e), t;
				},
				resetAfterLine: function() {
					n.length = 0;
				},
				end: function() {
					if (r !== e.length) throw Error("extra data found");
				}
			};
		}
		function a(e, t, r, i, a, o) {
			let { width: s, height: c, index: l } = e;
			for (let e = 0; e < c; e++) for (let c = 0; c < s; c++) {
				let s = r(c, e, l);
				n[i](t, a, s, o), o += i;
			}
			return o;
		}
		function o(e, t, n, i, a, o) {
			let { width: s, height: c, index: l } = e;
			for (let e = 0; e < c; e++) {
				for (let c = 0; c < s; c++) {
					let s = a.get(i), u = n(c, e, l);
					r[i](t, s, u, o);
				}
				a.resetAfterLine();
			}
		}
		e.dataToBitMap = function(e, n) {
			let { width: r, height: s, depth: c, bpp: l, interlace: u } = n, d, f;
			c !== 8 && (d = i(e, c)), f = c <= 8 ? Buffer.alloc(r * s * 4) : new Uint16Array(r * s * 4);
			let p = 2 ** c - 1, m = 0, h, g;
			if (u) h = t.getImagePasses(r, s), g = t.getInterlaceIterator(r, s);
			else {
				let e = 0;
				g = function() {
					let t = e;
					return e += 4, t;
				}, h = [{
					width: r,
					height: s
				}];
			}
			for (let t = 0; t < h.length; t++) c === 8 ? m = a(h[t], f, g, l, e, m) : o(h[t], f, g, l, d, p);
			if (c === 8) {
				if (m !== e.length) throw Error("extra data found");
			} else d.end();
			return f;
		};
	}), nn = h(function(e, t) {
		function n(e, t, n, r, i) {
			let a = 0;
			for (let o = 0; o < r; o++) for (let r = 0; r < n; r++) {
				let n = i[e[a]];
				if (!n) throw Error("index " + e[a] + " not in palette");
				for (let e = 0; e < 4; e++) t[a + e] = n[e];
				a += 4;
			}
		}
		function r(e, t, n, r, i) {
			let a = 0;
			for (let o = 0; o < r; o++) for (let r = 0; r < n; r++) {
				let n = !1;
				if (i.length === 1 ? i[0] === e[a] && (n = !0) : i[0] === e[a] && i[1] === e[a + 1] && i[2] === e[a + 2] && (n = !0), n) for (let e = 0; e < 4; e++) t[a + e] = 0;
				a += 4;
			}
		}
		function i(e, t, n, r, i) {
			let a = 2 ** i - 1, o = 0;
			for (let i = 0; i < r; i++) for (let r = 0; r < n; r++) {
				for (let n = 0; n < 4; n++) t[o + n] = Math.floor(e[o + n] * 255 / a + .5);
				o += 4;
			}
		}
		t.exports = function(e, t) {
			let { depth: a, width: o, height: s, colorType: c, transColor: l, palette: u } = t, d = e;
			return c === 3 ? n(e, d, o, s, u) : (l && r(e, d, o, s, l), a !== 8 && (a === 16 && (d = Buffer.alloc(o * s * 4)), i(e, d, o, s, a))), d;
		};
	}), rn = h(function(e, n) {
		var r = t("util"), i = t("zlib"), a = st(), o = ut(), s = en(), c = tn(), l = nn(), u = n.exports = function(e) {
			a.call(this), this._parser = new s(e, {
				read: this.read.bind(this),
				error: this._handleError.bind(this),
				metadata: this._handleMetaData.bind(this),
				gamma: this.emit.bind(this, "gamma"),
				palette: this._handlePalette.bind(this),
				transColor: this._handleTransColor.bind(this),
				finished: this._finished.bind(this),
				inflateData: this._inflateData.bind(this),
				simpleTransparency: this._simpleTransparency.bind(this),
				headersFinished: this._headersFinished.bind(this)
			}), this._options = e, this.writable = !0, this._parser.start();
		};
		r.inherits(u, a), u.prototype._handleError = function(e) {
			this.emit("error", e), this.writable = !1, this.destroy(), this._inflate && this._inflate.destroy && this._inflate.destroy(), this._filter && (this._filter.destroy(), this._filter.on("error", function() {})), this.errord = !0;
		}, u.prototype._inflateData = function(e) {
			if (!this._inflate) {
				if (this._bitmapInfo.interlace) this._inflate = i.createInflate(), this._inflate.on("error", this.emit.bind(this, "error")), this._filter.on("complete", this._complete.bind(this)), this._inflate.pipe(this._filter);
				else {
					let e = ((this._bitmapInfo.width * this._bitmapInfo.bpp * this._bitmapInfo.depth + 7 >> 3) + 1) * this._bitmapInfo.height, t = Math.max(e, i.Z_MIN_CHUNK);
					this._inflate = i.createInflate({ chunkSize: t });
					let n = e, r = this.emit.bind(this, "error");
					this._inflate.on("error", function(e) {
						n && r(e);
					}), this._filter.on("complete", this._complete.bind(this));
					let a = this._filter.write.bind(this._filter);
					this._inflate.on("data", function(e) {
						n && (e.length > n && (e = e.slice(0, n)), n -= e.length, a(e));
					}), this._inflate.on("end", this._filter.end.bind(this._filter));
				}
			}
			this._inflate.write(e);
		}, u.prototype._handleMetaData = function(e) {
			this._metaData = e, this._bitmapInfo = Object.create(e), this._filter = new o(this._bitmapInfo);
		}, u.prototype._handleTransColor = function(e) {
			this._bitmapInfo.transColor = e;
		}, u.prototype._handlePalette = function(e) {
			this._bitmapInfo.palette = e;
		}, u.prototype._simpleTransparency = function() {
			this._metaData.alpha = !0;
		}, u.prototype._headersFinished = function() {
			this.emit("metadata", this._metaData);
		}, u.prototype._finished = function() {
			this.errord || (this._inflate ? this._inflate.end() : this.emit("error", "No Inflate block"));
		}, u.prototype._complete = function(e) {
			if (this.errord) return;
			let t;
			try {
				let n = c.dataToBitMap(e, this._bitmapInfo);
				t = l(n, this._bitmapInfo), n = null;
			} catch (e) {
				this._handleError(e);
				return;
			}
			this.emit("parsed", t);
		};
	}), an = h(function(e, t) {
		var n = P();
		t.exports = function(e, t, r, i) {
			let a = [n.COLORTYPE_COLOR_ALPHA, n.COLORTYPE_ALPHA].indexOf(i.colorType) !== -1;
			if (i.colorType === i.inputColorType) {
				let t = function() {
					let e = /* @__PURE__ */ new ArrayBuffer(2);
					return new DataView(e).setInt16(0, 256, !0), new Int16Array(e)[0] !== 256;
				}();
				if (i.bitDepth === 8 || i.bitDepth === 16 && t) return e;
			}
			let o = i.bitDepth === 16 ? new Uint16Array(e.buffer) : e, s = 255, c = n.COLORTYPE_TO_BPP_MAP[i.inputColorType];
			c === 4 && !i.inputHasAlpha && (c = 3);
			let l = n.COLORTYPE_TO_BPP_MAP[i.colorType];
			i.bitDepth === 16 && (s = 65535, l *= 2);
			let u = Buffer.alloc(t * r * l), d = 0, f = 0, p = i.bgColor || {};
			p.red === void 0 && (p.red = s), p.green === void 0 && (p.green = s), p.blue === void 0 && (p.blue = s);
			function m() {
				let e, t, r, c = s;
				switch (i.inputColorType) {
					case n.COLORTYPE_COLOR_ALPHA:
						c = o[d + 3], e = o[d], t = o[d + 1], r = o[d + 2];
						break;
					case n.COLORTYPE_COLOR:
						e = o[d], t = o[d + 1], r = o[d + 2];
						break;
					case n.COLORTYPE_ALPHA:
						c = o[d + 1], t = e = o[d], r = e;
						break;
					case n.COLORTYPE_GRAYSCALE:
						t = e = o[d], r = e;
						break;
					default: throw Error("input color type:" + i.inputColorType + " is not supported at present");
				}
				return i.inputHasAlpha && (a || (c /= s, e = Math.min(Math.max(Math.round((1 - c) * p.red + c * e), 0), s), t = Math.min(Math.max(Math.round((1 - c) * p.green + c * t), 0), s), r = Math.min(Math.max(Math.round((1 - c) * p.blue + c * r), 0), s))), {
					red: e,
					green: t,
					blue: r,
					alpha: c
				};
			}
			for (let e = 0; e < r; e++) for (let e = 0; e < t; e++) {
				let e = m(o, d);
				switch (i.colorType) {
					case n.COLORTYPE_COLOR_ALPHA:
					case n.COLORTYPE_COLOR:
						i.bitDepth === 8 ? (u[f] = e.red, u[f + 1] = e.green, u[f + 2] = e.blue, a && (u[f + 3] = e.alpha)) : (u.writeUInt16BE(e.red, f), u.writeUInt16BE(e.green, f + 2), u.writeUInt16BE(e.blue, f + 4), a && u.writeUInt16BE(e.alpha, f + 6));
						break;
					case n.COLORTYPE_ALPHA:
					case n.COLORTYPE_GRAYSCALE: {
						let t = (e.red + e.green + e.blue) / 3;
						i.bitDepth === 8 ? (u[f] = t, a && (u[f + 1] = e.alpha)) : (u.writeUInt16BE(t, f), a && u.writeUInt16BE(e.alpha, f + 2));
						break;
					}
					default: throw Error("unrecognised color Type " + i.colorType);
				}
				d += c, f += l;
			}
			return u;
		};
	}), on = h(function(e, t) {
		var n = lt(), r = {
			0: function(e, t, n, r, i) {
				for (let a = 0; a < n; a++) r[i + a] = e[t + a];
			},
			1: function(e, t, n, r, i, a) {
				for (let o = 0; o < n; o++) {
					let n = o >= a ? e[t + o - a] : 0, s = e[t + o] - n;
					r[i + o] = s;
				}
			},
			2: function(e, t, n, r, i) {
				for (let a = 0; a < n; a++) {
					let o = t > 0 ? e[t + a - n] : 0, s = e[t + a] - o;
					r[i + a] = s;
				}
			},
			3: function(e, t, n, r, i, a) {
				for (let o = 0; o < n; o++) {
					let s = o >= a ? e[t + o - a] : 0, c = t > 0 ? e[t + o - n] : 0, l = e[t + o] - (s + c >> 1);
					r[i + o] = l;
				}
			},
			4: function(e, t, r, i, a, o) {
				for (let s = 0; s < r; s++) {
					let c = s >= o ? e[t + s - o] : 0, l = t > 0 ? e[t + s - r] : 0, u = t > 0 && s >= o ? e[t + s - (r + o)] : 0, d = e[t + s] - n(c, l, u);
					i[a + s] = d;
				}
			}
		}, i = {
			0: function(e, t, n) {
				let r = 0, i = t + n;
				for (let n = t; n < i; n++) r += Math.abs(e[n]);
				return r;
			},
			1: function(e, t, n, r) {
				let i = 0;
				for (let a = 0; a < n; a++) {
					let n = a >= r ? e[t + a - r] : 0, o = e[t + a] - n;
					i += Math.abs(o);
				}
				return i;
			},
			2: function(e, t, n) {
				let r = 0, i = t + n;
				for (let a = t; a < i; a++) {
					let i = t > 0 ? e[a - n] : 0, o = e[a] - i;
					r += Math.abs(o);
				}
				return r;
			},
			3: function(e, t, n, r) {
				let i = 0;
				for (let a = 0; a < n; a++) {
					let o = a >= r ? e[t + a - r] : 0, s = t > 0 ? e[t + a - n] : 0, c = e[t + a] - (o + s >> 1);
					i += Math.abs(c);
				}
				return i;
			},
			4: function(e, t, r, i) {
				let a = 0;
				for (let o = 0; o < r; o++) {
					let s = o >= i ? e[t + o - i] : 0, c = t > 0 ? e[t + o - r] : 0, l = t > 0 && o >= i ? e[t + o - (r + i)] : 0, u = e[t + o] - n(s, c, l);
					a += Math.abs(u);
				}
				return a;
			}
		};
		t.exports = function(e, t, n, a, o) {
			let s;
			if (!("filterType" in a) || a.filterType === -1) s = [
				0,
				1,
				2,
				3,
				4
			];
			else if (typeof a.filterType == "number") s = [a.filterType];
			else throw Error("unrecognised filter types");
			a.bitDepth === 16 && (o *= 2);
			let c = t * o, l = 0, u = 0, d = Buffer.alloc((c + 1) * n), f = s[0];
			for (let t = 0; t < n; t++) {
				if (s.length > 1) {
					let t = 1 / 0;
					for (let n = 0; n < s.length; n++) {
						let r = i[s[n]](e, u, c, o);
						r < t && (f = s[n], t = r);
					}
				}
				d[l] = f, l++, r[f](e, u, c, d, l, o), l += c, u += c;
			}
			return d;
		};
	}), sn = h(function(e, n) {
		var r = P(), i = dt(), a = an(), o = on(), s = t("zlib"), c = n.exports = function(e) {
			if (this._options = e, e.deflateChunkSize = e.deflateChunkSize || 32768, e.deflateLevel = e.deflateLevel == null ? 9 : e.deflateLevel, e.deflateStrategy = e.deflateStrategy == null ? 3 : e.deflateStrategy, e.inputHasAlpha = e.inputHasAlpha == null || e.inputHasAlpha, e.deflateFactory = e.deflateFactory || s.createDeflate, e.bitDepth = e.bitDepth || 8, e.colorType = typeof e.colorType == "number" ? e.colorType : r.COLORTYPE_COLOR_ALPHA, e.inputColorType = typeof e.inputColorType == "number" ? e.inputColorType : r.COLORTYPE_COLOR_ALPHA, [
				r.COLORTYPE_GRAYSCALE,
				r.COLORTYPE_COLOR,
				r.COLORTYPE_COLOR_ALPHA,
				r.COLORTYPE_ALPHA
			].indexOf(e.colorType) === -1) throw Error("option color type:" + e.colorType + " is not supported at present");
			if ([
				r.COLORTYPE_GRAYSCALE,
				r.COLORTYPE_COLOR,
				r.COLORTYPE_COLOR_ALPHA,
				r.COLORTYPE_ALPHA
			].indexOf(e.inputColorType) === -1) throw Error("option input color type:" + e.inputColorType + " is not supported at present");
			if (e.bitDepth !== 8 && e.bitDepth !== 16) throw Error("option bit depth:" + e.bitDepth + " is not supported at present");
		};
		c.prototype.getDeflateOptions = function() {
			return {
				chunkSize: this._options.deflateChunkSize,
				level: this._options.deflateLevel,
				strategy: this._options.deflateStrategy
			};
		}, c.prototype.createDeflate = function() {
			return this._options.deflateFactory(this.getDeflateOptions());
		}, c.prototype.filterData = function(e, t, n) {
			let i = a(e, t, n, this._options), s = r.COLORTYPE_TO_BPP_MAP[this._options.colorType];
			return o(i, t, n, this._options, s);
		}, c.prototype._packChunk = function(e, t) {
			let n = t ? t.length : 0, r = Buffer.alloc(n + 12);
			return r.writeUInt32BE(n, 0), r.writeUInt32BE(e, 4), t && t.copy(r, 8), r.writeInt32BE(i.crc32(r.slice(4, r.length - 4)), r.length - 4), r;
		}, c.prototype.packGAMA = function(e) {
			let t = Buffer.alloc(4);
			return t.writeUInt32BE(Math.floor(e * r.GAMMA_DIVISION), 0), this._packChunk(r.TYPE_gAMA, t);
		}, c.prototype.packIHDR = function(e, t) {
			let n = Buffer.alloc(13);
			return n.writeUInt32BE(e, 0), n.writeUInt32BE(t, 4), n[8] = this._options.bitDepth, n[9] = this._options.colorType, n[10] = 0, n[11] = 0, n[12] = 0, this._packChunk(r.TYPE_IHDR, n);
		}, c.prototype.packIDAT = function(e) {
			return this._packChunk(r.TYPE_IDAT, e);
		}, c.prototype.packIEND = function() {
			return this._packChunk(r.TYPE_IEND, null);
		};
	}), cn = h(function(e, n) {
		var r = t("util"), i = t("stream"), a = P(), o = sn(), s = n.exports = function(e) {
			i.call(this);
			let t = e || {};
			this._packer = new o(t), this._deflate = this._packer.createDeflate(), this.readable = !0;
		};
		r.inherits(s, i), s.prototype.pack = function(e, t, n, r) {
			this.emit("data", Buffer.from(a.PNG_SIGNATURE)), this.emit("data", this._packer.packIHDR(t, n)), r && this.emit("data", this._packer.packGAMA(r));
			let i = this._packer.filterData(e, t, n);
			this._deflate.on("error", this.emit.bind(this, "error")), this._deflate.on("data", function(e) {
				this.emit("data", this._packer.packIDAT(e));
			}.bind(this)), this._deflate.on("end", function() {
				this.emit("data", this._packer.packIEND()), this.emit("end");
			}.bind(this)), this._deflate.end(i);
		};
	}), ln = h(function(e, n) {
		var r = t("assert").ok, i = t("zlib"), a = t("util"), o = t("buffer").kMaxLength;
		function s(e) {
			if (!(this instanceof s)) return new s(e);
			e && e.chunkSize < i.Z_MIN_CHUNK && (e.chunkSize = i.Z_MIN_CHUNK), i.Inflate.call(this, e), this._offset = this._offset === void 0 ? this._outOffset : this._offset, this._buffer = this._buffer || this._outBuffer, e && e.maxLength != null && (this._maxLength = e.maxLength);
		}
		function c(e, t) {
			t && process.nextTick(t), e._handle &&= (e._handle.close(), null);
		}
		s.prototype._processChunk = function(e, t, n) {
			if (typeof n == "function") return i.Inflate._processChunk.call(this, e, t, n);
			let a = this, s = e && e.length, l = this._chunkSize - this._offset, u = this._maxLength, d = 0, f = [], p = 0, m, h;
			this.on("error", function(e) {
				m = e;
			});
			function g(e, t) {
				if (a._hadError) return;
				let n = l - t;
				if (r(n >= 0, "have should not go down"), n > 0) {
					let e = a._buffer.slice(a._offset, a._offset + n);
					if (a._offset += n, e.length > u && (e = e.slice(0, u)), f.push(e), p += e.length, (u -= e.length) === 0) return !1;
				}
				return (t === 0 || a._offset >= a._chunkSize) && (l = a._chunkSize, a._offset = 0, a._buffer = Buffer.allocUnsafe(a._chunkSize)), t === 0 && (d += s - e, s = e, !0);
			}
			r(this._handle, "zlib binding closed");
			do
				h = this._handle.writeSync(t, e, d, s, this._buffer, this._offset, l), h ||= this._writeState;
			while (!this._hadError && g(h[0], h[1]));
			if (this._hadError) throw m;
			if (p >= o) throw c(this), RangeError("Cannot create final Buffer. It would be larger than 0x" + o.toString(16) + " bytes");
			let _ = Buffer.concat(f, p);
			return c(this), _;
		}, a.inherits(s, i.Inflate);
		function l(e, t) {
			if (typeof t == "string" && (t = Buffer.from(t)), !(t instanceof Buffer)) throw TypeError("Not a string or buffer");
			let n = e._finishFlushFlag;
			return n ??= i.Z_FINISH, e._processChunk(t, n);
		}
		function u(e, t) {
			return l(new s(t), e);
		}
		n.exports = e = u, e.Inflate = s, e.createInflate = function(e) {
			return new s(e);
		}, e.inflateSync = u;
	}), un = h(function(e, t) {
		var n = t.exports = function(e) {
			this._buffer = e, this._reads = [];
		};
		n.prototype.read = function(e, t) {
			this._reads.push({
				length: Math.abs(e),
				allowLess: e < 0,
				func: t
			});
		}, n.prototype.process = function() {
			for (; this._reads.length > 0 && this._buffer.length;) {
				let e = this._reads[0];
				if (this._buffer.length && (this._buffer.length >= e.length || e.allowLess)) {
					this._reads.shift();
					let t = this._buffer;
					this._buffer = t.slice(e.length), e.func.call(this, t.slice(0, e.length));
				} else break;
			}
			if (this._reads.length > 0) return /* @__PURE__ */ Error("There are some read requests waitng on finished stream");
			if (this._buffer.length > 0) return /* @__PURE__ */ Error("unrecognised content at end of stream");
		};
	}), dn = h(function(e) {
		var t = un(), n = N();
		e.process = function(e, r) {
			let i = [], a = new t(e);
			return new n(r, {
				read: a.read.bind(a),
				write: function(e) {
					i.push(e);
				},
				complete: function() {}
			}).start(), a.process(), Buffer.concat(i);
		};
	}), er = h(function(e, n) {
		var r = !0, i = t("zlib"), a = ln();
		i.deflateSync || (r = !1);
		var o = un(), s = dn(), c = en(), l = tn(), u = nn();
		n.exports = function(e, t) {
			if (!r) throw Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");
			let n, d, f, p = [], m = new o(e);
			if (new c(t, {
				read: m.read.bind(m),
				error: function(e) {
					n = e;
				},
				metadata: function(e) {
					d = e;
				},
				gamma: function(e) {
					f = e;
				},
				palette: function(e) {
					d.palette = e;
				},
				transColor: function(e) {
					d.transColor = e;
				},
				inflateData: function(e) {
					p.push(e);
				},
				simpleTransparency: function() {
					d.alpha = !0;
				}
			}).start(), m.process(), n) throw n;
			let h = Buffer.concat(p), g;
			if (p.length = 0, d.interlace) g = i.inflateSync(h);
			else {
				let e = ((d.width * d.bpp * d.depth + 7 >> 3) + 1) * d.height;
				g = a(h, {
					chunkSize: e,
					maxLength: e
				});
			}
			if (h = null, !g || !g.length) throw Error("bad png - invalid inflate data response");
			let _ = s.process(g, d);
			h = null;
			let v = l.dataToBitMap(_, d);
			_ = null;
			let y = u(v, d);
			return d.data = y, d.gamma = f || 0, d;
		};
	}), tr = h(function(e, n) {
		var r = !0, i = t("zlib");
		i.deflateSync || (r = !1);
		var a = P(), o = sn();
		n.exports = function(e, t) {
			if (!r) throw Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");
			let n = new o(t || {}), s = [];
			s.push(Buffer.from(a.PNG_SIGNATURE)), s.push(n.packIHDR(e.width, e.height)), e.gamma && s.push(n.packGAMA(e.gamma));
			let c = n.filterData(e.data, e.width, e.height), l = i.deflateSync(c, n.getDeflateOptions());
			if (c = null, !l || !l.length) throw Error("bad png - invalid compressed data response");
			return s.push(n.packIDAT(l)), s.push(n.packIEND()), Buffer.concat(s);
		};
	}), nr = h(function(e) {
		var t = er(), n = tr();
		e.read = function(e, n) {
			return t(e, n || {});
		}, e.write = function(e, t) {
			return n(e, t);
		};
	}), rr = h(function(e) {
		var n = t("util"), r = t("stream"), i = rn(), a = cn(), o = nr(), s = e.PNG = function(e) {
			r.call(this), e ||= {}, this.width = e.width | 0, this.height = e.height | 0, this.data = this.width > 0 && this.height > 0 ? Buffer.alloc(4 * this.width * this.height) : null, e.fill && this.data && this.data.fill(0), this.gamma = 0, this.readable = this.writable = !0, this._parser = new i(e), this._parser.on("error", this.emit.bind(this, "error")), this._parser.on("close", this._handleClose.bind(this)), this._parser.on("metadata", this._metadata.bind(this)), this._parser.on("gamma", this._gamma.bind(this)), this._parser.on("parsed", function(e) {
				this.data = e, this.emit("parsed", e);
			}.bind(this)), this._packer = new a(e), this._packer.on("data", this.emit.bind(this, "data")), this._packer.on("end", this.emit.bind(this, "end")), this._parser.on("close", this._handleClose.bind(this)), this._packer.on("error", this.emit.bind(this, "error"));
		};
		n.inherits(s, r), s.sync = o, s.prototype.pack = function() {
			return !this.data || !this.data.length ? (this.emit("error", "No data provided"), this) : (process.nextTick(function() {
				this._packer.pack(this.data, this.width, this.height, this.gamma);
			}.bind(this)), this);
		}, s.prototype.parse = function(e, t) {
			if (t) {
				let e, n;
				e = function(e) {
					this.removeListener("error", n), this.data = e, t(null, this);
				}.bind(this), n = function(n) {
					this.removeListener("parsed", e), t(n, null);
				}.bind(this), this.once("parsed", e), this.once("error", n);
			}
			return this.end(e), this;
		}, s.prototype.write = function(e) {
			return this._parser.write(e), !0;
		}, s.prototype.end = function(e) {
			this._parser.end(e);
		}, s.prototype._metadata = function(e) {
			this.width = e.width, this.height = e.height, this.emit("metadata", e);
		}, s.prototype._gamma = function(e) {
			this.gamma = e;
		}, s.prototype._handleClose = function() {
			!this._parser.writable && !this._packer.readable && this.emit("close");
		}, s.bitblt = function(e, t, n, r, i, a, o, s) {
			if (n |= 0, r |= 0, i |= 0, a |= 0, o |= 0, s |= 0, n > e.width || r > e.height || n + i > e.width || r + a > e.height) throw Error("bitblt reading outside image");
			if (o > t.width || s > t.height || o + i > t.width || s + a > t.height) throw Error("bitblt writing outside image");
			for (let c = 0; c < a; c++) e.data.copy(t.data, (s + c) * t.width + o << 2, (r + c) * e.width + n << 2, (r + c) * e.width + n + i << 2);
		}, s.prototype.bitblt = function(e, t, n, r, i, a, o) {
			return s.bitblt(this, e, t, n, r, i, a, o), this;
		}, s.adjustGamma = function(e) {
			if (e.gamma) {
				for (let t = 0; t < e.height; t++) for (let n = 0; n < e.width; n++) {
					let r = e.width * t + n << 2;
					for (let t = 0; t < 3; t++) {
						let n = e.data[r + t] / 255;
						n **= .45454545454545453 / e.gamma, e.data[r + t] = Math.round(n * 255);
					}
				}
				e.gamma = 0;
			}
		}, s.prototype.adjustGamma = function() {
			s.adjustGamma(this);
		};
	}), ir = h(function(e) {
		function t(e) {
			if (typeof e == "number" && (e = e.toString()), typeof e != "string") throw Error("Color should be defined as hex string");
			let t = e.slice().replace("#", "").split("");
			if (t.length < 3 || t.length === 5 || t.length > 8) throw Error("Invalid hex color: " + e);
			(t.length === 3 || t.length === 4) && (t = Array.prototype.concat.apply([], t.map(function(e) {
				return [e, e];
			}))), t.length === 6 && t.push("F", "F");
			let n = parseInt(t.join(""), 16);
			return {
				r: n >> 24 & 255,
				g: n >> 16 & 255,
				b: n >> 8 & 255,
				a: n & 255,
				hex: "#" + t.slice(0, 6).join("")
			};
		}
		e.getOptions = function(e) {
			(e ||= {}).color || (e.color = {});
			let n = typeof e.margin > "u" || e.margin === null || e.margin < 0 ? 4 : e.margin, r = e.width && e.width >= 21 ? e.width : void 0, i = e.scale || 4;
			return {
				width: r,
				scale: r ? 4 : i,
				margin: n,
				color: {
					dark: t(e.color.dark || "#000000ff"),
					light: t(e.color.light || "#ffffffff")
				},
				type: e.type,
				rendererOpts: e.rendererOpts || {}
			};
		}, e.getScale = function(e, t) {
			return t.width && t.width >= e + t.margin * 2 ? t.width / (e + t.margin * 2) : t.scale;
		}, e.getImageWidth = function(t, n) {
			let r = e.getScale(t, n);
			return Math.floor((t + n.margin * 2) * r);
		}, e.qrToImageData = function(t, n, r) {
			let i = n.modules.size, a = n.modules.data, o = e.getScale(i, r), s = Math.floor((i + r.margin * 2) * o), c = r.margin * o, l = [r.color.light, r.color.dark];
			for (let e = 0; e < s; e++) for (let n = 0; n < s; n++) {
				let u = (e * s + n) * 4, d = r.color.light;
				if (e >= c && n >= c && e < s - c && n < s - c) {
					let t = Math.floor((e - c) / o), r = Math.floor((n - c) / o);
					d = l[+!!a[t * i + r]];
				}
				t[u++] = d.r, t[u++] = d.g, t[u++] = d.b, t[u] = d.a;
			}
		};
	}), ar = h(function(e) {
		var n = t("fs"), r = rr().PNG, i = ir();
		e.render = function(e, t) {
			let n = i.getOptions(t), a = n.rendererOpts, o = i.getImageWidth(e.modules.size, n);
			a.width = o, a.height = o;
			let s = new r(a);
			return i.qrToImageData(s.data, e, n), s;
		}, e.renderToDataURL = function(t, n, r) {
			typeof r > "u" && (r = n, n = void 0), e.renderToBuffer(t, n, function(e, t) {
				e && r(e);
				let n = "data:image/png;base64,";
				n += t.toString("base64"), r(null, n);
			});
		}, e.renderToBuffer = function(t, n, r) {
			typeof r > "u" && (r = n, n = void 0);
			let i = e.render(t, n), a = [];
			i.on("error", r), i.on("data", function(e) {
				a.push(e);
			}), i.on("end", function() {
				r(null, Buffer.concat(a));
			}), i.pack();
		}, e.renderToFile = function(t, r, i, a) {
			typeof a > "u" && (a = i, i = void 0);
			let o = !1, s = (...e) => {
				o || (o = !0, a.apply(null, e));
			}, c = n.createWriteStream(t);
			c.on("error", s), c.on("close", s), e.renderToFileStream(c, r, i);
		}, e.renderToFileStream = function(t, n, r) {
			e.render(n, r).pack().pipe(t);
		};
	}), or = h(function(e) {
		var n = ir(), r = {
			WW: " ",
			WB: "▄",
			BB: "█",
			BW: "▀"
		}, i = {
			BB: " ",
			BW: "▄",
			WW: "█",
			WB: "▀"
		};
		function a(e, t, n) {
			return e && t ? n.BB : e && !t ? n.BW : !e && t ? n.WB : n.WW;
		}
		e.render = function(e, t, o) {
			let s = n.getOptions(t), c = r;
			(s.color.dark.hex === "#ffffff" || s.color.light.hex === "#000000") && (c = i);
			let l = e.modules.size, u = e.modules.data, d = "", f = Array(l + s.margin * 2 + 1).join(c.WW);
			f = Array(s.margin / 2 + 1).join(f + "\n");
			let p = Array(s.margin + 1).join(c.WW);
			d += f;
			for (let e = 0; e < l; e += 2) {
				d += p;
				for (let t = 0; t < l; t++) {
					let n = u[e * l + t], r = u[(e + 1) * l + t];
					d += a(n, r, c);
				}
				d += p + "\n";
			}
			return d += f.slice(0, -1), typeof o == "function" && o(null, d), d;
		}, e.renderToFile = function(n, r, i, a) {
			typeof a > "u" && (a = i, i = void 0);
			let o = t("fs"), s = e.render(r, i);
			o.writeFile(n, s, a);
		};
	}), sr = h(function(e) {
		e.render = function(e, t, n) {
			let r = e.modules.size, i = e.modules.data, a = "", o = Array(r + 3).join("\x1B[47m  \x1B[0m");
			a += o + "\n";
			for (let e = 0; e < r; ++e) {
				a += "\x1B[47m  \x1B[0m";
				for (let t = 0; t < r; t++) a += i[e * r + t] ? "\x1B[40m  \x1B[0m" : "\x1B[47m  \x1B[0m";
				a += "\x1B[47m  \x1B[0m\n";
			}
			return a += o + "\n", typeof n == "function" && n(null, a), a;
		};
	}), cr = h(function(e) {
		var t = function(e, t, n) {
			return {
				"00": "\x1B[0m " + e,
				"01": "\x1B[0m" + t + "▄" + e,
				"02": "\x1B[0m" + n + "▄" + e,
				10: "\x1B[0m" + t + "▀" + e,
				11: " ",
				12: "▄",
				20: "\x1B[0m" + n + "▀" + e,
				21: "▀",
				22: "█"
			};
		}, n = function(e, t, n, r) {
			let i = t + 1;
			return n >= i || r >= i || r < -1 || n < -1 ? "0" : n >= t || r >= t || r < 0 || n < 0 ? "1" : e[r * t + n] ? "2" : "1";
		}, r = function(e, t, r, i) {
			return n(e, t, r, i) + n(e, t, r, i + 1);
		};
		e.render = function(e, n, i) {
			let a = e.modules.size, o = e.modules.data, s = !!(n && n.inverse), c = n && n.inverse ? "\x1B[40m\x1B[37m" : "\x1B[47m\x1B[30m", l = t(c, s ? "\x1B[30m" : "\x1B[37m", s ? "\x1B[37m" : "\x1B[30m"), u = "\x1B[0m\n" + c, d = c;
			for (let e = -1; e < a + 1; e += 2) {
				for (let t = -1; t < a; t++) d += l[r(o, a, t, e)];
				d += l[r(o, a, a, e)] + u;
			}
			return d += "\x1B[0m", typeof i == "function" && i(null, d), d;
		};
	}), lr = h(function(e) {
		var t = sr(), n = cr();
		e.render = function(e, r, i) {
			return r && r.small ? n.render(e, r, i) : t.render(e, r, i);
		};
	}), ur = h(function(e) {
		var t = ir();
		function n(e, t) {
			let n = e.a / 255, r = t + "=\"" + e.hex + "\"";
			return n < 1 ? r + " " + t + "-opacity=\"" + n.toFixed(2).slice(1) + "\"" : r;
		}
		function r(e, t, n) {
			let r = e + t;
			return typeof n < "u" && (r += " " + n), r;
		}
		function i(e, t, n) {
			let i = "", a = 0, o = !1, s = 0;
			for (let c = 0; c < e.length; c++) {
				let l = Math.floor(c % t), u = Math.floor(c / t);
				!l && !o && (o = !0), e[c] ? (s++, c > 0 && l > 0 && e[c - 1] || (i += o ? r("M", l + n, .5 + u + n) : r("m", a, 0), a = 0, o = !1), l + 1 < t && e[c + 1] || (i += r("h", s), s = 0)) : a++;
			}
			return i;
		}
		e.render = function(e, r, a) {
			let o = t.getOptions(r), s = e.modules.size, c = e.modules.data, l = s + o.margin * 2, u = o.color.light.a ? "<path " + n(o.color.light, "fill") + " d=\"M0 0h" + l + "v" + l + "H0z\"/>" : "", d = "<path " + n(o.color.dark, "stroke") + " d=\"" + i(c, s, o.margin) + "\"/>", f = "viewBox=\"0 0 " + l + " " + l + "\"", p = "<svg xmlns=\"http://www.w3.org/2000/svg\" " + (o.width ? "width=\"" + o.width + "\" height=\"" + o.width + "\" " : "") + f + " shape-rendering=\"crispEdges\">" + u + d + "</svg>\n";
			return typeof a == "function" && a(null, p), p;
		};
	}), dr = h(function(e) {
		e.render = ur().render, e.renderToFile = function(n, r, i, a) {
			typeof a > "u" && (a = i, i = void 0);
			let o = t("fs"), s = "<?xml version=\"1.0\" encoding=\"utf-8\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">" + e.render(r, i);
			o.writeFile(n, s, a);
		};
	}), ei = h(function(e) {
		var t = ir();
		e.render = function(e, n, r) {
			let i = r, a = n;
			typeof i < "u" || n && n.getContext || (i = n, n = void 0), n || (a = function() {
				try {
					return document.createElement("canvas");
				} catch {
					throw Error("You need to specify a canvas element");
				}
			}()), i = t.getOptions(i);
			let o = t.getImageWidth(e.modules.size, i), s = a.getContext("2d"), c = s.createImageData(o, o);
			return t.qrToImageData(c.data, e, i), function(e, t, n) {
				e.clearRect(0, 0, t.width, t.height), t.style ||= {}, t.height = n, t.width = n, t.style.height = n + "px", t.style.width = n + "px";
			}(s, a, o), s.putImageData(c, 0, 0), a;
		}, e.renderToDataURL = function(t, n, r) {
			let i = r;
			typeof i < "u" || n && n.getContext || (i = n, n = void 0), i ||= {};
			let a = e.render(t, n, i), o = i.type || "image/png", s = i.rendererOpts || {};
			return a.toDataURL(o, s.quality);
		};
	}), ti = h(function(e) {
		var t = ne(), n = ot(), r = ei(), i = ur();
		function a(e, r, i, a, o) {
			let s = [].slice.call(arguments, 1), c = s.length, l = typeof s[c - 1] == "function";
			if (!l && !t()) throw Error("Callback required as last argument");
			if (l) {
				if (c < 2) throw Error("Too few arguments provided");
				c === 2 ? (o = i, i = r, r = a = void 0) : c === 3 && (r.getContext && typeof o > "u" ? (o = a, a = void 0) : (o = a, a = i, i = r, r = void 0));
			} else {
				if (c < 1) throw Error("Too few arguments provided");
				return c === 1 ? (i = r, r = a = void 0) : c === 2 && !r.getContext && (a = i, i = r, r = void 0), new Promise(function(t, o) {
					try {
						t(e(n.create(i, a), r, a));
					} catch (e) {
						o(e);
					}
				});
			}
			try {
				let t = n.create(i, a);
				o(null, e(t, r, a));
			} catch (e) {
				o(e);
			}
		}
		e.create = n.create, e.toCanvas = a.bind(null, r.render), e.toDataURL = a.bind(null, r.renderToDataURL), e.toString = a.bind(null, function(e, t, n) {
			return i.render(e, n);
		});
	}), ni = h(function(e) {
		var t = ne(), n = ot(), r = ar(), i = or(), a = lr(), o = dr();
		function s(e, n, r) {
			if (typeof e > "u") throw Error("String required as first argument");
			if (typeof r > "u" && (r = n, n = {}), typeof r != "function") {
				if (t()) n = r || {}, r = null;
				else throw Error("Callback required as last argument");
			}
			return {
				opts: n,
				cb: r
			};
		}
		function c(e) {
			switch (e) {
				case "svg": return o;
				case "txt":
				case "utf8": return i;
				default: return r;
			}
		}
		function l(e) {
			switch (e) {
				case "svg": return o;
				case "terminal": return a;
				default: return i;
			}
		}
		function u(e, t, r) {
			if (!r.cb) return new Promise(function(i, a) {
				try {
					return e(n.create(t, r.opts), r.opts, function(e, t) {
						return e ? a(e) : i(t);
					});
				} catch (e) {
					a(e);
				}
			});
			try {
				return e(n.create(t, r.opts), r.opts, r.cb);
			} catch (e) {
				r.cb(e);
			}
		}
		e.create = n.create, e.toCanvas = ti().toCanvas, e.toString = function(e, t, n) {
			let r = s(e, t, n);
			return u(l(r.opts ? r.opts.type : void 0).render, e, r);
		}, e.toDataURL = function(e, t, n) {
			let r = s(e, t, n);
			return u(c(r.opts.type).renderToDataURL, e, r);
		}, e.toBuffer = function(e, t, n) {
			let r = s(e, t, n);
			return u(c(r.opts.type).renderToBuffer, e, r);
		}, e.toFile = function(e, n, r, i) {
			if (typeof e != "string" || typeof n != "string" && typeof n != "object") throw Error("Invalid argument");
			if (arguments.length < 3 && !t()) throw Error("Too few arguments provided");
			let a = s(n, r, i);
			return u(c(a.opts.type || e.slice((e.lastIndexOf(".") - 1 >>> 0) + 2).toLowerCase()).renderToFile.bind(null, e), n, a);
		}, e.toFileStream = function(e, t, n) {
			if (arguments.length < 2) throw Error("Too few arguments provided");
			let r = s(t, n, e.emit.bind(e, "error"));
			u(c("png").renderToFileStream.bind(null, e), t, r);
		};
	}), ri = h(function(e, t) {
		t.exports = ni();
	}), F = h(function(e, t) {
		var n = [
			"nodebuffer",
			"arraybuffer",
			"fragments"
		], r = typeof Blob < "u";
		r && n.push("blob"), t.exports = {
			BINARY_TYPES: n,
			CLOSE_TIMEOUT: 3e4,
			EMPTY_BUFFER: Buffer.alloc(0),
			GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
			hasBlob: r,
			kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
			kListener: Symbol("kListener"),
			kStatusCode: Symbol("status-code"),
			kWebSocket: Symbol("websocket"),
			NOOP: () => {}
		};
	}), ii = h(function(e, n) {
		var { websocketMask: r, websocketUnmask: i } = t("http"), { types: { isAnyArrayBuffer: a } } = t("util"), { EMPTY_BUFFER: o } = F(), s = Buffer[Symbol.species];
		function c(e, t, n, r, i) {
			for (let a = 0; a < i; a++) n[r + a] = e[a] ^ t[a & 3];
		}
		function l(e, t) {
			for (let n = 0; n < e.length; n++) e[n] ^= t[n & 3];
		}
		function u(e) {
			if (u.readOnly = !0, Buffer.isBuffer(e)) return e;
			let t;
			return a(e) ? t = new s(e) : ArrayBuffer.isView(e) ? t = new s(e.buffer, e.byteOffset, e.byteLength) : (t = Buffer.from(e), u.readOnly = !1), t;
		}
		if (n.exports = {
			concat: function(e, t) {
				if (e.length === 0) return o;
				if (e.length === 1) return e[0];
				let n = Buffer.allocUnsafe(t), r = 0;
				for (let t = 0; t < e.length; t++) {
					let i = e[t];
					n.set(i, r), r += i.length;
				}
				return r < t ? new s(n.buffer, n.byteOffset, r) : n;
			},
			concatSlow: function(e, t) {
				if (e.length === 0) return o;
				if (e.length === 1) {
					let t = e[0];
					if (t.length === t.buffer.byteLength) return t;
					let n = Buffer.allocUnsafeSlow(t.length);
					return n.set(t), n;
				}
				let n = Buffer.allocUnsafeSlow(t), r = 0;
				for (let t = 0; t < e.length; t++) {
					let i = e[t];
					n.set(i, r), r += i.length;
				}
				return r < t ? new s(n.buffer, n.byteOffset, r) : n;
			},
			mask: c,
			toArrayBuffer: function(e) {
				return e.length === e.buffer.byteLength ? e.buffer : e.buffer.slice(e.byteOffset, e.byteOffset + e.length);
			},
			toBuffer: u,
			unmask: l
		}, r) n.exports.mask = function(e, t, n, i, a) {
			a < 24 ? c(e, t, n, i, a) : r(e, t, n, i, a);
		}, n.exports.unmask = function(e, t) {
			e.length < 24 ? l(e, t) : i(e, t);
		};
		else if (!process.env.WS_NO_BUFFER_UTIL) try {
			let e = (() => {
				throw Error("Cannot require module bufferutil");
			})();
			n.exports.mask = function(t, n, r, i, a) {
				a < 48 ? c(t, n, r, i, a) : e.mask(t, n, r, i, a);
			}, n.exports.unmask = function(t, n) {
				t.length < 32 ? l(t, n) : e.unmask(t, n);
			};
		} catch {}
	}), ai = h(function(e, t) {
		var n = Symbol("kDone"), r = Symbol("kRun");
		class i {
			constructor(e) {
				this[n] = () => {
					this.pending--, this[r]();
				}, this.concurrency = e || 1 / 0, this.jobs = [], this.pending = 0;
			}
			add(e) {
				this.jobs.push(e), this[r]();
			}
			[r]() {
				if (this.pending !== this.concurrency && this.jobs.length) {
					let e = this.jobs.shift();
					this.pending++, e(this[n]);
				}
			}
		}
		t.exports = i;
	}), I = h(function(e, n) {
		var r = t("zlib"), i = ii(), a = ai(), { kStatusCode: o, NOOP: s } = F(), c = Buffer[Symbol.species], l = Buffer.from([
			0,
			0,
			255,
			255
		]), u = Symbol("permessage-deflate"), d = Symbol("total-length"), f = Symbol("callback"), p = Symbol("buffers"), m = /^(?:[89]|1[0-5])$/, h;
		class g {
			constructor(e) {
				this._options = e || {}, this._threshold = this._options.threshold === void 0 ? 1024 : this._options.threshold, this._maxPayload = this._options.maxPayload | 0, this._isServer = !!this._options.isServer, this._deflate = null, this._inflate = null, this.params = null, h ||= new a(this._options.concurrencyLimit === void 0 ? 10 : this._options.concurrencyLimit);
			}
			static get extensionName() {
				return "permessage-deflate";
			}
			offer() {
				let e = {};
				return this._options.serverNoContextTakeover && (e.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (e.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (e.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? e.client_max_window_bits = this._options.clientMaxWindowBits : this._options.clientMaxWindowBits ?? (e.client_max_window_bits = !0), e;
			}
			accept(e) {
				return e = this.normalizeParams(e), this.params = this._isServer ? this.acceptAsServer(e) : this.acceptAsClient(e), this.params;
			}
			cleanup() {
				if (this._inflate &&= (this._inflate.close(), null), this._deflate) {
					let e = this._deflate[f];
					this._deflate.close(), this._deflate = null, e && e(Error("The deflate stream was closed while data was being processed"));
				}
			}
			acceptAsServer(e) {
				let t = this._options, n = e.find((e) => !(t.serverNoContextTakeover === !1 && e.server_no_context_takeover || e.server_max_window_bits && (t.serverMaxWindowBits === !1 || typeof t.serverMaxWindowBits == "number" && t.serverMaxWindowBits > e.server_max_window_bits) || typeof t.clientMaxWindowBits == "number" && (typeof e.client_max_window_bits == "number" ? t.clientMaxWindowBits > e.client_max_window_bits : !e.client_max_window_bits)));
				if (!n) throw Error("None of the extension offers can be accepted");
				return t.serverNoContextTakeover && (n.server_no_context_takeover = !0), t.clientNoContextTakeover && (n.client_no_context_takeover = !0), typeof t.serverMaxWindowBits == "number" && (n.server_max_window_bits = t.serverMaxWindowBits), typeof t.clientMaxWindowBits == "number" ? n.client_max_window_bits = t.clientMaxWindowBits : (n.client_max_window_bits === !0 || t.clientMaxWindowBits === !1) && delete n.client_max_window_bits, n;
			}
			acceptAsClient(e) {
				if (e.length > 1) throw Error("Multiple extension negotiation responses");
				let t = e[0];
				if (!t.client_no_context_takeover) this._options.clientNoContextTakeover && (t.client_no_context_takeover = !0);
				else if (this._options.clientNoContextTakeover === !1) throw Error("Unexpected parameter \"client_no_context_takeover\"");
				if (this._options.serverNoContextTakeover && !t.server_no_context_takeover) throw Error("Missing parameter \"server_no_context_takeover\"");
				if (!t.client_max_window_bits) typeof this._options.clientMaxWindowBits == "number" && (t.client_max_window_bits = this._options.clientMaxWindowBits);
				else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits == "number" && t.client_max_window_bits > this._options.clientMaxWindowBits) throw Error("Unexpected or invalid parameter \"client_max_window_bits\"");
				if (typeof this._options.serverMaxWindowBits == "number" && (!t.server_max_window_bits || t.server_max_window_bits > this._options.serverMaxWindowBits)) throw Error("Missing or invalid parameter \"server_max_window_bits\"");
				return t;
			}
			normalizeParams(e) {
				return e.forEach((e) => {
					Object.keys(e).forEach((t) => {
						let n = e[t];
						if (n.length > 1) throw Error(`Parameter "${t}" must have only a single value`);
						if (n = n[0], t === "client_max_window_bits") {
							if (n !== !0) {
								if (!m.test(n)) throw TypeError(`Invalid value for parameter "${t}": ${n}`);
								n = +n;
							} else if (!this._isServer) throw TypeError(`Invalid value for parameter "${t}": ${n}`);
						} else if (t === "server_max_window_bits") {
							if (!m.test(n)) throw TypeError(`Invalid value for parameter "${t}": ${n}`);
							n = +n;
						} else if (t === "client_no_context_takeover" || t === "server_no_context_takeover") {
							if (n !== !0) throw TypeError(`Invalid value for parameter "${t}": ${n}`);
						} else throw Error(`Unknown parameter "${t}"`);
						e[t] = n;
					});
				}), e;
			}
			decompress(e, t, n) {
				h.add((r) => {
					this._decompress(e, t, (e, t) => {
						r(), n(e, t);
					});
				});
			}
			compress(e, t, n) {
				h.add((r) => {
					this._compress(e, t, (e, t) => {
						r(), n(e, t);
					});
				});
			}
			_decompress(e, t, n) {
				let a = this._isServer ? "client" : "server";
				if (!this._inflate) {
					let e = `${a}_max_window_bits`, t = typeof this.params[e] == "number" ? this.params[e] : r.Z_DEFAULT_WINDOWBITS;
					this._inflate = r.createInflateRaw({
						...this._options.zlibInflateOptions,
						windowBits: t
					}), this._inflate[u] = this, this._inflate[d] = 0, this._inflate[p] = [], this._inflate.on("error", y), this._inflate.on("data", v);
				}
				this._inflate[f] = n, this._inflate.write(e), t && this._inflate.write(l), this._inflate.flush(() => {
					if (!this._inflate) return;
					let e = (t ? i.concat : i.concatSlow)(this._inflate[p], this._inflate[d]);
					this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[d] = 0, this._inflate[p] = [], t && this.params[`${a}_no_context_takeover`] && this._inflate.reset()), n(null, e);
				});
			}
			_compress(e, t, n) {
				let a = this._isServer ? "server" : "client";
				if (!this._deflate) {
					let e = `${a}_max_window_bits`, t = typeof this.params[e] == "number" ? this.params[e] : r.Z_DEFAULT_WINDOWBITS;
					this._deflate = r.createDeflateRaw({
						...this._options.zlibDeflateOptions,
						windowBits: t
					}), this._deflate[d] = 0, this._deflate[p] = [], this._deflate.on("data", _);
				}
				this._deflate[f] = n, this._deflate.write(e), this._deflate.flush(r.Z_SYNC_FLUSH, () => {
					if (!this._deflate) return;
					let e = i.concat(this._deflate[p], this._deflate[d]);
					t && (e = new c(e.buffer, e.byteOffset, e.length - 4)), this._deflate[f] = null, this._deflate[d] = 0, this._deflate[p] = [], t && this.params[`${a}_no_context_takeover`] && this._deflate.reset(), n(null, e);
				});
			}
		}
		n.exports = g;
		function _(e) {
			this[p].push(e), this[d] += e.length;
		}
		function v(e) {
			if (this[d] += e.length, this[u]._maxPayload < 1 || this[d] <= this[u]._maxPayload) {
				this[p].push(e);
				return;
			}
			this.removeListener("data", v), this.removeListener("error", y), this.on("error", s), this.close(), this[u]._inflate = null;
			let t = RangeError("Max payload size exceeded");
			t.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", t[o] = 1009, this[f](t);
		}
		function y(e) {
			this[u]._inflate = null, e[o] = 1007, this[f](e);
		}
	}), L = h(function(e, n) {
		var { isUtf8: r } = t("buffer"), { hasBlob: i } = F();
		function a(e) {
			let t = e.length, n = 0;
			for (; n < t;) if (!(e[n] & 128)) n++;
			else if ((e[n] & 224) == 192) {
				if (n + 1 === t || (e[n + 1] & 192) != 128 || (e[n] & 254) == 192) return !1;
				n += 2;
			} else if ((e[n] & 240) == 224) {
				if (n + 2 >= t || (e[n + 1] & 192) != 128 || (e[n + 2] & 192) != 128 || e[n] === 224 && (e[n + 1] & 224) == 128 || e[n] === 237 && (e[n + 1] & 224) == 160) return !1;
				n += 3;
			} else if ((e[n] & 248) == 240) {
				if (n + 3 >= t || (e[n + 1] & 192) != 128 || (e[n + 2] & 192) != 128 || (e[n + 3] & 192) != 128 || e[n] === 240 && (e[n + 1] & 240) == 128 || e[n] === 244 && e[n + 1] > 143 || e[n] > 244) return !1;
				n += 4;
			} else return !1;
			return !0;
		}
		if (n.exports = {
			isBlob: function(e) {
				return i && typeof e == "object" && typeof e.arrayBuffer == "function" && typeof e.type == "string" && typeof e.stream == "function" && (e[Symbol.toStringTag] === "Blob" || e[Symbol.toStringTag] === "File");
			},
			isValidStatusCode: function(e) {
				return e >= 1e3 && e <= 1014 && e !== 1004 && e !== 1005 && e !== 1006 || e >= 3e3 && e <= 4999;
			},
			isValidUTF8: a,
			tokenChars: [
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				1,
				0,
				1,
				1,
				1,
				1,
				1,
				0,
				0,
				1,
				1,
				0,
				1,
				1,
				0,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				0,
				0,
				0,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				0,
				1,
				0,
				1,
				0
			]
		}, r) n.exports.isValidUTF8 = function(e) {
			return e.length < 24 ? a(e) : r(e);
		};
		else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
			let e = (() => {
				throw Error("Cannot require module utf-8-validate");
			})();
			n.exports.isValidUTF8 = function(t) {
				return t.length < 32 ? a(t) : e(t);
			};
		} catch {}
	}), oi = h(function(e, n) {
		var { Writable: r } = t("stream"), i = I(), { BINARY_TYPES: a, EMPTY_BUFFER: o, kStatusCode: s, kWebSocket: c } = F(), { concat: l, toArrayBuffer: u, unmask: d } = ii(), { isValidStatusCode: f, isValidUTF8: p } = L(), m = Buffer[Symbol.species];
		class h extends r {
			constructor(e = {}) {
				super(), this._allowSynchronousEvents = e.allowSynchronousEvents === void 0 || e.allowSynchronousEvents, this._binaryType = e.binaryType || a[0], this._extensions = e.extensions || {}, this._isServer = !!e.isServer, this._maxBufferedChunks = e.maxBufferedChunks | 0, this._maxFragments = e.maxFragments | 0, this._maxPayload = e.maxPayload | 0, this._skipUTF8Validation = !!e.skipUTF8Validation, this[c] = void 0, this._bufferedBytes = 0, this._buffers = [], this._headIndex = 0, this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._numFragments = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = 0;
			}
			_write(e, t, n) {
				this._errored || this._opcode === 8 && this._state === 0 ? n() : this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks ? n(this.createError(RangeError, "Too many buffered chunks", !1, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS")) : (this._bufferedBytes += e.length, this._buffers.push(e), this.startLoop(n));
			}
			consume(e) {
				this._bufferedBytes -= e;
				let t = this._buffers[this._headIndex], n;
				if (e === t.length) {
					if (this._headIndex++, !this._fin && !this._compressed && this._state === 4 && t.length !== t.buffer.byteLength) {
						let n = Buffer.allocUnsafeSlow(e);
						return n.set(t), n;
					}
					return t;
				}
				if (e < t.length) {
					if (this._buffers[this._headIndex] = new m(t.buffer, t.byteOffset + e, t.length - e), !this._fin && !this._compressed && this._state === 4) {
						let n = Buffer.allocUnsafeSlow(e);
						return n.set(new Uint8Array(t.buffer, t.byteOffset, e)), n;
					}
					return new m(t.buffer, t.byteOffset, e);
				}
				n = !this._fin && !this._compressed && this._state === 4 ? Buffer.allocUnsafeSlow(e) : Buffer.allocUnsafe(e);
				do {
					let t = this._buffers[this._headIndex], r = n.length - e;
					e >= t.length ? (n.set(t, r), this._headIndex++) : (n.set(new Uint8Array(t.buffer, t.byteOffset, e), r), this._buffers[this._headIndex] = new m(t.buffer, t.byteOffset + e, t.length - e)), e -= t.length;
				} while (e > 0);
				return n;
			}
			flushConsumedBuffers() {
				this._headIndex !== 0 && (this._buffers.splice(0, this._headIndex), this._headIndex = 0);
			}
			startLoop(e) {
				this._loop = !0;
				do
					switch (this._state) {
						case 0:
							this.getInfo(e);
							break;
						case 1:
							this.getPayloadLength16(e);
							break;
						case 2:
							this.getPayloadLength64(e);
							break;
						case 3:
							this.getMask();
							break;
						case 4:
							this.getData(e);
							break;
						case 5:
						case 6:
							this.flushConsumedBuffers(), this._loop = !1;
							return;
					}
				while (this._loop);
				this.flushConsumedBuffers(), this._errored || e();
			}
			getInfo(e) {
				if (this._bufferedBytes < 2) {
					this._loop = !1;
					return;
				}
				let t = this._buffers[this._headIndex];
				if (t.length > 2 ? (this._bufferedBytes -= 2, this._buffers[this._headIndex] = new m(t.buffer, t.byteOffset + 2, t.length - 2)) : t = this.consume(2), t[0] & 48) {
					e(this.createError(RangeError, "RSV2 and RSV3 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_2_3"));
					return;
				}
				let n = (t[0] & 64) == 64;
				if (n && !this._extensions[i.extensionName]) e(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
				else {
					if (this._fin = (t[0] & 128) == 128, this._opcode = t[0] & 15, this._payloadLength = t[1] & 127, this._opcode === 0) {
						if (n) {
							e(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
							return;
						}
						if (!this._fragmented) {
							e(this.createError(RangeError, "invalid opcode 0", !0, 1002, "WS_ERR_INVALID_OPCODE"));
							return;
						}
						this._opcode = this._fragmented;
					} else if (this._opcode === 1 || this._opcode === 2) {
						if (this._fragmented) {
							e(this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE"));
							return;
						}
						this._compressed = n;
					} else if (this._opcode > 7 && this._opcode < 11) {
						if (!this._fin) {
							e(this.createError(RangeError, "FIN must be set", !0, 1002, "WS_ERR_EXPECTED_FIN"));
							return;
						}
						if (n) {
							e(this.createError(RangeError, "RSV1 must be clear", !0, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
							return;
						}
						if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
							e(this.createError(RangeError, `invalid payload length ${this._payloadLength}`, !0, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"));
							return;
						}
					} else {
						e(this.createError(RangeError, `invalid opcode ${this._opcode}`, !0, 1002, "WS_ERR_INVALID_OPCODE"));
						return;
					}
					if (!this._fin && !this._fragmented && (this._fragmented = this._opcode), this._masked = (t[1] & 128) == 128, this._isServer) {
						if (!this._masked) {
							e(this.createError(RangeError, "MASK must be set", !0, 1002, "WS_ERR_EXPECTED_MASK"));
							return;
						}
					} else if (this._masked) {
						e(this.createError(RangeError, "MASK must be clear", !0, 1002, "WS_ERR_UNEXPECTED_MASK"));
						return;
					}
					this._payloadLength === 126 ? this._state = 1 : this._payloadLength === 127 ? this._state = 2 : this.haveLength(e);
				}
			}
			getPayloadLength16(e) {
				this._bufferedBytes < 2 ? this._loop = !1 : (this._payloadLength = this.consume(2).readUInt16BE(0), this.haveLength(e));
			}
			getPayloadLength64(e) {
				if (this._bufferedBytes < 8) {
					this._loop = !1;
					return;
				}
				let t = this.consume(8), n = t.readUInt32BE(0);
				n > 2 ** 21 - 1 ? e(this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", !1, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH")) : (this._payloadLength = n * 2 ** 32 + t.readUInt32BE(4), this.haveLength(e));
			}
			haveLength(e) {
				this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) ? e(this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH")) : this._state = this._masked ? 3 : 4;
			}
			getMask() {
				this._bufferedBytes < 4 ? this._loop = !1 : (this._mask = this.consume(4), this._state = 4);
			}
			getData(e) {
				let t = o;
				if (this._payloadLength) {
					if (this._bufferedBytes < this._payloadLength) {
						this._loop = !1;
						return;
					}
					t = this.consume(this._payloadLength), this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0 && d(t, this._mask);
				}
				this._mask = void 0, this._opcode > 7 ? this.controlMessage(t, e) : this._maxFragments > 0 && ++this._numFragments > this._maxFragments ? e(this.createError(RangeError, "Too many message fragments", !1, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS")) : this._compressed ? (this._state = 5, this.decompress(t, e)) : (t.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(t)), this.dataMessage(e));
			}
			decompress(e, t) {
				this._extensions[i.extensionName].decompress(e, this._fin, (e, n) => {
					if (e) return t(e);
					if (n.length) {
						if (this._messageLength += n.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
							t(this.createError(RangeError, "Max payload size exceeded", !1, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
							return;
						}
						this._fragments.push(n);
					}
					this.dataMessage(t), this._state === 0 && this.startLoop(t);
				});
			}
			dataMessage(e) {
				if (!this._fin) {
					this._state = 0;
					return;
				}
				let t = this._messageLength, n = this._fragments;
				if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._numFragments = 0, this._fragments = [], this._opcode === 2) {
					let r;
					r = this._binaryType === "nodebuffer" ? l(n, t) : this._binaryType === "arraybuffer" ? u(l(n, t)) : this._binaryType === "blob" ? new Blob(n) : n, this._allowSynchronousEvents ? (this.emit("message", r, !0), this._state = 0) : (this._state = 6, setImmediate(() => {
						this.emit("message", r, !0), this._state = 0, this.startLoop(e);
					}));
				} else {
					let r = l(n, t);
					if (!this._skipUTF8Validation && !p(r)) {
						e(this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8"));
						return;
					}
					this._state === 5 || this._allowSynchronousEvents ? (this.emit("message", r, !1), this._state = 0) : (this._state = 6, setImmediate(() => {
						this.emit("message", r, !1), this._state = 0, this.startLoop(e);
					}));
				}
			}
			controlMessage(e, t) {
				if (this._opcode === 8) {
					if (e.length === 0) this._loop = !1, this.emit("conclude", 1005, o), this.end();
					else {
						let n = e.readUInt16BE(0);
						if (!f(n)) {
							t(this.createError(RangeError, `invalid status code ${n}`, !0, 1002, "WS_ERR_INVALID_CLOSE_CODE"));
							return;
						}
						let r = new m(e.buffer, e.byteOffset + 2, e.length - 2);
						if (!this._skipUTF8Validation && !p(r)) {
							t(this.createError(Error, "invalid UTF-8 sequence", !0, 1007, "WS_ERR_INVALID_UTF8"));
							return;
						}
						this._loop = !1, this.emit("conclude", n, r), this.end();
					}
					this._state = 0;
				} else this._allowSynchronousEvents ? (this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = 0) : (this._state = 6, setImmediate(() => {
					this.emit(this._opcode === 9 ? "ping" : "pong", e), this._state = 0, this.startLoop(t);
				}));
			}
			createError(e, t, n, r, i) {
				this._loop = !1, this._errored = !0;
				let a = new e(n ? `Invalid WebSocket frame: ${t}` : t);
				return Error.captureStackTrace(a, this.createError), a.code = i, a[s] = r, a;
			}
		}
		n.exports = h;
	}), si = h(function(e, n) {
		var { Duplex: r } = t("stream"), { randomFillSync: i } = t("crypto"), { types: { isUint8Array: a } } = t("util"), o = I(), { EMPTY_BUFFER: s, kWebSocket: c, NOOP: l } = F(), { isBlob: u, isValidStatusCode: d } = L(), { mask: f, toBuffer: p } = ii(), m = Symbol("kByteLength"), h = Buffer.alloc(4), g, _ = 8192, v = 0, y = 1, b = 2;
		class x {
			constructor(e, t, n) {
				this._extensions = t || {}, n && (this._generateMask = n, this._maskBuffer = Buffer.alloc(4)), this._socket = e, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._queue = [], this._state = v, this.onerror = l, this[c] = void 0;
			}
			static frame(e, t) {
				let n, r = !1, a = 2, o = !1, s;
				t.mask && (n = t.maskBuffer || h, t.generateMask ? t.generateMask(n) : (_ === 8192 && (g === void 0 && (g = Buffer.alloc(8192)), i(g, 0, 8192), _ = 0), n[0] = g[_++], n[1] = g[_++], n[2] = g[_++], n[3] = g[_++]), o = (n[0] | n[1] | n[2] | n[3]) === 0, a = 6), typeof e == "string" ? (!t.mask || o) && t[m] !== void 0 ? s = t[m] : (e = Buffer.from(e), s = e.length) : (s = e.length, r = t.mask && t.readOnly && !o);
				let c = s;
				s >= 65536 ? (a += 8, c = 127) : s > 125 && (a += 2, c = 126);
				let l = Buffer.allocUnsafe(r ? s + a : a);
				return l[0] = t.fin ? t.opcode | 128 : t.opcode, t.rsv1 && (l[0] |= 64), l[1] = c, c === 126 ? l.writeUInt16BE(s, 2) : c === 127 && (l[2] = l[3] = 0, l.writeUIntBE(s, 4, 6)), t.mask ? (l[1] |= 128, l[a - 4] = n[0], l[a - 3] = n[1], l[a - 2] = n[2], l[a - 1] = n[3], s ? o ? [l, e] : r ? (f(e, n, l, a, s), [l]) : (f(e, n, e, 0, s), [l, e]) : [l]) : s ? [l, e] : [l];
			}
			close(e, t, n, r) {
				let i;
				if (e === void 0) i = s;
				else if (typeof e != "number" || !d(e)) throw TypeError("First argument must be a valid error code number");
				else if (t === void 0 || !t.length) (i = Buffer.allocUnsafe(2)).writeUInt16BE(e, 0);
				else {
					let n = Buffer.byteLength(t);
					if (n > 123) throw RangeError("The message must not be greater than 123 bytes");
					if ((i = Buffer.allocUnsafe(2 + n)).writeUInt16BE(e, 0), typeof t == "string") i.write(t, 2);
					else if (a(t)) i.set(t, 2);
					else throw TypeError("Second argument must be a string or a Uint8Array");
				}
				let o = {
					[m]: i.length,
					fin: !0,
					generateMask: this._generateMask,
					mask: n,
					maskBuffer: this._maskBuffer,
					opcode: 8,
					readOnly: !1,
					rsv1: !1
				};
				this._state === v ? this.sendFrame(x.frame(i, o), r) : this.enqueue([
					this.dispatch,
					i,
					!1,
					o,
					r
				]);
			}
			ping(e, t, n) {
				let r, i;
				if (typeof e == "string" ? (r = Buffer.byteLength(e), i = !1) : u(e) ? (r = e.size, i = !1) : (e = p(e), r = e.length, i = p.readOnly), r > 125) throw RangeError("The data size must not be greater than 125 bytes");
				let a = {
					[m]: r,
					fin: !0,
					generateMask: this._generateMask,
					mask: t,
					maskBuffer: this._maskBuffer,
					opcode: 9,
					readOnly: i,
					rsv1: !1
				};
				u(e) ? this._state === v ? this.getBlobData(e, !1, a, n) : this.enqueue([
					this.getBlobData,
					e,
					!1,
					a,
					n
				]) : this._state === v ? this.sendFrame(x.frame(e, a), n) : this.enqueue([
					this.dispatch,
					e,
					!1,
					a,
					n
				]);
			}
			pong(e, t, n) {
				let r, i;
				if (typeof e == "string" ? (r = Buffer.byteLength(e), i = !1) : u(e) ? (r = e.size, i = !1) : (e = p(e), r = e.length, i = p.readOnly), r > 125) throw RangeError("The data size must not be greater than 125 bytes");
				let a = {
					[m]: r,
					fin: !0,
					generateMask: this._generateMask,
					mask: t,
					maskBuffer: this._maskBuffer,
					opcode: 10,
					readOnly: i,
					rsv1: !1
				};
				u(e) ? this._state === v ? this.getBlobData(e, !1, a, n) : this.enqueue([
					this.getBlobData,
					e,
					!1,
					a,
					n
				]) : this._state === v ? this.sendFrame(x.frame(e, a), n) : this.enqueue([
					this.dispatch,
					e,
					!1,
					a,
					n
				]);
			}
			send(e, t, n) {
				let r = this._extensions[o.extensionName], i = t.binary ? 2 : 1, a = t.compress, s, c;
				typeof e == "string" ? (s = Buffer.byteLength(e), c = !1) : u(e) ? (s = e.size, c = !1) : (e = p(e), s = e.length, c = p.readOnly), this._firstFragment ? (this._firstFragment = !1, a && r && r.params[r._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (a = s >= r._threshold), this._compress = a) : (a = !1, i = 0), t.fin && (this._firstFragment = !0);
				let l = {
					[m]: s,
					fin: t.fin,
					generateMask: this._generateMask,
					mask: t.mask,
					maskBuffer: this._maskBuffer,
					opcode: i,
					readOnly: c,
					rsv1: a
				};
				u(e) ? this._state === v ? this.getBlobData(e, this._compress, l, n) : this.enqueue([
					this.getBlobData,
					e,
					this._compress,
					l,
					n
				]) : this._state === v ? this.dispatch(e, this._compress, l, n) : this.enqueue([
					this.dispatch,
					e,
					this._compress,
					l,
					n
				]);
			}
			getBlobData(e, t, n, r) {
				this._bufferedBytes += n[m], this._state = b, e.arrayBuffer().then((e) => {
					if (this._socket.destroyed) {
						let e = Error("The socket was closed while the blob was being read");
						process.nextTick(S, this, e, r);
						return;
					}
					this._bufferedBytes -= n[m];
					let i = p(e);
					t ? this.dispatch(i, t, n, r) : (this._state = v, this.sendFrame(x.frame(i, n), r), this.dequeue());
				}).catch((e) => {
					process.nextTick(C, this, e, r);
				});
			}
			dispatch(e, t, n, r) {
				if (!t) {
					this.sendFrame(x.frame(e, n), r);
					return;
				}
				let i = this._extensions[o.extensionName];
				this._bufferedBytes += n[m], this._state = y, i.compress(e, n.fin, (e, t) => {
					if (this._socket.destroyed) {
						let e = Error("The socket was closed while data was being compressed");
						S(this, e, r);
					} else this._bufferedBytes -= n[m], this._state = v, n.readOnly = !1, this.sendFrame(x.frame(t, n), r), this.dequeue();
				});
			}
			dequeue() {
				for (; this._state === v && this._queue.length;) {
					let e = this._queue.shift();
					this._bufferedBytes -= e[3][m], Reflect.apply(e[0], this, e.slice(1));
				}
			}
			enqueue(e) {
				this._bufferedBytes += e[3][m], this._queue.push(e);
			}
			sendFrame(e, t) {
				e.length === 2 ? (this._socket.cork(), this._socket.write(e[0]), this._socket.write(e[1], t), this._socket.uncork()) : this._socket.write(e[0], t);
			}
		}
		n.exports = x;
		function S(e, t, n) {
			typeof n == "function" && n(t);
			for (let n = 0; n < e._queue.length; n++) {
				let r = e._queue[n], i = r[r.length - 1];
				typeof i == "function" && i(t);
			}
		}
		function C(e, t, n) {
			S(e, t, n), e.onerror(t);
		}
	}), ci = h(function(e, t) {
		var { kForOnEventAttribute: n, kListener: r } = F(), i = Symbol("kCode"), a = Symbol("kData"), o = Symbol("kError"), s = Symbol("kMessage"), c = Symbol("kReason"), l = Symbol("kTarget"), u = Symbol("kType"), d = Symbol("kWasClean");
		class f {
			constructor(e) {
				this[l] = null, this[u] = e;
			}
			get target() {
				return this[l];
			}
			get type() {
				return this[u];
			}
		}
		Object.defineProperty(f.prototype, "target", { enumerable: !0 }), Object.defineProperty(f.prototype, "type", { enumerable: !0 });
		class p extends f {
			constructor(e, t = {}) {
				super(e), this[i] = t.code === void 0 ? 0 : t.code, this[c] = t.reason === void 0 ? "" : t.reason, this[d] = t.wasClean !== void 0 && t.wasClean;
			}
			get code() {
				return this[i];
			}
			get reason() {
				return this[c];
			}
			get wasClean() {
				return this[d];
			}
		}
		Object.defineProperty(p.prototype, "code", { enumerable: !0 }), Object.defineProperty(p.prototype, "reason", { enumerable: !0 }), Object.defineProperty(p.prototype, "wasClean", { enumerable: !0 });
		class m extends f {
			constructor(e, t = {}) {
				super(e), this[o] = t.error === void 0 ? null : t.error, this[s] = t.message === void 0 ? "" : t.message;
			}
			get error() {
				return this[o];
			}
			get message() {
				return this[s];
			}
		}
		Object.defineProperty(m.prototype, "error", { enumerable: !0 }), Object.defineProperty(m.prototype, "message", { enumerable: !0 });
		class h extends f {
			constructor(e, t = {}) {
				super(e), this[a] = t.data === void 0 ? null : t.data;
			}
			get data() {
				return this[a];
			}
		}
		Object.defineProperty(h.prototype, "data", { enumerable: !0 }), t.exports = {
			CloseEvent: p,
			ErrorEvent: m,
			Event: f,
			EventTarget: {
				addEventListener(e, t, i = {}) {
					for (let a of this.listeners(e)) if (!i[n] && a[r] === t && !a[n]) return;
					let a;
					if (e === "message") a = function(e, n) {
						let r = new h("message", { data: n ? e : e.toString() });
						r[l] = this, g(t, this, r);
					};
					else if (e === "close") a = function(e, n) {
						let r = new p("close", {
							code: e,
							reason: n.toString(),
							wasClean: this._closeFrameReceived && this._closeFrameSent
						});
						r[l] = this, g(t, this, r);
					};
					else if (e === "error") a = function(e) {
						let n = new m("error", {
							error: e,
							message: e.message
						});
						n[l] = this, g(t, this, n);
					};
					else if (e === "open") a = function() {
						let e = new f("open");
						e[l] = this, g(t, this, e);
					};
					else return;
					a[n] = !!i[n], a[r] = t, i.once ? this.once(e, a) : this.on(e, a);
				},
				removeEventListener(e, t) {
					for (let i of this.listeners(e)) if (i[r] === t && !i[n]) {
						this.removeListener(e, i);
						break;
					}
				}
			},
			MessageEvent: h
		};
		function g(e, t, n) {
			typeof e == "object" && e.handleEvent ? e.handleEvent.call(e, n) : e.call(t, n);
		}
	}), li = h(function(e, t) {
		var { tokenChars: n } = L();
		function r(e, t, n) {
			e[t] === void 0 ? e[t] = [n] : e[t].push(n);
		}
		t.exports = {
			format: function(e) {
				return Object.keys(e).map((t) => {
					let n = e[t];
					return Array.isArray(n) || (n = [n]), n.map((e) => [t].concat(Object.keys(e).map((t) => {
						let n = e[t];
						return Array.isArray(n) || (n = [n]), n.map((e) => e === !0 ? t : `${t}=${e}`).join("; ");
					})).join("; ")).join(", ");
				}).join(", ");
			},
			parse: function(e) {
				let t = Object.create(null), i = Object.create(null), a = !1, o = !1, s = !1, c, l, u = -1, d = -1, f = -1, p = 0;
				for (; p < e.length; p++) if (d = e.charCodeAt(p), c === void 0) {
					if (f === -1 && n[d] === 1) u === -1 && (u = p);
					else if (p !== 0 && (d === 32 || d === 9)) f === -1 && u !== -1 && (f = p);
					else if (d === 59 || d === 44) {
						if (u === -1) throw SyntaxError(`Unexpected character at index ${p}`);
						f === -1 && (f = p);
						let n = e.slice(u, f);
						d === 44 ? (r(t, n, i), i = Object.create(null)) : c = n, u = f = -1;
					} else throw SyntaxError(`Unexpected character at index ${p}`);
				} else if (l === void 0) {
					if (f === -1 && n[d] === 1) u === -1 && (u = p);
					else if (d === 32 || d === 9) f === -1 && u !== -1 && (f = p);
					else if (d === 59 || d === 44) {
						if (u === -1) throw SyntaxError(`Unexpected character at index ${p}`);
						f === -1 && (f = p), r(i, e.slice(u, f), !0), d === 44 && (r(t, c, i), i = Object.create(null), c = void 0), u = f = -1;
					} else if (d === 61 && u !== -1 && f === -1) l = e.slice(u, p), u = f = -1;
					else throw SyntaxError(`Unexpected character at index ${p}`);
				} else if (o) {
					if (n[d] !== 1) throw SyntaxError(`Unexpected character at index ${p}`);
					u === -1 ? u = p : a ||= !0, o = !1;
				} else if (s) {
					if (n[d] === 1) u === -1 && (u = p);
					else if (d === 34 && u !== -1) s = !1, f = p;
					else if (d === 92) o = !0;
					else throw SyntaxError(`Unexpected character at index ${p}`);
				} else if (d === 34 && e.charCodeAt(p - 1) === 61) s = !0;
				else if (f === -1 && n[d] === 1) u === -1 && (u = p);
				else if (u !== -1 && (d === 32 || d === 9)) f === -1 && (f = p);
				else if (d === 59 || d === 44) {
					if (u === -1) throw SyntaxError(`Unexpected character at index ${p}`);
					f === -1 && (f = p);
					let n = e.slice(u, f);
					a &&= (n = n.replace(/\\/g, ""), !1), r(i, l, n), d === 44 && (r(t, c, i), i = Object.create(null), c = void 0), l = void 0, u = f = -1;
				} else throw SyntaxError(`Unexpected character at index ${p}`);
				if (u === -1 || s || d === 32 || d === 9) throw SyntaxError("Unexpected end of input");
				f === -1 && (f = p);
				let m = e.slice(u, f);
				return c === void 0 ? r(t, m, i) : (l === void 0 ? r(i, m, !0) : a ? r(i, l, m.replace(/\\/g, "")) : r(i, l, m), r(t, c, i)), t;
			}
		};
	}), ui = h(function(e, n) {
		var r = t("events"), i = t("https"), a = t("http"), o = t("net"), s = t("querystring"), c = t("tls"), { randomBytes: l, createHash: u } = t("crypto"), { Duplex: d, Readable: f } = t("stream"), { URL: p } = t("url"), m = I(), h = oi(), g = si(), { isBlob: _ } = L(), { BINARY_TYPES: v, CLOSE_TIMEOUT: y, EMPTY_BUFFER: b, GUID: x, kForOnEventAttribute: S, kListener: C, kStatusCode: w, kWebSocket: T, NOOP: ee } = F(), { EventTarget: { addEventListener: te, removeEventListener: ne } } = ci(), { format: E, parse: re } = li(), { toBuffer: ie } = ii(), D = Symbol("kAborted"), ae = [8, 13], O = [
			"CONNECTING",
			"OPEN",
			"CLOSING",
			"CLOSED"
		], oe = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
		class k extends r {
			constructor(e, t, n) {
				super(), this._binaryType = v[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = b, this._closeTimer = null, this._errorEmitted = !1, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = k.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, e === null ? this._isServer = !0 : (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, t === void 0 ? t = !n || n.protocols === void 0 ? [] : Array.isArray(n.protocols) ? n.protocols : [n.protocols] : Array.isArray(t) || (t = typeof t == "object" && t ? (n = t).protocols === void 0 ? [] : Array.isArray(n.protocols) ? n.protocols : [n.protocols] : [t]), n = se(this, e, t, n)), n.autoPong && (this._autoPong = !0, this._autoPongComplete = () => it(this), this._pendingAutoPongs = 0, this._maxPendingAutoPongs = n.maxPendingAutoPongs | 0), this._closeTimeout = n.closeTimeout;
			}
			get binaryType() {
				return this._binaryType;
			}
			set binaryType(e) {
				v.includes(e) && (this._binaryType = e, this._receiver && (this._receiver._binaryType = e));
			}
			get bufferedAmount() {
				return this._socket ? this._socket._writableState.length + this._sender._bufferedBytes : this._bufferedAmount;
			}
			get extensions() {
				return Object.keys(this._extensions).join();
			}
			get isPaused() {
				return this._paused;
			}
			get onclose() {
				return null;
			}
			get onerror() {
				return null;
			}
			get onopen() {
				return null;
			}
			get onmessage() {
				return null;
			}
			get protocol() {
				return this._protocol;
			}
			get readyState() {
				return this._readyState;
			}
			get url() {
				return this._url;
			}
			setSocket(e, t, n) {
				let r = new h({
					allowSynchronousEvents: n.allowSynchronousEvents,
					binaryType: this.binaryType,
					extensions: this._extensions,
					isServer: this._isServer,
					maxBufferedChunks: n.maxBufferedChunks,
					maxFragments: n.maxFragments,
					maxPayload: n.maxPayload,
					skipUTF8Validation: n.skipUTF8Validation
				}), i = new g(e, this._extensions, n.generateMask);
				this._receiver = r, this._sender = i, this._socket = e, r[T] = this, i[T] = this, e[T] = this, r.on("conclude", ue), r.on("drain", de), r.on("error", et), r.on("message", nt), r.on("ping", rt), r.on("pong", at), i.onerror = st, e.setTimeout && e.setTimeout(0), e.setNoDelay && e.setNoDelay(), t.length > 0 && e.unshift(t), e.on("close", lt), e.on("data", N), e.on("end", ut), e.on("error", P), this._readyState = k.OPEN, this.emit("open");
			}
			emitClose() {
				this._socket ? (this._extensions[m.extensionName] && this._extensions[m.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = k.CLOSED, this.emit("close", this._closeCode, this._closeMessage)) : (this._readyState = k.CLOSED, this.emit("close", this._closeCode, this._closeMessage));
			}
			close(e, t) {
				this.readyState !== k.CLOSED && (this.readyState === k.CONNECTING ? j(this, this._req, "WebSocket was closed before the connection was established") : this.readyState === k.CLOSING ? this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end() : (this._sender.close(e, t, !this._isServer, (e) => {
					e || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
				}), this._readyState = k.CLOSING, ct(this)));
			}
			pause() {
				this.readyState !== k.CONNECTING && this.readyState !== k.CLOSED && (this._paused = !0, this._socket.pause());
			}
			ping(e, t, n) {
				if (this.readyState === k.CONNECTING) throw Error("WebSocket is not open: readyState 0 (CONNECTING)");
				typeof e == "function" ? (n = e, e = t = void 0) : typeof t == "function" && (n = t, t = void 0), typeof e == "number" && (e = e.toString()), this.readyState === k.OPEN ? (t === void 0 && (t = !this._isServer), this._sender.ping(e || b, t, n)) : M(this, e, n);
			}
			pong(e, t, n) {
				if (this.readyState === k.CONNECTING) throw Error("WebSocket is not open: readyState 0 (CONNECTING)");
				typeof e == "function" ? (n = e, e = t = void 0) : typeof t == "function" && (n = t, t = void 0), typeof e == "number" && (e = e.toString()), this.readyState === k.OPEN ? (t === void 0 && (t = !this._isServer), this._sender.pong(e || b, t, n)) : M(this, e, n);
			}
			resume() {
				this.readyState !== k.CONNECTING && this.readyState !== k.CLOSED && (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
			}
			send(e, t, n) {
				if (this.readyState === k.CONNECTING) throw Error("WebSocket is not open: readyState 0 (CONNECTING)");
				if (typeof t == "function" && (n = t, t = {}), typeof e == "number" && (e = e.toString()), this.readyState !== k.OPEN) {
					M(this, e, n);
					return;
				}
				let r = {
					binary: typeof e != "string",
					mask: !this._isServer,
					compress: !0,
					fin: !0,
					...t
				};
				this._extensions[m.extensionName] || (r.compress = !1), this._sender.send(e || b, r, n);
			}
			terminate() {
				this.readyState !== k.CLOSED && (this.readyState === k.CONNECTING ? j(this, this._req, "WebSocket was closed before the connection was established") : this._socket && (this._readyState = k.CLOSING, this._socket.destroy()));
			}
		}
		Object.defineProperty(k, "CONNECTING", {
			enumerable: !0,
			value: O.indexOf("CONNECTING")
		}), Object.defineProperty(k.prototype, "CONNECTING", {
			enumerable: !0,
			value: O.indexOf("CONNECTING")
		}), Object.defineProperty(k, "OPEN", {
			enumerable: !0,
			value: O.indexOf("OPEN")
		}), Object.defineProperty(k.prototype, "OPEN", {
			enumerable: !0,
			value: O.indexOf("OPEN")
		}), Object.defineProperty(k, "CLOSING", {
			enumerable: !0,
			value: O.indexOf("CLOSING")
		}), Object.defineProperty(k.prototype, "CLOSING", {
			enumerable: !0,
			value: O.indexOf("CLOSING")
		}), Object.defineProperty(k, "CLOSED", {
			enumerable: !0,
			value: O.indexOf("CLOSED")
		}), Object.defineProperty(k.prototype, "CLOSED", {
			enumerable: !0,
			value: O.indexOf("CLOSED")
		}), [
			"binaryType",
			"bufferedAmount",
			"extensions",
			"isPaused",
			"protocol",
			"readyState",
			"url"
		].forEach((e) => {
			Object.defineProperty(k.prototype, e, { enumerable: !0 });
		}), [
			"open",
			"error",
			"close",
			"message"
		].forEach((e) => {
			Object.defineProperty(k.prototype, `on${e}`, {
				enumerable: !0,
				get() {
					for (let t of this.listeners(e)) if (t[S]) return t[C];
					return null;
				},
				set(t) {
					for (let t of this.listeners(e)) if (t[S]) {
						this.removeListener(e, t);
						break;
					}
					typeof t == "function" && this.addEventListener(e, t, { [S]: !0 });
				}
			});
		}), k.prototype.addEventListener = te, k.prototype.removeEventListener = ne, n.exports = k;
		function se(e, t, n, r) {
			let o = {
				allowSynchronousEvents: !0,
				autoPong: !0,
				closeTimeout: y,
				protocolVersion: ae[1],
				maxBufferedChunks: 262144,
				maxFragments: 16384,
				maxPayload: 0x6400000,
				maxPendingAutoPongs: 60,
				skipUTF8Validation: !1,
				perMessageDeflate: !0,
				followRedirects: !1,
				maxRedirects: 10,
				...r,
				socketPath: void 0,
				hostname: void 0,
				protocol: void 0,
				protocols: void 0,
				timeout: void 0,
				method: "GET",
				host: void 0,
				path: void 0,
				port: void 0
			}, c;
			if (!ae.includes(o.protocolVersion)) throw RangeError(`Unsupported protocol version: ${o.protocolVersion} (supported versions: ${ae.join(", ")})`);
			if (t instanceof p) c = t;
			else try {
				c = new p(t);
			} catch {
				throw SyntaxError(`Invalid URL: ${t}`);
			}
			(c.protocol === "http:" || c.protocol === "https:") && (c = new p(c), c.protocol = c.protocol === "http:" ? "ws:" : "wss:"), e._url = c.href;
			let d = c.protocol === "wss:", f = c.protocol === "ws+unix:", h;
			if (c.protocol !== "ws:" && !d && !f ? h = "The URL's protocol must be one of \"ws:\", \"wss:\", \"http:\", \"https:\", or \"ws+unix:\"" : f && !c.pathname ? h = "The URL's pathname is empty" : c.hash && (h = "The URL contains a fragment identifier"), h) {
				let t = SyntaxError(h);
				if (e._redirects === 0) throw t;
				A(e, t);
				return;
			}
			let g = d ? 443 : 80, _ = l(16).toString("base64"), v = d ? i.request : a.request, b = /* @__PURE__ */ new Set(), S;
			if (o.createConnection = o.createConnection || (d ? le : ce), o.defaultPort = o.defaultPort || g, o.port = c.port || g, o.host = c.hostname.startsWith("[") ? c.hostname.slice(1, -1) : c.hostname, o.headers = {
				...o.headers,
				"Sec-WebSocket-Version": o.protocolVersion,
				"Sec-WebSocket-Key": _,
				Connection: "Upgrade",
				Upgrade: "websocket"
			}, o.path = c.pathname + c.search, o.timeout = o.handshakeTimeout, o.perMessageDeflate && (S = new m({
				...o.perMessageDeflate,
				isServer: !1,
				maxPayload: o.maxPayload
			}), o.headers["Sec-WebSocket-Extensions"] = E({ [m.extensionName]: S.offer() })), n.length) {
				for (let e of n) {
					if (typeof e != "string" || !oe.test(e) || b.has(e)) throw SyntaxError("An invalid or duplicated subprotocol was specified");
					b.add(e);
				}
				o.headers["Sec-WebSocket-Protocol"] = n.join(",");
			}
			if (o.origin && (o.protocolVersion < 13 ? o.headers["Sec-WebSocket-Origin"] = o.origin : o.headers.Origin = o.origin), (c.username || c.password) && (o.auth = `${s.unescape(c.username)}:${s.unescape(c.password)}`), f) {
				let e = o.path.indexOf(":");
				e === -1 ? (o.socketPath = o.path, o.path = "") : (o.socketPath = o.path.slice(0, e), o.path = o.path.slice(e + 1));
			}
			let C;
			if (o.followRedirects) {
				if (e._redirects === 0) {
					e._originalIpc = f, e._originalSecure = d, e._originalHostOrSocketPath = f ? o.socketPath : c.host;
					let t = r && r.headers;
					if (r = {
						...r,
						headers: {}
					}, t) for (let [e, n] of Object.entries(t)) r.headers[e.toLowerCase()] = n;
				} else if (e.listenerCount("redirect") === 0) {
					let t = f ? e._originalIpc ? o.socketPath === e._originalHostOrSocketPath : !1 : !e._originalIpc && c.host === e._originalHostOrSocketPath;
					(!t || e._originalSecure && !d) && (delete o.headers.authorization, delete o.headers.cookie, t || delete o.headers.host, o.auth = void 0);
				}
				o.auth && !r.headers.authorization && (r.headers.authorization = "Basic " + Buffer.from(o.auth).toString("base64"));
				try {
					C = e._req = v(o);
				} catch (t) {
					if (e._redirects === 0) throw t;
					A(e, t);
					return;
				}
				e._redirects && e.emit("redirect", e.url, C);
			} else C = e._req = v(o);
			return o.timeout && C.on("timeout", () => {
				j(e, C, "Opening handshake has timed out");
			}), C.on("error", (t) => {
				C === null || C[D] || (C = e._req = null, A(e, t));
			}), C.on("information", (t) => {
				C[D] || j(e, C, `Unexpected server response: ${t.statusCode}`);
			}), C.on("response", (i) => {
				if (C[D]) return;
				let a = i.headers.location, s = i.statusCode;
				if (a && o.followRedirects && s >= 300 && s < 400) {
					if (++e._redirects > o.maxRedirects) {
						j(e, C, "Maximum redirects exceeded");
						return;
					}
					C.abort();
					let i;
					try {
						i = new p(a, t);
					} catch {
						A(e, SyntaxError(`Invalid URL: ${a}`));
						return;
					}
					se(e, i, n, r);
				} else e.emit("unexpected-response", C, i) || j(e, C, `Unexpected server response: ${i.statusCode}`);
			}), C.on("upgrade", (t, n, r) => {
				if (C[D] || (e.emit("upgrade", t), e.readyState !== k.CONNECTING)) return;
				C = e._req = null;
				let i = t.headers.upgrade;
				if (i === void 0 || i.toLowerCase() !== "websocket") {
					j(e, n, "Invalid Upgrade header");
					return;
				}
				let a = u("sha1").update(_ + x).digest("base64");
				if (t.headers["sec-websocket-accept"] !== a) {
					j(e, n, "Invalid Sec-WebSocket-Accept header");
					return;
				}
				let s = t.headers["sec-websocket-protocol"], c;
				if (s === void 0 ? b.size && (c = "Server sent no subprotocol") : b.size ? b.has(s) || (c = "Server sent an invalid subprotocol") : c = "Server sent a subprotocol but none was requested", c) {
					j(e, n, c);
					return;
				}
				s && (e._protocol = s);
				let l = t.headers["sec-websocket-extensions"];
				if (l !== void 0) {
					if (!S) {
						j(e, n, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
						return;
					}
					let t;
					try {
						t = re(l);
					} catch {
						j(e, n, "Invalid Sec-WebSocket-Extensions header");
						return;
					}
					let r = Object.keys(t);
					if (r.length !== 1 || r[0] !== m.extensionName) {
						j(e, n, "Server indicated an extension that was not requested");
						return;
					}
					try {
						S.accept(t[m.extensionName]);
					} catch {
						j(e, n, "Invalid Sec-WebSocket-Extensions header");
						return;
					}
					e._extensions[m.extensionName] = S;
				}
				e.setSocket(n, r, {
					allowSynchronousEvents: o.allowSynchronousEvents,
					generateMask: o.generateMask,
					maxBufferedChunks: o.maxBufferedChunks,
					maxFragments: o.maxFragments,
					maxPayload: o.maxPayload,
					skipUTF8Validation: o.skipUTF8Validation
				});
			}), o.finishRequest ? o.finishRequest(C, e) : C.end(), o;
		}
		function A(e, t) {
			e._readyState = k.CLOSING, e._errorEmitted = !0, e.emit("error", t), e.emitClose();
		}
		function ce(e) {
			return e.path = e.socketPath, o.connect(e);
		}
		function le(e) {
			return e.path = void 0, !e.servername && e.servername !== "" && (e.servername = o.isIP(e.host) ? "" : e.host), c.connect(e);
		}
		function j(e, t, n) {
			e._readyState = k.CLOSING;
			let r = Error(n);
			Error.captureStackTrace(r, j), t.setHeader ? (t[D] = !0, t.abort(), t.socket && !t.socket.destroyed && t.socket.destroy(), process.nextTick(A, e, r)) : (t.destroy(r), t.once("error", e.emit.bind(e, "error")), t.once("close", e.emitClose.bind(e)));
		}
		function M(e, t, n) {
			if (t) {
				let n = _(t) ? t.size : ie(t).length;
				e._socket ? e._sender._bufferedBytes += n : e._bufferedAmount += n;
			}
			if (n) {
				let t = Error(`WebSocket is not open: readyState ${e.readyState} (${O[e.readyState]})`);
				process.nextTick(n, t);
			}
		}
		function ue(e, t) {
			let n = this[T];
			n._closeFrameReceived = !0, n._closeCode = e, t.length === 0 ? n._closeMessage = b : (n._closeMessage = Buffer.allocUnsafeSlow(t.length), n._closeMessage.set(t)), n._socket[T] !== void 0 && (n._socket.removeListener("data", N), process.nextTick(ot, n._socket), e === 1005 ? n.close() : n.close(e, t));
		}
		function de() {
			let e = this[T];
			e.isPaused || e._socket.resume();
		}
		function et(e) {
			let t = this[T];
			t._socket[T] !== void 0 && (t._socket.removeListener("data", N), process.nextTick(ot, t._socket), t.close(e[w])), t._errorEmitted || (t._errorEmitted = !0, t.emit("error", e));
		}
		function tt() {
			this[T].emitClose();
		}
		function nt(e, t) {
			this[T].emit("message", e, t);
		}
		function rt(e) {
			let t = this[T];
			t._autoPong && t.readyState === k.OPEN && (t._maxPendingAutoPongs > 0 && t._pendingAutoPongs >= t._maxPendingAutoPongs ? t.terminate() : (t._pendingAutoPongs++, t.pong(e, !this._isServer, t._autoPongComplete))), t.emit("ping", e);
		}
		function it(e) {
			e._pendingAutoPongs--;
		}
		function at(e) {
			this[T].emit("pong", e);
		}
		function ot(e) {
			e.resume();
		}
		function st(e) {
			let t = this[T];
			t.readyState !== k.CLOSED && (t.readyState === k.OPEN && (t._readyState = k.CLOSING, ct(t)), this._socket.end(), t._errorEmitted || (t._errorEmitted = !0, t.emit("error", e)));
		}
		function ct(e) {
			e._closeTimer = setTimeout(e._socket.destroy.bind(e._socket), e._closeTimeout);
		}
		function lt() {
			let e = this[T];
			if (this.removeListener("close", lt), this.removeListener("data", N), this.removeListener("end", ut), e._readyState = k.CLOSING, !this._readableState.endEmitted && !e._closeFrameReceived && !e._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
				let t = this.read(this._readableState.length);
				e._receiver.write(t);
			}
			e._receiver.end(), this[T] = void 0, clearTimeout(e._closeTimer), e._receiver._writableState.finished || e._receiver._writableState.errorEmitted ? e.emitClose() : (e._receiver.on("error", tt), e._receiver.on("finish", tt));
		}
		function N(e) {
			this[T]._receiver.write(e) || this.pause();
		}
		function ut() {
			let e = this[T];
			e._readyState = k.CLOSING, e._receiver.end(), this.end();
		}
		function P() {
			let e = this[T];
			this.removeListener("error", P), this.on("error", ee), e && (e._readyState = k.CLOSING, this.destroy());
		}
	}), di = h(function(e, n) {
		ui();
		var { Duplex: r } = t("stream");
		function i(e) {
			e.emit("close");
		}
		function a() {
			!this.destroyed && this._writableState.finished && this.destroy();
		}
		function o(e) {
			this.removeListener("error", o), this.destroy(), this.listenerCount("error") === 0 && this.emit("error", e);
		}
		n.exports = function(e, t) {
			let n = !0, s = new r({
				...t,
				autoDestroy: !1,
				emitClose: !1,
				objectMode: !1,
				writableObjectMode: !1
			});
			return e.on("message", function(t, n) {
				let r = !n && s._readableState.objectMode ? t.toString() : t;
				s.push(r) || e.pause();
			}), e.once("error", function(e) {
				s.destroyed || (n = !1, s.destroy(e));
			}), e.once("close", function() {
				s.destroyed || s.push(null);
			}), s._destroy = function(t, r) {
				if (e.readyState === e.CLOSED) {
					r(t), process.nextTick(i, s);
					return;
				}
				let a = !1;
				e.once("error", function(e) {
					a = !0, r(e);
				}), e.once("close", function() {
					a || r(t), process.nextTick(i, s);
				}), n && e.terminate();
			}, s._final = function(t) {
				e.readyState === e.CONNECTING ? e.once("open", function() {
					s._final(t);
				}) : e._socket !== null && (e._socket._writableState.finished ? (t(), s._readableState.endEmitted && s.destroy()) : (e._socket.once("finish", function() {
					t();
				}), e.close()));
			}, s._read = function() {
				e.isPaused && e.resume();
			}, s._write = function(t, n, r) {
				e.readyState === e.CONNECTING ? e.once("open", function() {
					s._write(t, n, r);
				}) : e.send(t, r);
			}, s.on("end", a), s.on("error", o), s;
		};
	}), ea = h(function(e, t) {
		var { tokenChars: n } = L();
		t.exports = { parse: function(e) {
			let t = /* @__PURE__ */ new Set(), r = -1, i = -1, a = 0;
			for (; a < e.length; a++) {
				let o = e.charCodeAt(a);
				if (i === -1 && n[o] === 1) r === -1 && (r = a);
				else if (a !== 0 && (o === 32 || o === 9)) i === -1 && r !== -1 && (i = a);
				else if (o === 44) {
					if (r === -1) throw SyntaxError(`Unexpected character at index ${a}`);
					i === -1 && (i = a);
					let n = e.slice(r, i);
					if (t.has(n)) throw SyntaxError(`The "${n}" subprotocol is duplicated`);
					t.add(n), r = i = -1;
				} else throw SyntaxError(`Unexpected character at index ${a}`);
			}
			if (r === -1 || i !== -1) throw SyntaxError("Unexpected end of input");
			let o = e.slice(r, a);
			if (t.has(o)) throw SyntaxError(`The "${o}" subprotocol is duplicated`);
			return t.add(o), t;
		} };
	}), ta = h(function(e, n) {
		var r = t("events"), i = t("http"), { Duplex: a } = t("stream"), { createHash: o } = t("crypto"), s = li(), c = I(), l = ea(), u = ui(), { CLOSE_TIMEOUT: d, GUID: f, kWebSocket: p } = F(), m = /^[+/0-9A-Za-z]{22}==$/;
		class h extends r {
			constructor(e, t) {
				if (super(), (e = {
					allowSynchronousEvents: !0,
					autoPong: !0,
					maxBufferedChunks: 262144,
					maxFragments: 16384,
					maxPayload: 0x6400000,
					maxPendingAutoPongs: 60,
					skipUTF8Validation: !1,
					perMessageDeflate: !1,
					handleProtocols: null,
					clientTracking: !0,
					closeTimeout: d,
					verifyClient: null,
					noServer: !1,
					backlog: null,
					server: null,
					host: null,
					path: null,
					port: null,
					WebSocket: u,
					...e
				}).port == null && !e.server && !e.noServer || e.port != null && (e.server || e.noServer) || e.server && e.noServer) throw TypeError("One and only one of the \"port\", \"server\", or \"noServer\" options must be specified");
				if (e.port == null ? e.server && (this._server = e.server) : (this._server = i.createServer((e, t) => {
					let n = i.STATUS_CODES[426];
					t.writeHead(426, {
						Connection: "Upgrade",
						"Content-Length": n.length,
						"Content-Type": "text/plain",
						Upgrade: "websocket"
					}), t.end(n);
				}), this._server.listen(e.port, e.host, e.backlog, t)), this._server) {
					let e = this.emit.bind(this, "connection");
					this._removeListeners = g(this._server, {
						listening: this.emit.bind(this, "listening"),
						error: this.emit.bind(this, "error"),
						upgrade: (t, n, r) => {
							this.handleUpgrade(t, n, r, e);
						}
					});
				}
				e.perMessageDeflate === !0 && (e.perMessageDeflate = {}), e.clientTracking && (this.clients = /* @__PURE__ */ new Set(), this._shouldEmitClose = !1), this.options = e, this._state = 0;
			}
			address() {
				if (this.options.noServer) throw Error("The server is operating in \"noServer\" mode");
				return this._server ? this._server.address() : null;
			}
			close(e) {
				if (this._state === 2) e && this.once("close", () => {
					e(Error("The server is not running"));
				}), process.nextTick(_, this);
				else if (e && this.once("close", e), this._state !== 1) {
					if (this._state = 1, this.options.noServer || this.options.server) this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients && this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(_, this);
					else {
						let e = this._server;
						this._removeListeners(), this._removeListeners = this._server = null, e.close(() => {
							_(this);
						});
					}
				}
			}
			shouldHandle(e) {
				if (this.options.path) {
					let t = e.url.indexOf("?");
					if ((t === -1 ? e.url : e.url.slice(0, t)) !== this.options.path) return !1;
				}
				return !0;
			}
			handleUpgrade(e, t, n, r) {
				t.on("error", v);
				let i = e.headers["sec-websocket-key"], a = e.headers.upgrade, o = e.headers["sec-websocket-version"];
				if (e.method !== "GET") {
					b(this, e, t, 405, "Invalid HTTP method", { Allow: "GET" });
					return;
				}
				if (a === void 0 || a.toLowerCase() !== "websocket") {
					b(this, e, t, 400, "Invalid Upgrade header");
					return;
				}
				if (i === void 0 || !m.test(i)) {
					b(this, e, t, 400, "Missing or invalid Sec-WebSocket-Key header");
					return;
				}
				if (o !== "13" && o !== "8") {
					b(this, e, t, 400, "Missing or invalid Sec-WebSocket-Version header", { "Sec-WebSocket-Version": "13, 8" });
					return;
				}
				if (!this.shouldHandle(e)) {
					y(t, 400);
					return;
				}
				let u = e.headers["sec-websocket-protocol"], d = /* @__PURE__ */ new Set();
				if (u !== void 0) try {
					d = l.parse(u);
				} catch {
					b(this, e, t, 400, "Invalid Sec-WebSocket-Protocol header");
					return;
				}
				let f = e.headers["sec-websocket-extensions"], p = {};
				if (this.options.perMessageDeflate && f !== void 0) {
					let n = new c({
						...this.options.perMessageDeflate,
						isServer: !0,
						maxPayload: this.options.maxPayload
					});
					try {
						let e = s.parse(f);
						e[c.extensionName] && (n.accept(e[c.extensionName]), p[c.extensionName] = n);
					} catch {
						b(this, e, t, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
						return;
					}
				}
				if (this.options.verifyClient) {
					let a = {
						origin: e.headers[`${o === "8" ? "sec-websocket-origin" : "origin"}`],
						secure: !!(e.socket.authorized || e.socket.encrypted),
						req: e
					};
					if (this.options.verifyClient.length === 2) {
						this.options.verifyClient(a, (a, o, s, c) => {
							if (!a) return y(t, o || 401, s, c);
							this.completeUpgrade(p, i, d, e, t, n, r);
						});
						return;
					}
					if (!this.options.verifyClient(a)) return y(t, 401);
				}
				this.completeUpgrade(p, i, d, e, t, n, r);
			}
			completeUpgrade(e, t, n, r, i, a, l) {
				if (!i.readable || !i.writable) return i.destroy();
				if (i[p]) throw Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
				if (this._state > 0) return y(i, 503);
				let u = [
					"HTTP/1.1 101 Switching Protocols",
					"Upgrade: websocket",
					"Connection: Upgrade",
					`Sec-WebSocket-Accept: ${o("sha1").update(t + f).digest("base64")}`
				], d = new this.options.WebSocket(null, void 0, this.options);
				if (n.size) {
					let e = this.options.handleProtocols ? this.options.handleProtocols(n, r) : n.values().next().value;
					e && (u.push(`Sec-WebSocket-Protocol: ${e}`), d._protocol = e);
				}
				if (e[c.extensionName]) {
					let t = e[c.extensionName].params, n = s.format({ [c.extensionName]: [t] });
					u.push(`Sec-WebSocket-Extensions: ${n}`), d._extensions = e;
				}
				this.emit("headers", u, r), i.write(u.concat("\r\n").join("\r\n")), i.removeListener("error", v), d.setSocket(i, a, {
					allowSynchronousEvents: this.options.allowSynchronousEvents,
					maxBufferedChunks: this.options.maxBufferedChunks,
					maxFragments: this.options.maxFragments,
					maxPayload: this.options.maxPayload,
					skipUTF8Validation: this.options.skipUTF8Validation
				}), this.clients && (this.clients.add(d), d.on("close", () => {
					this.clients.delete(d), this._shouldEmitClose && !this.clients.size && process.nextTick(_, this);
				})), l(d, r);
			}
		}
		n.exports = h;
		function g(e, t) {
			for (let n of Object.keys(t)) e.on(n, t[n]);
			return function() {
				for (let n of Object.keys(t)) e.removeListener(n, t[n]);
			};
		}
		function _(e) {
			e._state = 2, e.emit("close");
		}
		function v() {
			this.destroy();
		}
		function y(e, t, n, r) {
			n ||= i.STATUS_CODES[t], r = {
				Connection: "close",
				"Content-Type": "text/html",
				"Content-Length": Buffer.byteLength(n),
				...r
			}, e.once("finish", e.destroy), e.end(`HTTP/1.1 ${t} ${i.STATUS_CODES[t]}\r
` + Object.keys(r).map((e) => `${e}: ${r[e]}`).join("\r\n") + "\r\n\r\n" + n);
		}
		function b(e, t, n, r, i, a) {
			if (e.listenerCount("wsClientError")) {
				let r = Error(i);
				Error.captureStackTrace(r, b), e.emit("wsClientError", r, n, t);
			} else y(n, r, i, a);
		}
	}), na = {};
	g(na, { setup: () => up }), n.exports = p(na);
	var ra = f(te(), 1), ia = f(t("node:crypto"), 1), aa = f(t("node:https"), 1), oa = {
		production: "q.qq.com",
		test: "test.q.qq.com"
	};
	function sa(e = "production") {
		return oa[e];
	}
	var ca;
	{
		let e = ca ||= {};
		e[e.NONE = 0] = "NONE", e[e.PENDING = 1] = "PENDING", e[e.COMPLETED = 2] = "COMPLETED", e[e.EXPIRED = 3] = "EXPIRED";
	}
	function la(e, t) {
		let n = Buffer.from(t, "base64"), r = Buffer.from(e, "base64"), i = r.subarray(0, 12), a = r.subarray(r.length - 16), o = r.subarray(12, r.length - 16), s = ia.default.createDecipheriv("aes-256-gcm", n, i);
		return s.setAuthTag(a), Buffer.concat([s.update(o), s.final()]).toString("utf8");
	}
	function ua(e, t, n) {
		return new Promise((r, i) => {
			let a = JSON.stringify(t), o = new URL(e), s = aa.default.request({
				hostname: o.hostname,
				path: o.pathname + o.search,
				method: "POST",
				timeout: n,
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
					"Content-Length": Buffer.byteLength(a)
				}
			}, (t) => {
				if (t.statusCode !== 200) {
					t.resume(), i(Error(`HTTP ${t.statusCode} from ${e}`));
					return;
				}
				let n = "";
				t.on("data", (e) => {
					n += e;
				}), t.on("end", () => {
					try {
						r(JSON.parse(n));
					} catch (e) {
						i(e);
					}
				});
			});
			s.on("error", i), s.on("timeout", () => {
				s.destroy(), i(Error(`timeout fetching ${e}`));
			}), s.end(a);
		});
	}
	async function da(e = "production", t = 1e4) {
		let n = `https://${sa(e)}/lite/create_bind_task`, r = ia.default.randomBytes(32).toString("base64"), i = await ua(n, { key: r }, t);
		if (i.retcode !== 0) throw Error(i.msg ?? "create_bind_task failed");
		if (!i.data?.task_id) throw Error("create_bind_task: missing task_id");
		return {
			taskId: i.data.task_id,
			key: r
		};
	}
	async function eo(e, t = "production", n = 1e4) {
		let r = await ua(`https://${sa(t)}/lite/poll_bind_result`, { task_id: e }, n);
		if (r.retcode !== 0) throw Error(r.msg ?? "poll_bind_result failed");
		return {
			status: r.data?.status ?? ca.NONE,
			botAppId: String(r.data?.bot_appid ?? ""),
			botEncryptSecret: r.data?.bot_encrypt_secret ?? "",
			userOpenid: r.data?.user_openid || void 0
		};
	}
	function to(e, t = "") {
		return `https://${sa("production")}/qqbot/openclaw/connect.html?task_id=${encodeURIComponent(e)}&source=${encodeURIComponent(t)}&_wv=2`;
	}
	var no = 2e3;
	function ro(e) {
		return new Promise((t) => {
			ra.default.generate(e, { small: !0 }, (e) => {
				t(e);
			});
		});
	}
	function io(e, t) {
		return new Promise((n, r) => {
			if (t?.aborted) {
				r(new DOMException("Aborted", "AbortError"));
				return;
			}
			let i = setTimeout(n, e);
			t?.addEventListener("abort", () => {
				clearTimeout(i), r(new DOMException("Aborted", "AbortError"));
			}, { once: !0 });
		});
	}
	async function ao(e, t, n) {
		for (; !n?.aborted;) {
			let r;
			try {
				r = await eo(e);
			} catch {
				await io(no, n);
				continue;
			}
			if (r.status === ca.COMPLETED) {
				let e = la(r.botEncryptSecret, t);
				return {
					outcome: "scanned",
					appId: r.botAppId,
					appSecret: e,
					userOpenid: r.userOpenid
				};
			}
			if (r.status === ca.EXPIRED) return { outcome: "expired" };
			await io(no, n);
		}
		throw new DOMException("Aborted", "AbortError");
	}
	function oo(e, t) {
		let n = new AbortController(), r = t?.signal ? AbortSignal.any([n.signal, t.signal]) : n.signal;
		return (async () => {
			let n = t?.displayQrCodeToConsole ?? !0;
			for (;;) {
				if (r.aborted) throw new DOMException("Aborted", "AbortError");
				let i;
				try {
					i = await da();
				} catch (e) {
					throw Error(`获取绑定任务失败: ${e instanceof Error ? e.message : String(e)}`, { cause: e });
				}
				let a = to(i.taskId, t?.source);
				if (n) {
					let e = await ro(a);
					console.log(e), console.log("请使用手机 QQ 扫描上方二维码，完成机器人绑定。\n");
				}
				e.onQrDisplayed?.(a);
				let o = await ao(i.taskId, i.key, r);
				if (o.outcome === "scanned") {
					e.onSuccess([{
						appId: o.appId,
						appSecret: o.appSecret,
						userOpenid: o.userOpenid
					}]);
					return;
				}
				e.onQrExpired?.(), n && console.log("二维码已过期，正在刷新…\n");
			}
		})().catch((t) => {
			t instanceof DOMException && t.name === "AbortError" ? e.onFailure(Error("已取消")) : e.onFailure(t instanceof Error ? t : Error(String(t)));
		}), () => n.abort();
	}
	var so = f(ri(), 1);
	function co(e, t = oo) {
		let n;
		e.ui({
			slot: "settings",
			id: "login",
			title: "QQ 扫码登录",
			position: "before"
		});
		function r() {
			let e = n;
			n = void 0, e?.stop();
		}
		e.dispose(r);
		let i = () => ({
			appId: e.config.appId || "",
			...n?.state,
			id: n?.id
		});
		e.action("login", () => {
			if (n && n.state.phase !== "failed") return i();
			r();
			let a = e.settings.get(e.id).revision, o = new AbortController(), s, c = {
				id: crypto.randomUUID(),
				state: { phase: "loading" },
				generation: 0,
				stop() {
					clearTimeout(d), o.abort(), s?.();
				}
			};
			n = c;
			let l = () => c === n && !e.signal.aborted && !o.signal.aborted, u = (e) => {
				l() && (c.state = {
					phase: "failed",
					error: e
				}, c.stop());
			}, d = setTimeout(() => u("扫码已超时，请刷新二维码"), 3e5);
			try {
				s = t({
					onQrDisplayed(e) {
						if (!l()) return;
						let t = ++c.generation;
						so.default.toDataURL(e, {
							width: 288,
							margin: 4,
							errorCorrectionLevel: "M"
						}).then((e) => {
							l() && t === c.generation && (c.state = {
								phase: "waiting",
								image: e
							});
						}).catch(() => u("无法生成二维码"));
					},
					onQrExpired() {
						l() && (c.generation++, c.state = { phase: "loading" });
					},
					onFailure() {
						u("无法连接 QQ 扫码服务，请重试或手动填写凭据");
					},
					onSuccess(t) {
						if (!l() || c.state.phase === "saving") return;
						let n = t[0];
						if (t.length !== 1 || !n?.appId || !n.appSecret) return u("请只选择一个 QQ 机器人");
						let r = String(n.appId);
						if (!/^\d{1,32}$/.test(r) || !/^[!-~]{1,256}$/.test(n.appSecret)) return u("QQ 返回的凭据格式无效");
						let i = e.get("bound:" + e.config.bot) || e.config.appId;
						if (i && i !== r) return u("该 Bot ID 已绑定其他账号，请先更换 Bot ID");
						c.generation++, c.state = { phase: "saving" }, clearTimeout(d), e.settings.update(e.id, {
							appId: r,
							clientSecret: n.appSecret
						}, a).catch(() => u("保存失败，请重新打开设置后再试"));
					}
				}, {
					displayQrCodeToConsole: !1,
					signal: o.signal
				});
			} catch {
				u("QQ 扫码服务启动失败，请重试");
			}
			return i();
		}), e.action("login-status", () => i()), e.action("cancel-login", (e) => (n && n.id === e?.id && n.state.phase !== "saving" && r(), { ok: !0 }));
	}
	var R;
	{
		let e = R ||= {};
		e[e.IMAGE = 1] = "IMAGE", e[e.VIDEO = 2] = "VIDEO", e[e.VOICE = 3] = "VOICE", e[e.FILE = 4] = "FILE";
	}
	var lo = { REPLACE: "replace" }, uo = {
		GENERATING: 1,
		DONE: 10
	}, es = { MARKDOWN: "markdown" };
	function ts(e) {
		return typeof e == "string" ? e : "";
	}
	function ns(e, t) {
		return e === "c2c" ? `/v2/users/${t}/files` : `/v2/groups/${t}/files`;
	}
	function rs(e) {
		return `/v2/users/${e}/stream_messages`;
	}
	function is() {
		return "/gateway";
	}
	R.IMAGE, R.VIDEO, R.VOICE, R.FILE;
	var z = {
		GUILDS: 1,
		GUILD_MEMBERS: 2,
		PUBLIC_GUILD_MESSAGES: 0x40000000,
		DIRECT_MESSAGE: 4096,
		GROUP_AND_C2C: 33554432,
		INTERACTION: 67108864
	}, as = z.GUILDS | z.GUILD_MEMBERS | z.PUBLIC_GUILD_MESSAGES | z.DIRECT_MESSAGE | z.GROUP_AND_C2C | z.INTERACTION, os = [
		1e3,
		2e3,
		5e3,
		1e4,
		3e4,
		6e4
	], ss = 6e4, cs = 3, ls = 5e3, us = 3e3, ds = 3e4, B = {
		DISPATCH: 0,
		HEARTBEAT: 1,
		IDENTIFY: 2,
		RESUME: 6,
		RECONNECT: 7,
		INVALID_SESSION: 9,
		HELLO: 10,
		HEARTBEAT_ACK: 11
	}, V = {
		NORMAL: 1e3,
		AUTH_FAILED: 4004,
		INVALID_SESSION: 4006,
		SEQ_OUT_OF_RANGE: 4007,
		RATE_LIMITED: 4008,
		SESSION_TIMEOUT: 4009,
		SERVER_ERROR_START: 4900,
		SERVER_ERROR_END: 4913,
		INSUFFICIENT_INTENTS: 4914,
		DISALLOWED_INTENTS: 4915
	}, H = {
		READY: "READY",
		RESUMED: "RESUMED",
		C2C_MESSAGE_CREATE: "C2C_MESSAGE_CREATE",
		AT_MESSAGE_CREATE: "AT_MESSAGE_CREATE",
		DIRECT_MESSAGE_CREATE: "DIRECT_MESSAGE_CREATE",
		GROUP_AT_MESSAGE_CREATE: "GROUP_AT_MESSAGE_CREATE",
		GROUP_MESSAGE_CREATE: "GROUP_MESSAGE_CREATE",
		INTERACTION_CREATE: "INTERACTION_CREATE",
		GUILD_CREATE: "GUILD_CREATE",
		GUILD_UPDATE: "GUILD_UPDATE",
		GUILD_DELETE: "GUILD_DELETE",
		GUILD_MEMBER_ADD: "GUILD_MEMBER_ADD",
		GUILD_MEMBER_UPDATE: "GUILD_MEMBER_UPDATE",
		GUILD_MEMBER_REMOVE: "GUILD_MEMBER_REMOVE",
		CHANNEL_CREATE: "CHANNEL_CREATE",
		CHANNEL_UPDATE: "CHANNEL_UPDATE",
		CHANNEL_DELETE: "CHANNEL_DELETE",
		GROUP_ADD_ROBOT: "GROUP_ADD_ROBOT",
		GROUP_DEL_ROBOT: "GROUP_DEL_ROBOT",
		GROUP_MSG_REJECT: "GROUP_MSG_REJECT",
		GROUP_MSG_RECEIVE: "GROUP_MSG_RECEIVE",
		FRIEND_ADD: "FRIEND_ADD",
		FRIEND_DEL: "FRIEND_DEL",
		C2C_MSG_REJECT: "C2C_MSG_REJECT",
		C2C_MSG_RECEIVE: "C2C_MSG_RECEIVE",
		MESSAGE_REACTION_ADD: "MESSAGE_REACTION_ADD",
		MESSAGE_REACTION_REMOVE: "MESSAGE_REACTION_REMOVE"
	};
	function ec(e) {
		return typeof e == "string" ? e : Buffer.isBuffer(e) ? e.toString("utf8") : Array.isArray(e) && e.every((e) => Buffer.isBuffer(e)) ? Buffer.concat(e).toString("utf8") : e instanceof ArrayBuffer ? Buffer.from(e).toString("utf8") : ArrayBuffer.isView(e) ? Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("utf8") : "";
	}
	function tc(e) {
		if ("message_scene" in e) return e.message_scene?.ext;
	}
	var nc = {
		maxAttempts: 1e400,
		delays: os
	};
	function rc(e) {
		let t = e?.maxAttempts ?? nc.maxAttempts, n = e?.delays ?? nc.delays;
		if (t !== 1e400 && (!Number.isInteger(t) || t < 0)) throw RangeError(`reconnect.maxAttempts must be a non-negative integer or Infinity, got ${t}`);
		if (n.length === 0 || n.some((e) => !Number.isFinite(e) || e < 0)) throw RangeError("reconnect.delays must be a non-empty list of non-negative numbers");
		return {
			maxAttempts: t,
			delays: [...n]
		};
	}
	class ic {
		accountId;
		log;
		attempts = 0;
		lastConnectTime = 0;
		quickDisconnectCount = 0;
		policy;
		constructor(e, t, n) {
			this.accountId = e, this.log = t, this.policy = rc(n);
		}
		onSocketOpen() {
			this.lastConnectTime = Date.now();
		}
		onConnected() {
			this.attempts = 0, this.lastConnectTime = Date.now();
		}
		isExhausted() {
			return this.attempts >= this.policy.maxAttempts;
		}
		get maxAttempts() {
			return this.policy.maxAttempts;
		}
		getNextDelay(e) {
			let { delays: t } = this.policy, n = e ?? t[Math.min(this.attempts, t.length - 1)];
			return this.attempts++, this.log?.debug?.(`[${this.accountId}] Reconnecting in ${n}ms (attempt ${this.attempts})`), n;
		}
		handleClose(e, t) {
			if (e === V.INSUFFICIENT_INTENTS || e === V.DISALLOWED_INTENTS) {
				let t = e === V.INSUFFICIENT_INTENTS ? "offline/sandbox-only" : "banned";
				return this.log?.error(`[${this.accountId}] Bot is ${t}. Please contact QQ platform.`), {
					shouldReconnect: !1,
					clearSession: !1,
					refreshToken: !1,
					fatal: !0,
					reason: t
				};
			}
			if (e === V.AUTH_FAILED) return this.log?.info(`[${this.accountId}] Invalid token (4004), will refresh token and reconnect`), {
				shouldReconnect: !t,
				clearSession: !1,
				refreshToken: !0,
				fatal: !1,
				reason: "invalid token (4004)"
			};
			if (e === V.RATE_LIMITED) return this.log?.info(`[${this.accountId}] Rate limited (4008), waiting ${ss}ms`), {
				shouldReconnect: !t,
				reconnectDelay: ss,
				clearSession: !1,
				refreshToken: !1,
				fatal: !1,
				reason: "rate limited (4008)"
			};
			if (e === V.SESSION_TIMEOUT) return this.log?.info(`[${this.accountId}] Server requested reconnect (4009), will resume`), {
				shouldReconnect: !t,
				clearSession: !1,
				refreshToken: !1,
				fatal: !1,
				reason: "server requested reconnect"
			};
			if (e === V.INVALID_SESSION || e === V.SEQ_OUT_OF_RANGE) {
				let n = {
					[V.INVALID_SESSION]: "session no longer valid",
					[V.SEQ_OUT_OF_RANGE]: "invalid seq on resume"
				};
				return this.log?.info(`[${this.accountId}] Error ${e} (${n[e]}), will re-identify`), {
					shouldReconnect: !t,
					clearSession: !0,
					refreshToken: !0,
					fatal: !1,
					reason: n[e]
				};
			}
			if (e >= V.SERVER_ERROR_START && e <= V.SERVER_ERROR_END) return this.log?.info(`[${this.accountId}] Internal error (${e}), will re-identify`), {
				shouldReconnect: !t,
				clearSession: !0,
				refreshToken: !0,
				fatal: !1,
				reason: `internal error (${e})`
			};
			let n = Date.now() - this.lastConnectTime;
			if (n < ls && this.lastConnectTime > 0) {
				if (this.quickDisconnectCount++, this.log?.debug?.(`[${this.accountId}] Quick disconnect detected (${n}ms), count: ${this.quickDisconnectCount}`), this.quickDisconnectCount >= cs) return this.log?.error(`[${this.accountId}] Too many quick disconnects. This may indicate a permission issue.`), this.quickDisconnectCount = 0, {
					shouldReconnect: !t,
					reconnectDelay: ss,
					clearSession: !1,
					refreshToken: !1,
					fatal: !1,
					reason: "too many quick disconnects"
				};
			} else this.quickDisconnectCount = 0;
			return {
				shouldReconnect: !t,
				clearSession: !1,
				refreshToken: !1,
				fatal: !1,
				reason: `close code ${e}`
			};
		}
	}
	var ac = {
		RETRY_EXHAUSTED: "GATEWAY_RETRY_EXHAUSTED",
		FATAL_CLOSE: "GATEWAY_FATAL_CLOSE"
	};
	class oc extends Error {
		code;
		closeCode;
		constructor(e, t, n, r) {
			super(e, r), this.name = "GatewayError", this.code = t, this.closeCode = n;
		}
	}
	var sc = "msg_idx";
	function U(e) {
		return typeof e.avatar == "string" && e.avatar !== "" ? e.avatar : void 0;
	}
	function W(e, t, n) {
		let r, i;
		if (Array.isArray(e)) for (let t of e) {
			if (typeof t != "string") continue;
			let e = t.indexOf("=");
			if (e < 0) continue;
			let n = t.slice(0, e).trim(), a = t.slice(e + 1).trim();
			a && (n === sc ? i = a : n === "ref_msg_idx" && (r = a));
		}
		if (t === 103 && Array.isArray(n)) {
			for (let e of n) if (e?.msg_idx) {
				r = e.msg_idx;
				break;
			}
		}
		return {
			refMsgIdx: r,
			msgIdx: i
		};
	}
	function cc(e, t, n, r) {
		if (e === H.READY) return {
			action: "ready",
			data: t,
			sessionId: t.session_id
		};
		if (e === H.RESUMED) return {
			action: "resumed",
			data: t
		};
		if (e === H.C2C_MESSAGE_CREATE) {
			let n = t, r = W(n.message_scene?.ext, n.message_type, n.msg_elements);
			return {
				action: "message",
				msg: {
					rawEventType: e,
					kind: "c2c",
					senderId: n.author.user_openid,
					author: {
						id: n.author.user_openid,
						avatar: U(n.author)
					},
					content: n.content,
					messageId: n.id,
					timestamp: n.timestamp,
					attachments: n.attachments,
					refMsgIdx: r.refMsgIdx,
					msgIdx: r.msgIdx,
					msgType: n.message_type,
					messageScene: n.message_scene,
					msgElements: n.msg_elements,
					raw: n
				}
			};
		}
		if (e === H.AT_MESSAGE_CREATE) {
			let n = t, r = W(tc(n));
			return {
				action: "message",
				msg: {
					rawEventType: e,
					kind: "guild",
					senderId: n.author.id,
					senderName: n.author.username,
					author: {
						id: n.author.id,
						name: n.author.username,
						avatar: U(n.author)
					},
					content: n.content,
					messageId: n.id,
					timestamp: n.timestamp,
					channelId: n.channel_id,
					guildId: n.guild_id,
					attachments: n.attachments,
					refMsgIdx: r.refMsgIdx,
					msgIdx: r.msgIdx,
					raw: n
				}
			};
		}
		if (e === H.DIRECT_MESSAGE_CREATE) {
			let n = t, r = W(tc(n));
			return {
				action: "message",
				msg: {
					rawEventType: e,
					kind: "dm",
					senderId: n.author.id,
					senderName: n.author.username,
					author: {
						id: n.author.id,
						name: n.author.username,
						avatar: U(n.author)
					},
					content: n.content,
					messageId: n.id,
					timestamp: n.timestamp,
					guildId: n.guild_id,
					attachments: n.attachments,
					refMsgIdx: r.refMsgIdx,
					msgIdx: r.msgIdx,
					raw: n
				}
			};
		}
		if (e === H.GROUP_AT_MESSAGE_CREATE || e === H.GROUP_MESSAGE_CREATE) {
			let n = t, r = W(n.message_scene?.ext, n.message_type, n.msg_elements);
			return {
				action: "message",
				msg: {
					rawEventType: e,
					kind: "group",
					senderId: n.author.member_openid,
					senderName: n.author.username,
					senderIsBot: n.author.bot,
					author: {
						id: n.author.member_openid,
						name: n.author.username,
						isBot: n.author.bot,
						avatar: U(n.author)
					},
					content: n.content,
					messageId: n.id,
					timestamp: n.timestamp,
					groupOpenid: n.group_openid,
					attachments: n.attachments,
					refMsgIdx: r.refMsgIdx,
					msgIdx: r.msgIdx,
					msgType: n.message_type,
					mentions: n.mentions,
					messageScene: n.message_scene,
					msgElements: n.msg_elements,
					raw: n
				}
			};
		}
		return e === H.INTERACTION_CREATE ? {
			action: "interaction",
			event: t
		} : {
			action: "raw",
			type: e,
			data: t
		};
	}
	f(di(), 1), f(li(), 1), f(I(), 1), f(oi(), 1), f(si(), 1), f(ea(), 1);
	var lc = f(ui(), 1);
	f(ta(), 1);
	var G = lc.default;
	class uc {
		isAborted = !1;
		run = null;
		finish = () => {};
		currentWs = null;
		heartbeatInterval = null;
		heartbeatIntervalMs = 0;
		zombieWatchdog = null;
		firstBeatTimer = null;
		awaitingHeartbeatAck = !1;
		lastHeartbeatSentAt = 0;
		sessionId = null;
		lastSeq = null;
		isConnecting = !1;
		reconnectTimer = null;
		shouldRefreshToken = !1;
		reconnect;
		opts;
		resolveUserAgent;
		constructor(e) {
			this.opts = e, this.reconnect = new ic(e.account.accountId, e.log, e.reconnect);
			let t = e.userAgent ?? "qqbot-nodejs/unknown";
			this.resolveUserAgent = typeof t == "function" ? t : () => t;
		}
		start() {
			return this.run ??= new Promise((e, t) => {
				let n = this.opts.abortSignal, r = () => this.finish();
				if (this.finish = (i) => {
					this.isAborted || (this.isAborted = !0, n.removeEventListener("abort", r), this.clearReconnectTimer(), this.cleanup(), i ? t(i) : e());
				}, n.aborted) this.finish();
				else {
					n.addEventListener("abort", r, { once: !0 });
					try {
						this.restoreSession();
					} catch (e) {
						this.finish(dc(e));
						return;
					}
					this.connect();
				}
			}), this.run;
		}
		restoreSession() {
			let e = this.opts.session?.load();
			e && (this.sessionId = e.sessionId, this.lastSeq = e.lastSeq, this.opts.log?.info?.(`[${this.opts.account.accountId}] Restored session: sessionId=${e.sessionId}, lastSeq=${e.lastSeq}`));
		}
		saveCurrentSession() {
			let { session: e } = this.opts;
			if (!this.sessionId || !e) return;
			let t = {
				sessionId: this.sessionId,
				lastSeq: this.lastSeq
			};
			this.notify("session.save", () => e.save(t));
		}
		resetSession() {
			this.sessionId = null, this.lastSeq = null;
			let { session: e } = this.opts;
			e && this.notify("session.clear", () => e.clear());
		}
		notify(e, t) {
			let n = (t) => {
				this.opts.log?.error(`[${this.opts.account.accountId}] ${e} handler threw: ${dc(t).message}`);
			};
			try {
				let e = t();
				tl(e) && Promise.resolve(e).catch(n);
			} catch (e) {
				n(e);
			}
		}
		cleanup() {
			this.heartbeatInterval &&= (clearInterval(this.heartbeatInterval), null), this.awaitingHeartbeatAck = !1, this.lastHeartbeatSentAt = 0, this.zombieWatchdog &&= (clearTimeout(this.zombieWatchdog), null), this.firstBeatTimer &&= (clearTimeout(this.firstBeatTimer), null);
			let e = this.currentWs;
			this.currentWs = null, this.isConnecting = !1, e && e.readyState !== G.CLOSED && e.terminate();
		}
		clearReconnectTimer() {
			this.reconnectTimer &&= (clearTimeout(this.reconnectTimer), null);
		}
		planReconnect(e, t = {}) {
			if (this.reconnect.isExhausted()) {
				let e = new oc(`Max reconnect attempts reached (${this.reconnect.maxAttempts})`, ac.RETRY_EXHAUSTED, t.closeCode, { cause: t.cause });
				return this.opts.log?.error(`[${this.opts.account.accountId}] ${e.message}`), e;
			}
			this.clearReconnectTimer();
			let n = this.reconnect.getNextDelay(e);
			return this.reconnectTimer = setTimeout(() => {
				this.reconnectTimer = null, this.connect();
			}, n), null;
		}
		afterDisconnect(e, t, n) {
			let { onDisconnected: r } = this.opts;
			if (r) {
				let i = {
					code: e,
					reason: t,
					willReconnect: n === null
				};
				this.notify("onDisconnected", () => r(i));
			}
			n && this.finish(n);
		}
		async connect() {
			let { log: e, account: t } = this.opts;
			if (!this.isAborted) {
				if (this.isConnecting) e?.debug?.(`[${t.accountId}] Already connecting, skip`);
				else {
					this.cleanup(), this.isConnecting = !0;
					try {
						this.shouldRefreshToken &&= (e?.debug?.(`[${t.accountId}] Refreshing token...`), this.opts.clearTokenCache?.(), !1);
						let n = await this.opts.getAccessToken();
						if (this.isAborted) return;
						e?.info(`[${t.accountId}] ✅ Access token obtained`);
						let r = await this.opts.getGatewayUrl(n);
						if (this.isAborted) return;
						e?.info(`[${t.accountId}] Connecting to ${r}`), this.openSocket(r, n);
					} catch (n) {
						if (this.isAborted) return;
						this.isConnecting = !1;
						let r = dc(n);
						e?.error(`[${t.accountId}] Connection failed: ${r.message}`);
						let i = this.planReconnect(nl(r.message) ? ss : void 0, { cause: r }), { onError: a } = this.opts;
						a && this.notify("onError", () => a(r)), i && this.finish(i);
					}
				}
			}
		}
		openSocket(e, t) {
			let { log: n, account: r } = this.opts, i = new G(e, {
				headers: { "User-Agent": this.resolveUserAgent() },
				handshakeTimeout: this.opts.handshakeTimeoutMs ?? ds
			});
			this.currentWs = i, i.on("open", () => {
				i === this.currentWs && (n?.info(`[${r.accountId}] WebSocket connected`), this.isConnecting = !1, this.reconnect.onSocketOpen());
			}), i.on("message", (e) => {
				if (i === this.currentWs) try {
					let n = JSON.parse(ec(e));
					this.handlePayload(i, n, t);
				} catch (e) {
					n?.error(`[${r.accountId}] Message parse error: ${dc(e).message}`);
				}
			}), i.on("close", (e, t) => {
				if (i !== this.currentWs) return;
				let a = t.toString();
				n?.info(`[${r.accountId}] WebSocket closed: ${e} ${a}`), this.isConnecting = !1, this.handleClose(e, a);
			}), i.on("error", (e) => {
				if (i !== this.currentWs) return;
				n?.error(`[${r.accountId}] WebSocket error: ${e.message}`);
				let { onError: t } = this.opts;
				t && this.notify("onError", () => t(e));
			});
		}
		handlePayload(e, t, n) {
			let { op: r, d: i, s: a } = t;
			switch (a && (this.lastSeq = a, this.saveCurrentSession()), r) {
				case B.HELLO:
					this.handleHello(e, i, n);
					break;
				case B.DISPATCH:
					this.handleDispatch(t);
					break;
				case B.HEARTBEAT_ACK:
					if (this.awaitingHeartbeatAck = !1, this.lastHeartbeatSentAt !== 0) {
						let e = Date.now() - this.lastHeartbeatSentAt;
						this.lastHeartbeatSentAt = 0;
						let { onHeartbeat: t } = this.opts;
						t && this.notify("onHeartbeat", () => t(e));
					}
					break;
				case B.RECONNECT:
					this.handleGatewayReconnect("Gateway requested reconnect");
					break;
				case B.INVALID_SESSION: i || (this.resetSession(), this.shouldRefreshToken = !0), this.handleGatewayReconnect("Invalid gateway session", us);
			}
		}
		handleDispatch(e) {
			let { log: t, account: n } = this.opts, { d: r, t: i } = e, a = ts(e.id);
			t?.debug?.(`[${n.accountId}] Dispatch event: t=${i} payload=${rl(r)}`);
			let o = cc(i ?? "", r, n.accountId, t);
			if (o.action === "ready") {
				this.sessionId = o.sessionId, this.reconnect.onConnected(), this.saveCurrentSession();
				let { onReady: e } = this.opts;
				e && this.notify("onReady", () => e(o.data));
			} else if (o.action === "resumed") {
				this.reconnect.onConnected(), this.saveCurrentSession();
				let e = this.opts.onResumed ?? this.opts.onReady;
				e && this.notify("onResumed", () => e(o.data));
			} else if (o.action === "interaction") {
				let { onInteraction: e, onRawEvent: t } = this.opts;
				e ? this.notify("onInteraction", () => e(o.event, a)) : t && this.notify("onRawEvent", () => t(i ?? "", r, a));
			} else if (o.action === "message") this.notify("onMessage", () => this.opts.onMessage(o.msg));
			else if (o.action === "raw") {
				let { onRawEvent: e } = this.opts;
				e && this.notify("onRawEvent", () => e(o.type, o.data, a));
			}
		}
		handleHello(e, t, n) {
			let r = el(t);
			if (r === null) {
				let { log: e, account: n } = this.opts;
				e?.error(`[${n.accountId}] Invalid HELLO heartbeat interval: ${rl(t)}`), this.handleGatewayReconnect("Invalid HELLO heartbeat interval");
				return;
			}
			let i = this.opts.intents ?? as;
			if (this.sessionId && this.lastSeq !== null) {
				let { onResuming: t } = this.opts;
				t && this.notify("onResuming", () => t()), e.send(JSON.stringify({
					op: B.RESUME,
					d: {
						token: `QQBot ${n}`,
						session_id: this.sessionId,
						seq: this.lastSeq
					}
				}));
			} else {
				let { onIdentifying: t } = this.opts;
				t && this.notify("onIdentifying", () => t()), e.send(JSON.stringify({
					op: B.IDENTIFY,
					d: {
						token: `QQBot ${n}`,
						intents: i,
						shard: [0, 1]
					}
				}));
			}
			this.heartbeatInterval && clearInterval(this.heartbeatInterval), this.heartbeatIntervalMs = r;
			let a = Math.max(1, Math.floor(Math.random() * r));
			this.firstBeatTimer = setTimeout(() => {
				this.firstBeatTimer = null, e === this.currentWs && this.sendHeartbeat(e);
			}, a), this.heartbeatInterval = setInterval(() => {
				e === this.currentWs && e.readyState === G.OPEN && this.sendHeartbeat(e);
			}, r);
		}
		sendHeartbeat(e) {
			let { log: t, account: n } = this.opts;
			this.awaitingHeartbeatAck ? (t?.warn?.(`[${n.accountId}] Heartbeat ACK timeout, closing ${V.SESSION_TIMEOUT}`), e.close(V.SESSION_TIMEOUT, "heartbeat ACK timeout"), this.zombieWatchdog && clearTimeout(this.zombieWatchdog), this.zombieWatchdog = setTimeout(() => {
				this.zombieWatchdog = null, e.readyState !== G.CLOSED && (t?.warn?.(`[${n.accountId}] Close handshake stalled, terminating`), e.terminate());
			}, Math.max(1e3, Math.min(this.heartbeatIntervalMs, 5e3)))) : (this.awaitingHeartbeatAck = !0, this.lastHeartbeatSentAt = Date.now(), e.send(JSON.stringify({
				op: B.HEARTBEAT,
				d: this.lastSeq
			})));
		}
		handleGatewayReconnect(e, t) {
			this.cleanup();
			let n = this.planReconnect(t);
			this.afterDisconnect(V.NORMAL, e, n);
		}
		handleClose(e, t) {
			let n = this.reconnect.handleClose(e, this.isAborted);
			n.clearSession && this.resetSession(), n.refreshToken && (this.shouldRefreshToken = !0), this.cleanup();
			let r = n.shouldReconnect ? this.planReconnect(n.reconnectDelay, { closeCode: e }) : new oc(`Gateway closed (${e}): ${n.reason}`, ac.FATAL_CLOSE, e);
			this.afterDisconnect(e, t, r);
		}
	}
	function dc(e) {
		return e instanceof Error ? e : Error(String(e));
	}
	function el(e) {
		let t = e.heartbeat_interval, n = typeof t == "string" ? Number(t.trim()) : t;
		return typeof n != "number" || !Number.isFinite(n) || n <= 0 ? null : n;
	}
	function tl(e) {
		return typeof e?.then == "function";
	}
	function nl(e) {
		return e.includes("Too many requests") || e.includes("100001");
	}
	function rl(e) {
		if (e === void 0) return "undefined";
		if (e === null) return "null";
		try {
			let t = JSON.stringify(e);
			return t === void 0 ? "(non-serializable)" : t;
		} catch {
			return "(non-serializable)";
		}
	}
	var il = [
		"qqimg",
		"qqvoice",
		"qqvideo",
		"qqfile",
		"qqmedia"
	], al = {
		qq_img: "qqimg",
		qqimage: "qqimg",
		qq_image: "qqimg",
		qqpic: "qqimg",
		qq_pic: "qqimg",
		qqpicture: "qqimg",
		qq_picture: "qqimg",
		qqphoto: "qqimg",
		qq_photo: "qqimg",
		img: "qqimg",
		image: "qqimg",
		pic: "qqimg",
		picture: "qqimg",
		photo: "qqimg",
		qq_voice: "qqvoice",
		qqaudio: "qqvoice",
		qq_audio: "qqvoice",
		voice: "qqvoice",
		audio: "qqvoice",
		qq_video: "qqvideo",
		video: "qqvideo",
		qq_file: "qqfile",
		qqdoc: "qqfile",
		qq_doc: "qqfile",
		file: "qqfile",
		doc: "qqfile",
		document: "qqfile",
		qq_media: "qqmedia",
		media: "qqmedia",
		attachment: "qqmedia",
		attach: "qqmedia",
		qqattachment: "qqmedia",
		qq_attachment: "qqmedia",
		qqsend: "qqmedia",
		qq_send: "qqmedia",
		send: "qqmedia"
	}, ol = [...il, ...Object.keys(al)];
	ol.sort((e, t) => t.length - e.length);
	var K = ol.join("|"), q = "(?:[<＜<]|&lt;)", J = "(?:[>＞>]|&gt;)";
	RegExp("`?" + q + "\\s*(" + K + ")(?:\\s+(?!file|src|path|url)[a-z_-]+\\s*=\\s*[\"']?[^\"'\\s＜<>＞>]*?[\"']?)*\\s+(?:file|src|path|url)\\s*=\\s*[\"']?([^\"'\\s>＞]+?)[\"']?(?:\\s+[a-z_-]+\\s*=\\s*[\"']?[^\"'\\s＜<>＞>]*?[\"']?)*\\s*/?\\s*" + J + "`?", "gi"), RegExp("`?" + q + "\\s*(" + K + ")\\s*" + J + "[\"']?\\s*([^<＜<＞>\"'`]+?)\\s*[\"']?" + q + "\\s*/?\\s*(?:" + K + ")\\s*" + J + "`?", "gi"), RegExp("(" + q + "\\s*(?:" + K + ")\\s*" + J + ")([\\s\\S]*?)(" + q + "\\s*/?\\s*(?:" + K + ")\\s*" + J + ")", "gi");
	var sl = f(t("node:crypto"), 1);
	function cl(e) {
		let t = e;
		for (; t.length < 32;) t += t;
		return Buffer.from(t.slice(0, 32), "utf-8");
	}
	function ll(e) {
		let t = cl(e), n = sl.createPrivateKey({
			key: Buffer.concat([Buffer.from("302e020100300506032b657004220420", "hex"), t]),
			format: "der",
			type: "pkcs8"
		});
		return {
			privateKey: n,
			publicKey: sl.createPublicKey(n)
		};
	}
	function ul(e) {
		let { body: t, timestamp: n, signature: r, botSecret: i } = e;
		try {
			let { publicKey: e } = ll(i), a = Buffer.concat([Buffer.from(n, "utf-8"), t]), o = Buffer.from(r, "hex");
			return sl.verify(null, a, e, o);
		} catch {
			return !1;
		}
	}
	function dl(e) {
		let { plainToken: t, eventTs: n, botSecret: r } = e;
		return {
			plain_token: t,
			signature: function(e, t) {
				let { privateKey: n } = ll(e);
				return sl.sign(null, t, n).toString("hex");
			}(r, Buffer.from(n + t, "utf-8"))
		};
	}
	var eu = f(t("node:http"), 1);
	class tu {
		server = null;
		async listen(e, t, n) {
			return new Promise((r, i) => {
				let a = eu.createServer(async (e, r) => {
					if (e.method !== "POST" || e.url !== t) {
						r.writeHead(404, { "Content-Type": "text/plain" }), r.end("Not Found");
						return;
					}
					let i = [];
					e.on("data", (e) => i.push(e)), e.on("end", async () => {
						try {
							let t = Buffer.concat(i), a = {};
							for (let [t, n] of Object.entries(e.headers)) a[t.toLowerCase()] = n;
							let o = await n({
								body: t,
								headers: a
							});
							r.writeHead(o.status, {
								"Content-Type": "application/json",
								...o.headers ?? {}
							}), r.end(o.body);
						} catch {
							r.writeHead(500, { "Content-Type": "text/plain" }), r.end("Internal Server Error");
						}
					});
				});
				a.on("error", i), a.listen(e, () => {
					this.server = a, r();
				});
			});
		}
		close() {
			this.server &&= (this.server.close(), null);
		}
	}
	var nu = 0, ru = 12, iu = 13;
	class au {
		opts;
		callbacks;
		log;
		server;
		accountId;
		stopped = !1;
		stopResolve = null;
		constructor(e, t) {
			this.opts = e, this.callbacks = t, this.log = e.log, this.server = e.server ?? new tu(), this.accountId = e.accountId ?? e.appId;
		}
		async start() {
			let e = this.opts.port ?? 8080, t = this.opts.path ?? "/";
			this.log?.info?.(`[webhook] starting on port ${e}, path ${t}`), await this.server.listen(e, t, (e) => this.handleRequest(e)), this.log?.info?.(`[webhook] listening on :${e}${t}`), this.callbacks.onReady?.({
				transport: "webhook",
				port: e,
				path: t
			}), this.opts.abortSignal ? await new Promise((e) => {
				this.opts.abortSignal.aborted ? e() : (this.stopResolve = e, this.opts.abortSignal.addEventListener("abort", () => this.stop(), { once: !0 }));
			}) : await new Promise((e) => {
				this.stopResolve = e;
			});
		}
		stop() {
			this.stopped || (this.stopped = !0, this.server.close(), this.log?.info?.("[webhook] stopped"), this.stopResolve?.());
		}
		async handleRequest(e) {
			let t;
			try {
				t = JSON.parse(e.body.toString("utf-8"));
			} catch {
				return this.log?.warn?.("[webhook] invalid JSON body"), {
					status: 400,
					body: JSON.stringify({ error: "invalid json" })
				};
			}
			if (t.op === iu) return this.handleValidation(t);
			let n = ou(e.headers, "x-signature-timestamp") ?? "", r = ou(e.headers, "x-signature-ed25519") ?? "";
			return !n || !r ? (this.log?.warn?.("[webhook] missing signature headers"), {
				status: 401,
				body: JSON.stringify({ error: "missing signature" })
			}) : ul({
				body: e.body,
				timestamp: n,
				signature: r,
				botSecret: this.opts.appSecret
			}) ? (t.op === nu && this.handleDispatch(t).catch((e) => {
				this.log?.error?.(`[webhook] dispatch error: ${e instanceof Error ? e.message : String(e)}`);
			}), {
				status: 200,
				body: JSON.stringify({
					op: ru,
					d: 0
				})
			}) : (this.log?.warn?.("[webhook] signature verification failed"), {
				status: 401,
				body: JSON.stringify({ error: "invalid signature" })
			});
		}
		handleValidation(e) {
			let t = e.d;
			if (!t?.plain_token || !t?.event_ts) return this.log?.warn?.("[webhook] validation missing plain_token or event_ts"), {
				status: 400,
				body: JSON.stringify({ error: "invalid validation" })
			};
			this.log?.info?.("[webhook] handling callback URL validation");
			let n = dl({
				plainToken: t.plain_token,
				eventTs: t.event_ts,
				botSecret: this.opts.appSecret
			});
			return {
				status: 200,
				body: JSON.stringify(n)
			};
		}
		async handleDispatch(e) {
			let t = e.t ?? "", n = e.d, r = ts(e.id);
			this.log?.debug?.(`[webhook] dispatch event: t=${t} payload=${JSON.stringify(n)}`);
			let i = cc(t, n, this.accountId, this.log), { onInteraction: a, onRawEvent: o } = this.callbacks;
			switch (i.action) {
				case "ready":
					this.callbacks.onReady?.(i.data);
					break;
				case "resumed":
					this.callbacks.onResumed?.(i.data);
					break;
				case "message":
					await this.invoke(() => this.callbacks.onMessage(i.msg));
					break;
				case "interaction":
					await this.invoke(() => a ? a(i.event, r) : o?.(t, n, r));
					break;
				case "raw": await this.invoke(() => o?.(i.type, i.data, r));
			}
		}
		async invoke(e) {
			try {
				await e();
			} catch (e) {
				this.callbacks.onError?.(e instanceof Error ? e : Error(String(e)));
			}
		}
	}
	function ou(e, t) {
		let n = e[t];
		return Array.isArray(n) ? n[0] : n;
	}
	var su = 8388608, cu = (e) => e.type === "image" || e.type === "audio" || e.type === "video" || e.type === "file" || e.type === "sticker";
	function lu(e) {
		switch (e.type) {
			case "custom": return "[" + (e.name || e.kind) + (e.data.title ? " · " + e.data.title.slice(0, 60) : "") + "]";
			case "text": return e.text;
			case "at": return "@" + (e.id === "all" ? "全体成员" : e.name || e.id);
			case "face": return "[" + (e.name || "表情 " + e.id) + "]";
			case "sticker": return e.name || e.id ? "[贴纸 " + (e.name || e.id) + "]" : "[贴纸]";
			case "file": return "[文件" + (e.name ? " " + e.name : "") + "]";
			case "audio": return "[语音]";
			case "image": return "[图片]";
			case "video": return "[视频]";
		}
	}
	function Y(e, t, n = !1) {
		if (e !== void 0 || n) {
			if (typeof e != "string" || !e || e.length > t || /[\0-\x1f\x7f]/.test(e)) throw Error("消息段属性无效");
			return e;
		}
	}
	function uu(e, t) {
		if (t === "sticker" && (t = "image"), typeof e != "string") throw Error("缺少媒体数据");
		if (e.startsWith("https://") && e.length <= 8192) {
			let t = new URL(e);
			if (!t.username && !t.password && t.hostname) return t.href;
		}
		if (e.startsWith("data:") && e.length <= 0xaaab2c) {
			let n = e.indexOf(","), r = e.slice(5, n).match(/^([a-z]+\/[a-z0-9.+_-]+);base64$/i)?.[1]?.toLowerCase(), i = e.slice(n + 1);
			if (r && (t === "file" || r.startsWith(t + "/")) && r !== "image/svg+xml" && i.length % 4 == 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(i)) return e;
		}
		throw Error("媒体必须使用 HTTPS 或有效的 Base64 Data URL");
	}
	function du(e) {
		if (!e || typeof e != "object" || Array.isArray(e) || Object.keys(e).length > 32) throw Error("消息段属性无效");
		let t = {};
		for (let [n, r] of Object.entries(e)) {
			if (!/^[a-z][\w.-]{0,63}$/i.test(n) || Object.hasOwn(Object.prototype, n) || typeof r != "string" || r.includes("\0")) throw Error("消息段属性无效");
			t[n] = r;
		}
		return t;
	}
	function ed(e) {
		if (!Array.isArray(e) || !e.length || e.length > 128) throw Error("消息需要 1 至 128 个消息段");
		let t = 0, n = 0, r = 0;
		return e.map((e) => {
			if (!e || typeof e != "object") throw Error("消息段无效");
			let i = e.type;
			if (i === "text") {
				if (typeof e.text != "string" || !e.text || e.text.length > 16e3 || e.text.includes("\0")) throw Error("文本段无效");
				return {
					type: i,
					text: e.text
				};
			}
			let a = Y(e.name, 255), o = (e) => {
				let t = du(e);
				if ((n += JSON.stringify(t).length) > 65536) throw Error("扩展消息段数据过大");
				return t;
			};
			if (i === "custom") {
				let t = Y(e.kind, 100, !0);
				if (!/^[a-z][\w-]*:[\w.-]+$/i.test(t)) throw Error("扩展消息段需要命名空间");
				return {
					type: i,
					kind: t,
					name: a,
					data: o(e.data),
					expandable: e.expandable === !0
				};
			}
			if (i === "at" || i === "face") {
				let t = Y(e.id, 128, !0);
				if (!t.trim()) throw Error("无效的消息段 ID");
				return i === "face" ? {
					type: i,
					id: t,
					name: a,
					emoji: Y(e.emoji, 32)
				} : {
					type: i,
					id: t,
					name: a
				};
			}
			if (!cu(e)) throw Error("未知的消息段类型");
			let s = e.type === "sticker" ? Y(e.id, 128) : void 0;
			if (s && !s.trim()) throw Error("无效的消息段 ID");
			let c = Y(e.ref, 2048), l = e.src === void 0 ? void 0 : uu(e.src, e.type);
			if (e.type === "sticker" && s && !l && !c) return {
				type: "sticker",
				id: s,
				name: a
			};
			if (!l && !c) throw Error("缺少媒体来源");
			let u = e.size;
			if (l?.startsWith("data:") && (u = (l.length - l.indexOf(",") - 1) * 3 / 4 - (l.endsWith("==") ? 2 : +!!l.endsWith("=")), t += u), u !== void 0 && (!Number.isSafeInteger(u) || u < 0)) throw Error("无效的文件大小");
			if (++r > 12 || t > 8388608) throw Error("每条消息最多 12 个附件，内嵌数据合计不超过 8 MiB");
			let d = {
				src: l,
				ref: c,
				name: a,
				size: u,
				options: e.options ? o(e.options) : void 0
			};
			return e.type === "sticker" ? {
				type: e.type,
				id: s,
				...d
			} : {
				type: e.type,
				...d
			};
		});
	}
	var X = {
		custom: (e, t = {}, n) => ({
			type: "custom",
			kind: e,
			data: t,
			name: n
		}),
		text: (e) => ({
			type: "text",
			text: e
		}),
		at: (e, t) => ({
			type: "at",
			id: e,
			name: t
		}),
		face: (e, t, n) => ({
			type: "face",
			id: e,
			name: t,
			emoji: n
		}),
		sticker: (e, t, n) => n === void 0 && e && /^(?:https:\/\/|data:)/.test(e) ? {
			type: "sticker",
			name: t,
			src: e
		} : n === void 0 ? {
			type: "sticker",
			id: e,
			name: t
		} : {
			type: "sticker",
			id: e,
			name: t,
			src: n
		},
		image: (e, t) => ({
			type: "image",
			src: e,
			name: t
		}),
		audio: (e, t) => ({
			type: "audio",
			src: e,
			name: t
		}),
		video: (e, t) => ({
			type: "video",
			src: e,
			name: t
		}),
		file: (e, t) => ({
			type: "file",
			src: e,
			name: t
		}),
		message: function(e) {
			let t = ed(e), n = t.map(lu).join("");
			if (!n.trim() || n.length > 16e3) throw Error("消息为空或过长");
			return {
				segments: t,
				text: n
			};
		}
	};
	function Z(e) {
		let t = /^(group|c2c|channel|dm):([A-Za-z0-9_-]{1,128})$/.exec(e);
		if (!t) throw Error("无效的 QQ 会话地址");
		return {
			scope: t[1],
			id: t[2]
		};
	}
	var td = (e) => new Set(String(e ?? "").split(/[,，\s]+/).filter(Boolean));
	function nd(e) {
		let t = e.kind === "guild" ? "channel:" + e.channelId : e.kind === "dm" ? "dm:" + e.guildId : e.kind === "group" ? "group:" + e.groupOpenid : "c2c:" + e.author.id;
		if (!/^[A-Za-z0-9_-]{1,128}$/.test(e.author.id) || !e.author.id || t.endsWith(":undefined") || t.endsWith(":null")) throw Error("QQ 消息缺少来源");
		return Z(t), t;
	}
	var rd = /^(?:[a-z0-9-]+\.)?(?:multimedia\.nt\.qq\.com(?:\.cn)?|grouppro\.grouppro\.qq\.com|qpic\.cn|qlogo\.cn|qfile\.qq\.com)$/i;
	function id(e) {
		return e.protocol === "https:" && !e.port && !e.username && !e.password && rd.test(e.hostname);
	}
	function ad(e) {
		if (typeof e == "string" && e) try {
			let t = new URL(e.startsWith("//") ? "https:" + e : e);
			if (t.protocol === "http:" && rd.test(t.hostname) && (t.protocol = "https:"), t.protocol === "https:") return uu(t.href, "file");
		} catch {}
	}
	function od(e, t) {
		let n = ad(e.voice_wav_url), r = n || ad(e.url);
		if (!r) return X.text("[无法读取的 QQ 附件]");
		let i = n ? "audio/wav" : String(e.content_type || "").split(";")[0].toLowerCase(), a = n || /^(audio|voice)/.test(i) ? "audio" : i.startsWith("image") ? "image" : i.startsWith("video") ? "video" : "file", o = n ? "语音.wav" : typeof e.filename == "string" && e.filename.replace(/[\x00-\x1f\x7f/\\]/g, "_").slice(0, 255) || void 0, s = t && id(new URL(r)) ? "qq-cdn" : void 0;
		return {
			type: a,
			src: r,
			ref: s,
			name: o,
			size: !n && typeof e.size == "number" && Number.isSafeInteger(e.size) && e.size >= 0 ? e.size : void 0,
			options: s && /^[a-z]+\/[a-z0-9.+_-]{1,100}$/.test(i) ? { mime: i } : void 0
		};
	}
	async function sd(e, t) {
		let n = uu(e.src, e.type);
		if (e.ref !== "qq-cdn" || n.startsWith("data:") || !id(new URL(n))) return n;
		if ((e.size ?? 0) > su) throw Error("QQ 附件超过 8 MiB");
		let r = await fetch(n, {
			redirect: "error",
			signal: AbortSignal.any([t, AbortSignal.timeout(25e3)])
		});
		if (!r.ok || !r.body || Number(r.headers.get("content-length")) > su) throw await r.body?.cancel(), Error("QQ 附件无法读取或超过 8 MiB");
		let i = [], a = 0;
		for await (let e of r.body) {
			if ((a += e.length) > su) throw Error("QQ 附件超过 8 MiB");
			i.push(e);
		}
		let o = r.headers.get("content-type")?.toLowerCase().split(";")[0];
		return uu("data:" + (e.options?.mime || (o && o !== "application/octet-stream" ? o : void 0) || (e.type === "file" ? "application/octet-stream" : void 0)) + ";base64," + Buffer.concat(i).toString("base64"), e.type);
	}
	var cd = /^[\w.-]{1,128}$/;
	function ld(e) {
		if (!(!e || e.length > 65536)) try {
			let { text: t } = JSON.parse(Buffer.from(e, "base64").toString("utf8"));
			if (typeof t != "string" || /[\x00-\x1f\x7f]/.test(t)) return;
			let n = t.replace(/^\[(.*)\]$/, "$1").trim();
			if (n && n.length <= 255) return n;
		} catch {}
	}
	function ud(e, t, n) {
		let r = (e.attachments ?? []).map((e) => ({
			raw: e,
			part: od(e, t)
		})), i = [], a = (e.content ?? "").trim(), o = e.mentions ?? [], s = 0;
		for (let e of a.matchAll(/<@!?([a-zA-Z0-9_-]{1,128})>|<(?:emoji|face):(\d{1,10})>|<faceType=6,faceId="([^"]*)"(?:,ext="([^"]*)")?>|@everyone\b/g)) {
			let t = a.slice(s, e.index);
			t && i.push(X.text(t)), s = e.index + e[0].length;
			let c = e[1];
			if (c) {
				let e = o.find((e) => [
					e.member_openid,
					e.id,
					e.user_openid
				].includes(c));
				if (e?.is_you || c === n) {
					if (!i.length) for (; a[s] === " ";) s++;
					continue;
				}
				i.push(X.at(c, e?.nickname || e?.username));
			} else if (e[2]) i.push(X.face(e[2]));
			else if (e[3] !== void 0) {
				let t = ld(e[4]), n = cd.test(e[3]) ? e[3] : void 0, a = r.findIndex(({ raw: e, part: t }) => t.type === "image" && String(e.faceType ?? e.face_type) === "6" && ((e.faceId ?? e.face_id) === void 0 || String(e.faceId ?? e.face_id) === n));
				a < 0 && (a = r.findIndex(({ raw: e, part: t }) => t.type === "image" && e.faceType === void 0 && e.face_type === void 0));
				let o = a < 0 ? void 0 : r.splice(a, 1)[0]?.part;
				o?.type === "image" ? i.push({
					...o,
					type: "sticker",
					id: n,
					name: t
				}) : n ? i.push(X.sticker(n, t)) : i.push(X.text(t ? "[贴纸 " + t + "]" : "[贴纸]"));
			} else i.push(X.at("all"));
		}
		s < a.length && i.push(X.text(a.slice(s)));
		for (let { raw: e, part: t } of r) if (t.type === "image" && String(e.faceType ?? e.face_type) === "6") {
			let n = String(e.faceId ?? e.face_id ?? "");
			i.push({
				...t,
				type: "sticker",
				id: cd.test(n) ? n : void 0
			});
		} else i.push(t);
		return i;
	}
	function dd(e, t, n) {
		if (e.kind !== "group" || e.attachments?.length) return;
		let r = (e.content ?? "").trim(), i = /^<@!?([a-zA-Z0-9_-]{1,128})>$/.exec(r)?.[1];
		if (r && !i) return;
		let a = e.mentions?.find((e) => e.is_you);
		if (i) {
			if (i !== t && i !== n && ![
				a?.member_openid,
				a?.id,
				a?.user_openid
			].includes(i)) return;
		} else if (!a && e.rawEventType !== "GROUP_AT_MESSAGE_CREATE") return;
		let o = i || a?.member_openid || a?.id || a?.user_openid || t || n;
		if (o) return X.at(o, a?.nickname || a?.username || "机器人");
	}
	function ef(e, t, n, r, i) {
		if (!e.messageId || e.author.isBot || e.author.id === n || e.raw.author.bot === !0) return;
		let a = nd(e), o = dd(e, n, i?.appId);
		if (e.kind === "group" && i?.onlyAt && !o && e.rawEventType !== "GROUP_AT_MESSAGE_CREATE" && !e.mentions?.some((e) => e.is_you)) return;
		let s = o ? [o] : ud(e, t, n);
		if (!s.length) return;
		let c = e.raw.message_reference?.message_id;
		return {
			id: e.messageId,
			channel: a,
			author: e.author.id,
			authorName: e.author.name,
			quote: typeof c == "string" ? c : r ?? e.refMsgIdx,
			raw: e.raw,
			...X.message(s)
		};
	}
	function tf(e) {
		let t = e.name || e.src ? Buffer.from(JSON.stringify({ text: e.name ? "[" + e.name + "]" : "" })).toString("base64") : "";
		return "<faceType=6,faceId=\"" + (e.id ?? "") + "\",ext=\"" + t + "\">";
	}
	function nf(e, t) {
		let n = e.segments ? X.message(e.segments).segments : [X.text(e.text)], r = [], i = "";
		function a() {
			if (!i.trim()) {
				i = "";
				return;
			}
			let e = Array.from(i);
			for (let t = 0; t < e.length; t += 1900) r.push({ content: e.slice(t, t + 1900).join("") });
			i = "";
		}
		let o = t.scope === "channel" || t.scope === "dm";
		for (let e of n) if (e.type === "text") i += e.text;
		else if (e.type === "at") {
			if (!/^[\w-]{1,128}$/.test(e.id)) throw Error("无效的 QQ 提及");
			i += e.id === "all" ? "@everyone" : "<@" + e.id + ">";
		} else if (e.type === "face") {
			if (!/^\d{1,10}$/.test(e.id)) throw Error("QQ 表情需要数字编号");
			i += "<emoji:" + e.id + ">";
		} else if (e.type === "sticker") {
			if (e.id && !cd.test(e.id)) throw Error("无效的 QQ 贴纸 ID");
			if (e.src) {
				if (o && !e.src.startsWith("https:")) throw Error("频道仅支持 HTTPS 图片和文本");
				a(), r.push(e);
				continue;
			}
			if (e.ref || !e.id) throw Error("请提供贴纸图片或 ID");
			let t = tf(e);
			Array.from(i).length % 1900 + t.length > 1900 && a(), i += t;
		} else if (cu(e)) {
			if (!e.src) throw Error("QQ 发送附件需要 HTTPS 地址或内嵌数据");
			if (o && (e.type !== "image" || !e.src.startsWith("https:"))) throw Error("频道仅支持 HTTPS 图片和文本");
			a(), r.push(e);
		} else if (e.type === "custom") {
			if (a(), o) throw Error("频道不支持此扩展段");
			if (e.kind === "qbot:markdown" && e.data.content?.trim()) r.push({
				content: e.data.content,
				markdown: !0
			});
			else if (e.kind === "qbot:ark" || e.kind === "qbot:embed" || e.kind === "qbot:keyboard") {
				let t = JSON.parse(e.data.json ?? "null");
				if (!t || typeof t != "object" || Array.isArray(t)) throw Error("卡片需要 JSON 对象");
				if (e.kind === "qbot:keyboard") {
					if (!e.data.content?.trim()) throw Error("按钮消息需要正文");
					r.push({
						content: e.data.content,
						keyboard: t
					});
				} else r.push(e.kind === "qbot:ark" ? { ark: t } : { embed: t });
			} else throw Error("不支持的 QQ 消息段：" + e.kind);
		}
		if (a(), !r.length) throw Error("不能发送空消息");
		return r;
	}
	function rf(e, t) {
		let n = /* @__PURE__ */ new Map();
		return async (r, i) => {
			if (!r || typeof r != "object") throw Error("参数无效");
			let { channel: a, msgId: o, text: s, done: c } = r;
			if (typeof a != "string" || typeof o != "string" || !o || o.length > 1024 || typeof s != "string" || !s.trim() || s.length > 16e3 || c !== void 0 && typeof c != "boolean") throw Error("需要会话、原消息 ID 和完整文本");
			t(a);
			let l = Z(a);
			if (l.scope !== "c2c") throw Error("流式消息仅支持 QQ 私聊");
			let u = JSON.stringify([a, o]), d = Date.now();
			for (let [e, t] of n) !t.busy && d >= t.expires && n.delete(e);
			let f = n.get(u);
			if (f?.busy) throw Error("请等待上一帧完成");
			if (!f && n.size >= 128) throw Error("流式会话数量已达上限");
			let p = f ?? {
				seq: (Date.now() % 1e8 ^ Math.floor(Math.random() * 65536)) % 65536,
				index: 0,
				expires: d + 6e5,
				busy: !1
			};
			p.busy = !0, n.set(u, p);
			let m = {
				input_mode: lo.REPLACE,
				input_state: c ? uo.DONE : uo.GENERATING,
				content_type: es.MARKDOWN,
				content_raw: s,
				event_id: o,
				msg_id: o,
				msg_seq: p.seq,
				index: p.index++,
				stream_msg_id: p.messageId
			};
			try {
				let t = await e.request({
					method: "POST",
					path: rs(l.id),
					body: m
				}, i);
				if (p.messageId ??= t.id, !p.messageId) throw Error("QQ 未返回流式消息 ID");
				return c && n.delete(u), {
					id: p.messageId,
					index: m.index
				};
			} finally {
				p.busy = !1;
			}
		};
	}
	function af(e) {
		return {
			base: e ? "https://sandbox.api.sgroup.qq.com" : "https://api.sgroup.qq.com",
			token: "https://bots.qq.com"
		};
	}
	var of = "pi-bot-qbot/0.1.2";
	class Q extends Error {
		status;
		constructor(e, t) {
			super("QQ API 请求失败，HTTP " + e + (t ? "，平台错误码 " + t : "")), this.status = e;
		}
	}
	class sf extends Q {}
	async function cf(e, t, n, r, i) {
		r.throwIfAborted();
		let a;
		try {
			a = await fetch(e, {
				method: t,
				signal: r,
				redirect: "error",
				headers: {
					"Content-Type": "application/json",
					"User-Agent": of,
					...i ? { Authorization: "QQBot " + i } : {}
				},
				body: n === void 0 ? void 0 : JSON.stringify(n)
			});
		} catch {
			throw r.throwIfAborted(), Error("无法连接 QQ 开放平台");
		}
		let o = !!i && a.status >= 400 && a.status < 500 && a.status !== 401 && a.status !== 408, s = await a.text(), c;
		try {
			c = s ? JSON.parse(s) : {};
		} catch {
			throw o ? new sf(a.status) : new Q(a.status);
		}
		let l = c?.code ?? c?.err_code, u = typeof l == "number" && l !== 0 ? l : void 0;
		if (o || i && a.ok && u !== void 0) throw new sf(a.status, u);
		if (!a.ok || u !== void 0) throw new Q(a.status, u);
		return c;
	}
	function lf(e, t) {
		return t.throwIfAborted(), new Promise((n, r) => {
			let i = () => r(t.reason);
			t.addEventListener("abort", i, { once: !0 }), e.then(n, r).finally(() => t.removeEventListener("abort", i));
		});
	}
	function uf(e) {
		if (!e || typeof e != "object") throw Error("无效的 QQ API 参数");
		let { method: t, path: n, query: r, body: i } = e;
		if (![
			"GET",
			"POST",
			"PUT",
			"PATCH",
			"DELETE"
		].includes(t) || typeof n != "string" || n.length > 2048 || !/^\/[a-zA-Z0-9_@.~:-]+(?:\/[a-zA-Z0-9_@.~:-]+)*$/.test(n) || n.includes("..")) throw Error("无效的 QQ API 方法或路径");
		if (r !== void 0 && (!r || typeof r != "object" || Array.isArray(r) || Object.values(r).some((e) => typeof e != "string"))) throw Error("查询参数应为字符串");
		if (i !== void 0 && (t === "GET" || t === "DELETE" || !i || typeof i != "object" || Array.isArray(i))) throw Error("无效的请求体");
		return {
			method: t,
			path: n,
			query: r,
			body: i
		};
	}
	class df {
		appId;
		secret;
		owner;
		urls;
		cached;
		pending;
		constructor(e, t, n, r) {
			this.appId = e, this.secret = t, this.owner = n, this.urls = r;
		}
		clear() {
			this.cached = void 0;
		}
		async token() {
			return this.owner.throwIfAborted(), this.cached && Date.now() < this.cached.until ? this.cached.token : (this.pending ||= this.issue().finally(() => {
				this.pending = void 0;
			}), this.pending);
		}
		async issue() {
			let e = await cf(this.urls.token + "/app/getAppAccessToken", "POST", {
				appId: this.appId,
				clientSecret: this.secret
			}, AbortSignal.any([this.owner, AbortSignal.timeout(15e3)])), t = Number(e?.expires_in ?? 7200), n = e?.access_token;
			if (typeof n != "string" || !n || !Number.isFinite(t) || t <= 0) throw Error("QQ 鉴权失败，请核对 AppID 和 AppSecret");
			return this.cached = {
				token: n,
				until: Date.now() + 1e3 * (t - Math.min(120, t / 5))
			}, n;
		}
		async request(e, t = this.owner) {
			let { method: n, path: r, query: i, body: a } = uf(e), o = this.urls.base + r + (i ? "?" + new URLSearchParams(i) : ""), s = AbortSignal.any([
				this.owner,
				t,
				AbortSignal.timeout(r.endsWith("/files") ? 9e4 : 3e4)
			]);
			for (let e = 0;; e++) {
				let t = await lf(this.token(), s);
				try {
					return await cf(o, n, a, s, t);
				} catch (n) {
					if (e || !(n instanceof Q) || n.status !== 401) throw n;
					this.cached?.token === t && this.clear();
				}
			}
		}
		async gateway() {
			let { url: e } = await this.request({
				method: "GET",
				path: is()
			}), t = new URL(e);
			if (t.username || t.password || !(t.protocol === "wss:" || t.protocol === "ws:" && t.hostname === "127.0.0.1" && this.urls.base.startsWith("http://127.0.0.1:"))) throw Error("无效的 QQ 网关地址");
			return t.href;
		}
	}
	var ep = t("node:async_hooks"), tp = {
		image: R.IMAGE,
		sticker: R.IMAGE,
		video: R.VIDEO,
		audio: R.VOICE,
		file: R.FILE
	}, $ = (e, t) => JSON.stringify([e, t]);
	function np(e) {
		return e.scope === "channel" ? function(e) {
			return `/channels/${e}/messages`;
		}(e.id) : e.scope === "dm" ? function(e) {
			return `/dms/${e}/messages`;
		}(e.id) : function(e, t) {
			return e === "c2c" ? `/v2/users/${t}/messages` : `/v2/groups/${t}/messages`;
		}(e.scope, e.id);
	}
	function rp(e, t) {
		for (; e.size > t;) e.delete(e.keys().next().value);
	}
	class ip {
		api;
		markdown;
		ctx;
		namespace;
		current = new ep.AsyncLocalStorage();
		inbox = /* @__PURE__ */ new Map();
		latest = /* @__PURE__ */ new Map();
		pending = /* @__PURE__ */ new Map();
		refs = /* @__PURE__ */ new Map();
		constructor(e, t, n, r) {
			this.api = e, this.markdown = t, this.ctx = n, this.namespace = r;
			let i = n.get(r);
			for (let e of i ?? []) this.live(e) && this.track(e);
		}
		live(e) {
			return e.at > Date.now() - 36e5;
		}
		track(e) {
			this.inbox.set($(e.channel, e.id), e), this.latest.delete(e.channel), this.latest.set(e.channel, e), rp(this.inbox, 4096), rp(this.latest, 256);
		}
		persist() {
			this.ctx.signal.aborted || this.ctx.set(this.namespace, Array.from(this.latest.values()));
		}
		link(e, t, n) {
			t && this.refs.set($(e, t), n), rp(this.refs, 2048);
		}
		lookup(e, t) {
			return t ? this.refs.get($(e, t)) : void 0;
		}
		async receive(e, t, n, r, i) {
			if (this.inbox.has($(e, t))) return;
			let a = Date.parse(n), o = {
				channel: e,
				id: t,
				at: Number.isFinite(a) ? Math.min(Date.now(), a) : Date.now(),
				used: 0,
				seq: Math.floor(Math.random() * 6e4)
			};
			return this.track(o), this.persist(), this.link(e, r, t), this.current.run(o, i);
		}
		send(e, t) {
			let n = e.channel, r = this.current.getStore(), i = e.quote ? this.inbox.get($(n, e.quote)) : r?.channel === n ? r : this.latest.get(n), a = (this.pending.get(n) ?? Promise.resolve()).catch(() => {}).then(() => this.deliver(e, t, i));
			return this.pending.set(n, a), a.finally(() => {
				this.pending.get(n) === a && this.pending.delete(n);
			});
		}
		async upload(e, t, n) {
			if (e.scope !== "group" && e.scope !== "c2c") throw Error("不支持上传到频道");
			let r = t.src, i = await this.api.request({
				method: "POST",
				path: ns(e.scope, e.id),
				body: {
					file_type: tp[t.type],
					srv_send_msg: !1,
					...r.startsWith("data:") ? { file_data: r.slice(r.indexOf(",") + 1) } : { url: r },
					...t.type === "file" ? { file_name: (t.name || "attachment").replace(/[\\/:*?"<>|]/g, "_") } : {}
				}
			}, n);
			if (!i.file_info) throw Error("QQ 未返回文件标识");
			return i.file_info;
		}
		async sendPart(e, t, n, r) {
			let i = (t) => this.api.request({
				method: "POST",
				path: np(e),
				body: t
			}, n);
			try {
				return await i(t);
			} catch (a) {
				if (n.throwIfAborted(), this.ctx.signal.throwIfAborted(), !(a instanceof sf) || !r || !this.live(r) || r.used >= 4) throw a;
				let o = {
					...t,
					msg_id: r.id
				};
				return (e.scope === "group" || e.scope === "c2c") && (o.msg_seq = ++r.seq), r.used++, this.persist(), i(o);
			}
		}
		async deliver(e, t, n) {
			t.throwIfAborted();
			let r = Z(e.channel), i = r.scope === "channel" || r.scope === "dm", a = nf(e, r), o = "";
			for (let s of a) try {
				let a = o ? void 0 : e.quote, c = {};
				"type" in s ? (s.type === "sticker" && (c.content = tf(s)), i ? c.image = s.src : (c.media = { file_info: await this.upload(r, s, t) }, c.msg_type = 7)) : "content" in s ? (s.keyboard && (c.keyboard = s.keyboard), !i && !a && (s.markdown || this.markdown) ? (c.markdown = { content: s.content }, c.msg_type = 2) : (c.content = s.content, i || (c.msg_type = 0))) : "ark" in s ? (c.ark = s.ark, c.msg_type = 3) : (c.embed = s.embed, c.msg_type = 4), a && (c.message_reference = { message_id: a });
				let l = await this.sendPart(r, c, t, n);
				if (!l.id) throw Error("QQ 未返回消息 ID");
				o ||= l.id, this.link(e.channel, l.ext_info?.ref_idx, l.id);
			} catch (e) {
				throw o ? Error("部分消息已经发出，后续发送失败，请勿重复发送整条消息") : e;
			}
			return { id: o };
		}
	}
	var ap = t("node:events"), op = t("node:http");
	function sp() {
		let e;
		return {
			async listen(t, n, r) {
				e = op.createServer(async (e, t) => {
					if (e.method !== "POST" || e.url?.split("?", 1)[0] !== n) t.writeHead(404).end();
					else try {
						let n = [], i = 0;
						for await (let r of e) {
							if ((i += r.length) > 2097152) {
								t.writeHead(413).end();
								return;
							}
							n.push(r);
						}
						let a = await r({
							body: Buffer.concat(n),
							headers: e.headers
						});
						t.writeHead(a.status, {
							"Content-Type": "application/json",
							...a.headers
						}).end(a.body);
					} catch {
						t.writeHead(400).end();
					}
				}), e.listen(t, "127.0.0.1"), await ap.once(e, "listening");
			},
			close() {
				e?.close(), e?.closeAllConnections();
			}
		};
	}
	async function cp(e, t, n) {
		let { bot: r, appId: i, clientSecret: a, transport: o, port: s, guilds: c, sandbox: l } = e.values, u = e.signal;
		if (o === "Webhook") {
			if (!Number.isInteger(s)) throw Error("回调端口必须为整数");
			let t = Promise.withResolvers(), o = new au({
				accountId: r,
				appId: i,
				appSecret: a,
				port: s,
				path: "/qbot",
				server: sp(),
				abortSignal: u
			}, {
				...n,
				onReady(e) {
					n.onReady?.(e), t.resolve();
				}
			}), c = o.start().catch((e) => {
				t.reject(e), n.fatal();
			});
			e.dispose(async () => {
				o.stop(), await c;
			}), await t.promise;
			return;
		}
		let d = 0x6000000 | (c ? 0x40001000 : 0), f = [
			"gateway",
			r,
			i,
			l,
			d
		].join(":"), p = new uc({
			...n,
			account: {
				accountId: r,
				appId: i,
				clientSecret: a
			},
			abortSignal: u,
			intents: d,
			userAgent: "pi-bot-qbot/0.1.2",
			getAccessToken: () => t.token(),
			clearTokenCache: () => t.clear(),
			getGatewayUrl: () => t.gateway(),
			onDisconnected: (e) => n.disconnect(e.code, e.willReconnect),
			session: {
				load() {
					let t = e.get(f);
					return t && Date.now() - t.time < 3e5 ? t.session : null;
				},
				save(t) {
					u.aborted || e.set(f, {
						time: Date.now(),
						session: t
					});
				},
				clear() {
					u.aborted || e.set(f, null);
				}
			}
		}).start().catch(() => n.fatal());
		e.dispose(() => p);
	}
	async function lp(e, t = af(e.values.sandbox === !0)) {
		let { bot: n, appId: r, clientSecret: i } = e.config, { platform: a, markdown: o, onlyAt: s, guilds: c, inlineMedia: l } = e.values;
		if (!n || !/^[a-z][a-z0-9_-]{0,63}$/.test(n)) throw Error("无效的 Bot ID");
		if (!r && !i) return;
		if (!r || !/^\d{1,32}$/.test(r) || !i || !/^[!-~]{1,256}$/.test(i)) throw Error("请同时填写有效的 AppID 和 AppSecret，或全部留空后扫码");
		let u = {
			appId: r,
			onlyAt: !!s
		}, d = e.get("bound:" + n);
		if (d && d !== r) throw Error("更换 QQ 账号时请修改 Bot ID，避免混用历史消息");
		let f = td(e.values.rooms), p = td(e.values.users);
		for (let e of f) Z(e);
		let m = (e) => {
			let t = Z(e);
			return (c || t.scope === "c2c" || t.scope === "group") && (!f.size || f.has(e)) && (t.scope !== "c2c" || !p.size || p.has(t.id));
		};
		function h(e) {
			if (!m(e)) throw Error("QQ 会话未获准访问");
		}
		let g = n + ":" + r + ":" + e.values.sandbox, _ = new df(r, i, e.signal, t), v = new ip(_, o === !0, e, "messages:" + g), y = !1, b = "连接中", x = "QQ · " + r, S = e.get("own:" + g), C = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), T = e.get("contacts:" + g);
		for (let e of T ?? []) m(e.channel) && C.set(e.channel, e);
		function ee(t, n) {
			let r = n.kind === "group" || n.kind === "guild" ? "group" : "private", i = r === "private" ? n.author.name || n.author.id : t;
			if (C.delete(t), C.set(t, {
				channel: t,
				kind: r,
				name: i
			}), C.size > 256) {
				let e = C.keys().next().value;
				C.delete(e), w.delete(e);
			}
			e.set("contacts:" + g, Array.from(C.values()));
			let a = w.get(t) ?? /* @__PURE__ */ new Map();
			a.set(n.author.id, {
				id: n.author.id,
				name: n.author.name || n.author.id
			}), a.size > 256 && a.delete(a.keys().next().value), w.set(t, a);
		}
		let te = e.bot(n, (e, { signal: t }) => (h(e.channel), v.send(e, t)), {
			status: () => ({
				online: y,
				name: x,
				detail: b,
				segments: [
					"text",
					"at",
					"face",
					"sticker",
					"image",
					"audio",
					"video",
					"file",
					"custom"
				],
				forms: [
					{
						kind: "qbot:markdown",
						name: "Markdown",
						fields: { content: {
							label: "正文",
							multiline: !0,
							required: !0
						} }
					},
					{
						kind: "qbot:keyboard",
						name: "按钮消息",
						fields: {
							content: {
								label: "正文",
								multiline: !0,
								required: !0
							},
							json: {
								label: "Keyboard JSON",
								multiline: !0,
								required: !0
							}
						}
					},
					...["ark", "embed"].map((e) => ({
						kind: "qbot:" + e,
						name: e.toUpperCase(),
						fields: { json: {
							label: "卡片 JSON",
							multiline: !0,
							required: !0
						} }
					}))
				]
			}),
			contacts: () => Array.from(C.values()).reverse(),
			members: ({ channel: e }) => (h(e), Array.from(w.get(e)?.values() ?? [])),
			media: (e, { channel: t }, n) => (h(t), !l && e.src ? e.src : sd(e, n))
		});
		if (a) {
			let t = (e, t) => _.request(uf(e), t);
			e.action("api", t), e.handle("qbot.api", (e, { signal: n }) => t(e, n), (e) => e?.bot === n);
		}
		e.action("stream", rf(_, h)), e.action("recall", async (e, t) => {
			let { channel: n, id: r } = e;
			if (h(n), typeof r != "string" || !/^[-a-zA-Z0-9_=+.]{1,512}$/.test(r) || r.includes("..")) throw Error("无效的消息 ID");
			return await _.request({
				method: "DELETE",
				path: np(Z(n)) + "/" + r
			}, t), { ok: !0 };
		}), e.action("typing", async (e, t) => {
			let { channel: n } = e;
			h(n);
			let r = Z(n);
			if (r.scope !== "c2c") throw Error("仅私聊支持输入状态");
			return await _.request({
				method: "POST",
				path: np(r),
				body: {
					msg_type: 6,
					input_notify: {
						input_type: 1,
						input_second: 30
					},
					msg_seq: 1
				}
			}, t), { ok: !0 };
		}), await cp(e, _, {
			onMessage: async function(t) {
				if (!e.signal.aborted) try {
					let e = nd(t);
					if (!m(e) || p.size && !p.has(t.author.id)) return;
					let n = ef(t, !!l, S, v.lookup(e, t.refMsgIdx), u);
					if (!n) return;
					await v.receive(e, t.messageId, t.timestamp, t.msgIdx, () => (ee(e, t), te(n)));
				} catch {
					e.signal.aborted || console.warn("QQ 入站消息处理失败", n);
				}
			},
			onInteraction: async function(t, r) {
				if (e.signal.aborted) return;
				let { group_openid: i, user_openid: a, channel_id: o, group_member_openid: s } = t, c = i ? "group:" + i : a ? "c2c:" + a : o ? "channel:" + o : "";
				c && m(c) && (!p.size || p.has(s || a || t.data?.resolved?.user_id || "")) && ((t.type === 11 || t.type === 12) && /^[a-zA-Z0-9_-]+$/.test(t.id) && await _.request({
					method: "PUT",
					path: function(e) {
						return `/interactions/${e}`;
					}(t.id),
					body: { code: 0 }
				}), await e.emit("qbot.interaction", {
					bot: n,
					channel: c,
					event: t,
					eventId: r
				}));
			},
			onRawEvent: async (t, r, i) => {
				!e.signal.aborted && a && await e.emit("qbot.event", {
					bot: n,
					type: t,
					data: r,
					eventId: i
				});
			},
			onReady(t) {
				let n = t?.user;
				n?.id && (S = n.id, e.set("own:" + g, S)), n?.username && (x = n.username), y = !0, b = e.values.transport === "Webhook" ? "回调监听中" : "已连接";
			},
			onResumed() {
				y = !0, b = "已恢复连接";
			},
			onError() {
				y || (b = "连接失败，正在重试，请检查凭据和网络");
			},
			disconnect(e, t) {
				y = !1, b = "连接断开 " + e + (t ? "，正在重连" : "");
			},
			fatal() {
				y = !1, b = "连接已终止，请检查权限后重载";
			}
		}), e.set("bound:" + n, r);
	}
	async function up(e) {
		co(e), await lp(e);
	}
	return 0 && (n.exports = { setup: null }), n.exports;
}
