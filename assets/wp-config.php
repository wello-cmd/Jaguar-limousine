<?php
define('WP_CACHE', true); // Added by SpeedyCache

/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'jaguarli_wp979' );

/** Database username */
define( 'DB_USER', 'jaguarli_wp979' );

/** Database password */
define( 'DB_PASSWORD', '8[n)SGzp75' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'mdcw3j8ppxpa00hjxk0umofx7tocbaa4gqk8pb0wkokypcctl96gxarkbnexgzls' );
define( 'SECURE_AUTH_KEY',  'onlctcxn1am98fkzslrt520bvybvzzx9pqc2unjcdnwaskwitochdpolftp10a7f' );
define( 'LOGGED_IN_KEY',    '0e4gt23klbtbaixh4o28g0aegoa5mvuteo1vqjvkc3vtwe6jhwhevteuvj7faeqt' );
define( 'NONCE_KEY',        'qnch3xqt68mnpegnd8p5twp38wp2lmvzwfzqkbtehzih8ei61r3aarex5fcsoy6o' );
define( 'AUTH_SALT',        'j4pq5pyikinkyut092194jjpuczshgzpbcjioo5ggazgko7lxujppfq5hdzqmrcg' );
define( 'SECURE_AUTH_SALT', 'ifmlgmhdzhui3qx9q2wz1dtcg443eu2cogohxqp5xqnn7awy1lkafyrqo8ezoqll' );
define( 'LOGGED_IN_SALT',   'tjbknzd048eyzuq1eshmhyxbsykhqtuqvesk0abfphmzqopjatgohe77iz5ampxd' );
define( 'NONCE_SALT',       'dqoe2xob5eujck2gvzpiiiluvwdsg93zglkc79egjvpkyjuhbhe2briicsokwj23' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wpl9_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */

/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
