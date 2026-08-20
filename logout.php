<?php
session_start();

// 1. Unset all session variables
$_SESSION = array();
session_unset();

// 2. Destroy the active session
session_destroy();

// 3. Clear the Remember Me cookie by setting expiration in the past
if (isset($_COOKIE['user_email'])) {
    setcookie('user_email', '', time() - 3600, "/");
}

// 4. Redirect to login page
header("Location: login.php");
exit();
?>