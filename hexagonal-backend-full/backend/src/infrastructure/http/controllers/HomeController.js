class HomeController {
    constructor(HomeUser) {
        this.HomeUser = HomeUser;
    }

    home = async (req, res) => {
        try {
            const user = await this.HomeUser.execute(req.user.id);
          
            res.json(user);
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    };
}

module.exports = HomeController;
