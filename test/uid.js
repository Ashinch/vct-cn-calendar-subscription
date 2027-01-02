const assert = require("assert").strict;
const { createEvents } = require("ics");
const { packageGames } = require("../index");

function uid(game) {
    const result = createEvents(packageGames([game], true));
    assert.ifError(result.error);
    const lines = result.value.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
    const ids = lines.filter(line => line.startsWith("UID:"));
    assert.equal(ids.length, 1);
    assert.ok(ids[0].length > 4);
    return ids[0];
}

const game = {
    bMatchId: 42,
    matchDate: "2026-05-01T10:00:00Z",
    teamA: { teamSpName: "A" },
    teamB: { teamSpName: "B" },
};

const original = uid(game);
assert.equal(uid(game), original);
assert.equal(uid({ ...game, scoreA: 2, scoreB: 1 }), original);
assert.equal(uid({ ...game, matchDate: "2026-05-02T12:00:00Z" }), original);
assert.notEqual(uid({ ...game, bMatchId: 43 }), original);

const fallback = { ...game, bMatchId: null };
assert.equal(uid(fallback), uid({ ...fallback, scoreA: 2, scoreB: 1 }));
assert.notEqual(uid(fallback), uid({ ...fallback, teamB: { teamSpName: "C" } }));
