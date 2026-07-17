import boletosmodels from "../models/boletosmodels.js";
 
const boletosController ={};

boletosController.getBoletos = async (req, res) => {
    try{
        const boletos = await boletosmodels.findOne();
        return res.status(200).json(boletos);
    }catch(error){
        console.log("error" +error);
        return res.status(500).json({message:"Internal server error"});
    }
};

//delete
boletosController.deleteBoletos = async (req, res) =>{
    try{
        const deleteBoletos = await boletosmodels.findByIdAndDelete(
            req.params.id,
        );
        if(!deleteBoletos){
            return res.status(404).json({message:"Customer not found"})
        }
        return res.status(200).json({message:"boletos  eliminados"});
    } catch(error){
        console.log("error" + error);
        return res.status(500).json({message:"Internal server error"});
    }
};

//update
boletosController.updateBoletos = async (req, res) =>{
    try{
        let{
            customerId,
            quantity,
            purchaseDate,
            total,
            paymentStatus,
            transactionId,

        } =req.body;
        const  updateBoletos = await boletosmodels.findByIdAndUpdate(
            req.params.id,{
                quantity,
                paymentStatus,
                transactionId,
                purchaseDate,
                customerId,
                total,
            },
            {new: true},
        );
        if(!updateBoletos){
            return res.status(404).json({message:"Boletos not found"});
        }
        return res.status(200).json({message:"Boletos updated"});
    } catch(error){
        console.log("error"+error);
        return res.status(500).json({message:"Internal server error"});
    }
};
export default boletosController;