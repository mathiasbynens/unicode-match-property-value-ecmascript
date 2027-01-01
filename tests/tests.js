const { default: test } = require('ava');
const matchPropertyValue = require('../index.js');

test('unicode-match-property-value-ecmascript', t => {
	t.deepEqual(
		matchPropertyValue('General_Category', 'L'),
		'Letter'
	);
	t.deepEqual(
		matchPropertyValue('General_Category', 'Lu'),
		'Uppercase_Letter'
	);
	t.deepEqual(
		matchPropertyValue('General_Category', 'Uppercase_Letter'),
		'Uppercase_Letter'
	);
	t.deepEqual(
		matchPropertyValue('Script', 'Xpeo'),
		'Old_Persian'
	);
	t.deepEqual(
		matchPropertyValue('Script', 'Old_Persian'),
		'Old_Persian'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Xpeo'),
		'Old_Persian'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Old_Persian'),
		'Old_Persian'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Yezi'),
		'Yezidi'
	);
	t.deepEqual(
		matchPropertyValue('Script', 'Jurc'),
		'Jurchen'
	);
	t.deepEqual(
		matchPropertyValue('Script', 'Jurchen'),
		'Jurchen'
	);
	t.deepEqual(
		matchPropertyValue('Script', 'Pcun'),
		'Proto_Cuneiform'
	);
	t.deepEqual(
		matchPropertyValue('Script', 'Proto_Cuneiform'),
		'Proto_Cuneiform'
	);
	t.deepEqual(
		matchPropertyValue('Script', 'Seal'),
		'Seal'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Jurc'),
		'Jurchen'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Jurchen'),
		'Jurchen'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Pcun'),
		'Proto_Cuneiform'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Proto_Cuneiform'),
		'Proto_Cuneiform'
	);
	t.deepEqual(
		matchPropertyValue('Script_Extensions', 'Seal'),
		'Seal'
	);
});
